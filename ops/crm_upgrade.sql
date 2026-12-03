-- OMEGA MX · Salon booking · CRM upgrade (customers, statuses, roles, audit, consent, exports, analytics)
-- Run AFTER schema.sql. Additive and re-runnable: no table is dropped, no booking is deleted.
-- Rollback point: the first block copies bookings + staff into backup tables named with today's date.

-- ───────────── 0. rollback point ─────────────
do $$ declare s text := to_char(now(), 'YYYYMMDD'); begin
  if to_regclass('public.bk_bookings_' || s) is null then
    execute format('create table public.%I as select * from public.bookings', 'bk_bookings_' || s);
    execute format('create table public.%I as select * from public.staff', 'bk_staff_' || s);
    execute format('alter table public.%I enable row level security', 'bk_bookings_' || s);
    execute format('alter table public.%I enable row level security', 'bk_staff_' || s);
  end if;
end $$;

-- ───────────── 1. tables ─────────────
create table if not exists customers(
  id            uuid primary key default gen_random_uuid(),
  calendar_id   text not null references calendars on delete cascade,
  phone         text not null,                 -- normalised: digits only, Kuwait 8-digit numbers get 965
  name          text not null,
  notes         text,                          -- short profile note (internal)
  marketing     boolean not null default false,-- separate, optional, explicit opt-in only
  marketing_at  timestamptz,
  marketing_src text,                          -- 'booking_form' | 'reception' | 'withdrawn'
  erased_at     timestamptz,                   -- set when personal data was removed on request
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now(),
  constraint customers_phone_unique unique (calendar_id, phone)
);
create index if not exists customers_cal_name on customers(calendar_id, lower(name));

create table if not exists customer_notes(
  id          bigserial primary key,
  calendar_id text not null references calendars on delete cascade,
  customer_id uuid not null references customers on delete cascade,
  body        text not null check (length(body) between 1 and 600),
  created_by  uuid,
  created_at  timestamptz not null default now()
);

create table if not exists audit_log(
  id          bigserial primary key,
  calendar_id text not null,
  actor       uuid,
  action      text not null,
  target      text,
  detail      jsonb not null default '{}'::jsonb,
  created_at  timestamptz not null default now()
);
create index if not exists audit_cal_time on audit_log(calendar_id, created_at desc);

alter table customers      enable row level security;
alter table customer_notes enable row level security;
alter table audit_log      enable row level security;

-- staff roles: 'admin' may export / erase / see audit; 'reception' runs the day.
alter table staff add column if not exists role text;
update staff set role = 'admin' where role is null;          -- existing accounts keep full access
alter table staff alter column role set default 'reception';
alter table staff alter column role set not null;
do $$ begin
  if not exists (select 1 from pg_constraint where conname = 'staff_role_check') then
    alter table staff add constraint staff_role_check check (role in ('admin','reception'));
  end if;
end $$;

-- bookings: customer link, explicit statuses, recorded payment
alter table bookings add column if not exists customer_id uuid references customers on delete set null;
alter table bookings add column if not exists amount_paid numeric(10,3) check (amount_paid is null or amount_paid >= 0);
alter table bookings add column if not exists status_at timestamptz;
create index if not exists bookings_customer on bookings(customer_id);

alter table bookings drop constraint if exists bookings_status_check;
alter table bookings add constraint bookings_status_check
  check (status in ('pending','confirmed','completed','cancelled','no_show'));
-- pending, confirmed and completed appointments all hold their time
alter table bookings drop constraint if exists bookings_no_overlap;
alter table bookings add constraint bookings_no_overlap exclude using gist
  (calendar_id with =, specialist_id with =, during with &&) where (status in ('pending','confirmed','completed'));

-- ───────────── 2. helpers ─────────────
create or replace function _norm_phone(v text) returns text
language sql immutable as $$
  select case
    when d ~ '^00' then substr(d, 3)
    when d ~ '^[0-9]{8}$' then '965' || d
    else d end
  from (select regexp_replace(coalesce(v, ''), '\D', '', 'g') d) x
$$;

create or replace function _role(p_cal text) returns text
language sql stable security definer set search_path = public as $$
  select role from staff where user_id = auth.uid() and calendar_id = p_cal
$$;
create or replace function _is_admin(p_cal text) returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce(_role(p_cal) = 'admin', false)
$$;

create or replace function _audit(p_cal text, p_action text, p_target text, p_detail jsonb) returns void
language sql volatile security definer set search_path = public as $$
  insert into audit_log(calendar_id, actor, action, target, detail) values (p_cal, auth.uid(), p_action, p_target, coalesce(p_detail, '{}'::jsonb))
$$;

-- Find or create the customer for a phone. Returning customers keep their record; the latest
-- name is kept as given by the customer. Consent is only ever switched ON here, never off.
create or replace function _upsert_customer(p_cal text, p_name text, p_phone text, p_marketing boolean, p_src text) returns uuid
language plpgsql volatile security definer set search_path = public as $$
declare v_id uuid; v_ph text := _norm_phone(p_phone);
begin
  if length(v_ph) < 8 then return null; end if;
  insert into customers(calendar_id, phone, name, marketing, marketing_at, marketing_src)
  values (p_cal, v_ph, left(btrim(p_name), 80), coalesce(p_marketing, false),
          case when p_marketing then now() end, case when p_marketing then p_src end)
  on conflict (calendar_id, phone) do update
    set name = case when customers.erased_at is null then excluded.name else excluded.name end,
        erased_at = null,
        marketing = customers.marketing or excluded.marketing,
        marketing_at = case when excluded.marketing and not customers.marketing then now() else customers.marketing_at end,
        marketing_src = case when excluded.marketing and not customers.marketing then excluded.marketing_src else customers.marketing_src end,
        updated_at = now()
  returning id into v_id;
  return v_id;
end $$;

create or replace function _staff_view(b bookings) returns jsonb
language sql stable set search_path = public as $$
  select _public_view(b) || jsonb_build_object(
    'id', b.id, 'kind', b.kind, 'name', b.customer_name, 'phone', b.phone,
    'channel', b.channel, 'note', b.note, 'created_at', b.created_at,
    'customer_id', b.customer_id, 'amount_paid', b.amount_paid)
$$;

-- ───────────── 3. holds: every place that treated 'confirmed' as "takes the time" ─────────────
create or replace function _slots(p_cal text, p_svc text, p_day date,
                                  p_spec text default null, p_exclude uuid default null)
returns table(specialist_id text, starts timestamptz, ends timestamptz)
language sql stable set search_path = public as $$
  with c as (select * from calendars where id = p_cal),
  s as (select * from services where calendar_id = p_cal and id = p_svc and active),
  sp as (
    select x.id from specialists x
    join specialist_services ss on ss.calendar_id = x.calendar_id and ss.specialist_id = x.id and ss.service_id = p_svc
    where x.calendar_id = p_cal and x.active and (p_spec is null or x.id = p_spec)),
  win as (
    select sh.specialist_id, greatest(sh.starts, o.opens) a, least(sh.ends, o.closes) b
    from shifts sh
    join sp on sp.id = sh.specialist_id
    join opening_hours o on o.calendar_id = p_cal and o.weekday = sh.weekday
    where sh.calendar_id = p_cal and sh.weekday = extract(dow from p_day)
      and least(sh.ends, o.closes) > greatest(sh.starts, o.opens)),
  cand as (
    select w.specialist_id,
           (g at time zone c.tz) as st,
           (g at time zone c.tz) + make_interval(mins => s.duration) as en
    from win w cross join c cross join s
    cross join lateral generate_series(p_day + w.a,
                                       p_day + w.b - make_interval(mins => s.duration),
                                       make_interval(mins => c.slot_step)) g)
  select cand.specialist_id, cand.st, cand.en
  from cand, c
  where cand.st >= now() + make_interval(mins => c.min_notice)
    and p_day <= (now() at time zone c.tz)::date + c.max_days
    and not exists (
      select 1 from breaks b
      where b.calendar_id = p_cal and b.weekday = extract(dow from p_day)
        and (b.specialist_id is null or b.specialist_id = cand.specialist_id)
        and tstzrange((p_day + b.starts) at time zone c.tz, (p_day + b.ends) at time zone c.tz) && tstzrange(cand.st, cand.en))
    and not exists (
      select 1 from bookings k
      where k.calendar_id = p_cal and k.specialist_id = cand.specialist_id and k.status in ('pending','confirmed','completed')
        and k.during && tstzrange(cand.st, cand.en)
        and (p_exclude is null or k.id <> p_exclude))
  order by cand.st, cand.specialist_id
$$;

create or replace function _conflicts(p_cal text, p_spec text, r tstzrange, p_exclude uuid) returns jsonb
language sql stable set search_path = public as $$
  select coalesce(jsonb_agg(_staff_view(b) order by lower(b.during)), '[]'::jsonb)
  from bookings b
  where b.calendar_id = p_cal and b.specialist_id = p_spec and b.status in ('pending','confirmed','completed')
    and b.during && r and (p_exclude is null or b.id <> p_exclude)
$$;

-- ───────────── 4. public booking: customer saved first, then booking, then reference ─────────────
-- {cal, service, specialist?, start, name, phone, idem, via?:'online'|'whatsapp', marketing?:bool}
-- via 'online'   → status confirmed (the page's "Confirm booking")
-- via 'whatsapp' → status pending   (time is held; the salon confirms in WhatsApp)
create or replace function book_online(p jsonb) returns jsonb
language plpgsql volatile security definer set search_path = public as $$
declare
  v_cal  text := p->>'cal';
  v_svc  text := p->>'service';
  v_spec text := nullif(nullif(p->>'specialist', ''), 'any');
  v_name text := left(btrim(coalesce(p->>'name', '')), 80);
  v_phone text := _norm_phone(p->>'phone');
  v_idem text := left(p->>'idem', 80);
  v_via  text := case when p->>'via' = 'whatsapp' then 'whatsapp' else 'online' end;
  v_mkt  boolean := coalesce((p->>'marketing')::boolean, false);
  v_start timestamptz; v_day date; v_tz text; v_cand text; b bookings; v_cust uuid;
begin
  select tz into v_tz from calendars where id = v_cal;
  if v_tz is null then return jsonb_build_object('ok', false, 'error', 'calendar'); end if;
  if coalesce(v_idem, '') = '' then return jsonb_build_object('ok', false, 'error', 'idem'); end if;
  if v_name = '' or length(v_phone) < 8 or length(v_phone) > 15 then
    return jsonb_build_object('ok', false, 'error', 'details'); end if;
  begin v_start := _ts(v_cal, p->>'start'); exception when others then
    return jsonb_build_object('ok', false, 'error', 'start'); end;

  perform pg_advisory_xact_lock(hashtext(v_cal || '|' || v_idem));
  select * into b from bookings where calendar_id = v_cal and idem_key = v_idem;
  if found then
    return _public_view(b) || jsonb_build_object('ok', b.status in ('pending','confirmed','completed'), 'repeat', true);
  end if;

  v_day := (v_start at time zone v_tz)::date;
  if not exists (select 1 from _slots(v_cal, v_svc, v_day, v_spec) s where s.starts = v_start) then
    return jsonb_build_object('ok', false, 'error', 'taken',
      'alternatives', (select coalesce(jsonb_agg(x), '[]'::jsonb) from (
          select e from jsonb_array_elements(_grouped_slots(v_cal, v_svc, v_day, v_spec, null)) e limit 8) y(x)));
  end if;

  for v_cand in
    select s.specialist_id from _slots(v_cal, v_svc, v_day, v_spec) s where s.starts = v_start
  loop
    begin
      -- customer and booking succeed or fail together (a lost race leaves no stray customer)
      v_cust := _upsert_customer(v_cal, v_name, v_phone, v_mkt, 'booking_form');
      insert into bookings(calendar_id, specialist_id, kind, service_id, during, ref,
                           customer_name, phone, channel, idem_key, customer_id, status, status_at)
      select v_cal, v_cand, 'appointment', v_svc,
             tstzrange(v_start, v_start + make_interval(mins => sv.duration)),
             _new_ref(v_cal), v_name, v_phone, v_via, v_idem, v_cust,
             case when v_via = 'whatsapp' then 'pending' else 'confirmed' end, now()
      from services sv where sv.calendar_id = v_cal and sv.id = v_svc
      returning * into b;
      return _public_view(b) || jsonb_build_object('ok', true);
    exception when exclusion_violation then
      null;
    end;
  end loop;

  return jsonb_build_object('ok', false, 'error', 'taken',
    'alternatives', (select coalesce(jsonb_agg(x), '[]'::jsonb) from (
        select e from jsonb_array_elements(_grouped_slots(v_cal, v_svc, v_day, v_spec, null)) e limit 8) y(x)));
end $$;

-- ───────────── 5. reception: existing actions now link customers ─────────────
create or replace function staff_check(p jsonb) returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object('ok', _is_staff(p->>'cal'), 'role', _role(p->>'cal'))
$$;

create or replace function staff_add(p jsonb) returns jsonb
language plpgsql volatile security definer set search_path = public as $$
declare
  v_cal text := p->>'cal'; v_svc text := p->>'service'; v_spec text := p->>'specialist';
  v_idem text := left(p->>'idem', 80); v_start timestamptz; v_r tstzrange; v_dur int; b bookings;
  v_ch text := coalesce(nullif(p->>'channel', ''), 'whatsapp'); v_ph text := _norm_phone(p->>'phone'); v_cust uuid;
begin
  if not _is_staff(v_cal) then return jsonb_build_object('ok', false, 'error', 'forbidden'); end if;
  if coalesce(v_idem, '') = '' then return jsonb_build_object('ok', false, 'error', 'idem'); end if;
  if btrim(coalesce(p->>'name', '')) = '' then return jsonb_build_object('ok', false, 'error', 'details'); end if;
  if v_ch not in ('online','whatsapp','phone','walkin') then v_ch := 'whatsapp'; end if;
  if v_ph <> '' and (length(v_ph) < 8 or length(v_ph) > 15) then return jsonb_build_object('ok', false, 'error', 'details'); end if;
  select duration into v_dur from services where calendar_id = v_cal and id = v_svc;
  if v_dur is null then return jsonb_build_object('ok', false, 'error', 'service'); end if;
  if not exists (select 1 from specialist_services where calendar_id = v_cal and specialist_id = v_spec and service_id = v_svc) then
    return jsonb_build_object('ok', false, 'error', 'not_qualified'); end if;
  v_start := _ts(v_cal, p->>'start');
  v_r := tstzrange(v_start, v_start + make_interval(mins => v_dur));

  perform pg_advisory_xact_lock(hashtext(v_cal || '|' || v_idem));
  select * into b from bookings where calendar_id = v_cal and idem_key = v_idem;
  if found then return jsonb_build_object('ok', true, 'repeat', true, 'item', _staff_view(b)); end if;

  begin
    if v_ph <> '' then v_cust := _upsert_customer(v_cal, p->>'name', v_ph, false, 'reception'); end if;
    insert into bookings(calendar_id, specialist_id, kind, service_id, during, ref, customer_name, phone,
                         channel, note, idem_key, created_by, customer_id, status, status_at)
    values (v_cal, v_spec, 'appointment', v_svc, v_r, _new_ref(v_cal), left(btrim(p->>'name'), 80),
            nullif(v_ph, ''), v_ch, left(p->>'note', 300), v_idem, auth.uid(), v_cust, 'confirmed', now())
    returning * into b;
  exception when exclusion_violation then
    return jsonb_build_object('ok', false, 'error', 'conflict', 'conflicts', _conflicts(v_cal, v_spec, v_r, null));
  end;
  return jsonb_build_object('ok', true, 'item', _staff_view(b),
    'outside_hours', not exists (select 1 from _slots(v_cal, v_svc, (v_start at time zone (select tz from calendars where id = v_cal))::date, v_spec, b.id) s
                                 where s.starts = v_start));
end $$;

create or replace function staff_move(p jsonb) returns jsonb
language plpgsql volatile security definer set search_path = public as $$
declare v_cal text := p->>'cal'; v_id uuid := (p->>'id')::uuid; b bookings; v_start timestamptz; v_spec text; v_r tstzrange;
begin
  if not _is_staff(v_cal) then return jsonb_build_object('ok', false, 'error', 'forbidden'); end if;
  select * into b from bookings where id = v_id and calendar_id = v_cal and status in ('pending','confirmed');
  if not found then return jsonb_build_object('ok', false, 'error', 'not_found'); end if;
  v_start := _ts(v_cal, p->>'start');
  v_spec := coalesce(nullif(p->>'specialist', ''), b.specialist_id);
  if b.kind = 'appointment' and not exists (select 1 from specialist_services
       where calendar_id = v_cal and specialist_id = v_spec and service_id = b.service_id) then
    return jsonb_build_object('ok', false, 'error', 'not_qualified'); end if;
  v_r := tstzrange(v_start, v_start + (upper(b.during) - lower(b.during)));
  begin
    update bookings set during = v_r, specialist_id = v_spec, updated_at = now()
    where id = v_id returning * into b;
  exception when exclusion_violation then
    return jsonb_build_object('ok', false, 'error', 'conflict', 'conflicts', _conflicts(v_cal, v_spec, v_r, v_id));
  end;
  return jsonb_build_object('ok', true, 'item', _staff_view(b));
end $$;

create or replace function staff_cancel(p jsonb) returns jsonb
language plpgsql volatile security definer set search_path = public as $$
declare b bookings;
begin
  if not _is_staff(p->>'cal') then return jsonb_build_object('ok', false, 'error', 'forbidden'); end if;
  update bookings set status = 'cancelled', status_at = now(), updated_at = now()
  where id = (p->>'id')::uuid and calendar_id = p->>'cal' and status in ('pending','confirmed') returning * into b;
  if not found then return jsonb_build_object('ok', false, 'error', 'not_found'); end if;
  if b.kind = 'appointment' then perform _audit(p->>'cal', 'booking_status', b.ref, jsonb_build_object('to', 'cancelled')); end if;
  return jsonb_build_object('ok', true, 'item', _staff_view(b));
end $$;

create or replace function staff_block(p jsonb) returns jsonb
language plpgsql volatile security definer set search_path = public as $$
declare v_cal text := p->>'cal'; v_r tstzrange; v_s text; v_idem text := left(p->>'idem', 80);
        v_out jsonb := '[]'::jsonb; v_cl jsonb := '[]'::jsonb; b bookings; v_ref text;
begin
  if not _is_staff(v_cal) then return jsonb_build_object('ok', false, 'error', 'forbidden'); end if;
  if coalesce(v_idem, '') = '' then return jsonb_build_object('ok', false, 'error', 'idem'); end if;
  v_r := tstzrange(_ts(v_cal, p->>'start'), _ts(v_cal, p->>'end'));
  if isempty(v_r) then return jsonb_build_object('ok', false, 'error', 'range'); end if;
  perform pg_advisory_xact_lock(hashtext(v_cal || '|' || v_idem));
  if exists (select 1 from bookings where calendar_id = v_cal and idem_key like v_idem || '%') then
    return jsonb_build_object('ok', true, 'repeat', true); end if;
  v_ref := _new_ref(v_cal);
  begin
    for v_s in select id from specialists where calendar_id = v_cal and active
                 and (p->>'specialist' = 'all' or id = p->>'specialist') order by id loop
      insert into bookings(calendar_id, specialist_id, kind, during, ref, channel, note, idem_key, created_by)
      values (v_cal, v_s, 'block', v_r, v_ref || case when p->>'specialist' = 'all' then '-' || v_s else '' end,
              'staff', left(p->>'note', 300), v_idem || ':' || v_s, auth.uid())
      returning * into b;
      v_out := v_out || jsonb_build_array(_staff_view(b));
    end loop;
  exception when exclusion_violation then
    select coalesce(jsonb_agg(_staff_view(k) order by lower(k.during)), '[]'::jsonb) into v_cl
    from bookings k where k.calendar_id = v_cal and k.status in ('pending','confirmed','completed') and k.during && v_r
      and (p->>'specialist' = 'all' or k.specialist_id = p->>'specialist');
    return jsonb_build_object('ok', false, 'error', 'conflict', 'conflicts', v_cl);
  end;
  return jsonb_build_object('ok', true, 'items', v_out);
end $$;

-- Change an appointment's status. {cal, id, status:'confirmed'|'completed'|'no_show', amount?}
-- 'completed' may carry the amount actually paid (recorded by reception; nothing is charged here).
create or replace function staff_set_status(p jsonb) returns jsonb
language plpgsql volatile security definer set search_path = public as $$
declare v_cal text := p->>'cal'; b bookings; v_to text := p->>'status'; v_amt numeric; v_now timestamptz := now();
begin
  if not _is_staff(v_cal) then return jsonb_build_object('ok', false, 'error', 'forbidden'); end if;
  if v_to not in ('confirmed','completed','no_show') then return jsonb_build_object('ok', false, 'error', 'status'); end if;
  begin v_amt := nullif(btrim(coalesce(p->>'amount', '')), '')::numeric; exception when others then
    return jsonb_build_object('ok', false, 'error', 'amount'); end;
  if v_amt is not null and (v_amt < 0 or v_amt > 10000) then return jsonb_build_object('ok', false, 'error', 'amount'); end if;
  select * into b from bookings where id = (p->>'id')::uuid and calendar_id = v_cal and kind = 'appointment' for update;
  if not found then return jsonb_build_object('ok', false, 'error', 'not_found'); end if;
  if not ((b.status = 'pending' and v_to in ('confirmed','no_show'))
       or (b.status = 'confirmed' and v_to in ('completed','no_show'))
       or (b.status in ('completed','no_show') and v_to in ('completed','no_show'))) then
    return jsonb_build_object('ok', false, 'error', 'transition', 'from', b.status); end if;
  if v_to in ('completed','no_show') and lower(b.during) > v_now + interval '15 minutes' then
    return jsonb_build_object('ok', false, 'error', 'future'); end if;
  update bookings set status = v_to, status_at = v_now, updated_at = v_now,
         amount_paid = case when v_to = 'completed' then coalesce(v_amt, amount_paid) else null end
  where id = b.id returning * into b;
  perform _audit(v_cal, 'booking_status', b.ref, jsonb_build_object('to', v_to, 'amount', b.amount_paid));
  return jsonb_build_object('ok', true, 'item', _staff_view(b));
end $$;

-- ───────────── 6. CRM ─────────────
-- Per-customer figures from the bookings table (appointments only).
do $$ begin
  if to_regtype('public.cust_stat') is null then
    create type cust_stat as (customer_id uuid, total int, completed int, cancelled int, no_shows int, pending int,
      first_at timestamptz, last_at timestamptz, next_at timestamptz, spent numeric, fav_spec text, fav_svc text);
  end if;
end $$;
create or replace function _cust_stats(p_cal text) returns setof cust_stat
language sql stable set search_path = public as $$
  select b.customer_id,
    count(*) filter (where b.status <> 'cancelled')::int,
    count(*) filter (where b.status = 'completed')::int,
    count(*) filter (where b.status = 'cancelled')::int,
    count(*) filter (where b.status = 'no_show')::int,
    count(*) filter (where b.status = 'pending')::int,
    min(lower(b.during)) filter (where b.status <> 'cancelled'),
    max(lower(b.during)) filter (where b.status <> 'cancelled' and lower(b.during) <= now()),
    min(lower(b.during)) filter (where b.status in ('pending','confirmed') and lower(b.during) > now()),
    sum(b.amount_paid) filter (where b.status = 'completed'),
    mode() within group (order by b.specialist_id) filter (where b.status <> 'cancelled'),
    mode() within group (order by b.service_id) filter (where b.status <> 'cancelled')
  from bookings b
  where b.calendar_id = p_cal and b.kind = 'appointment' and b.customer_id is not null
  group by b.customer_id
$$;

create or replace function _cust_json(p_cal text, c customers, s cust_stat) returns jsonb
language sql stable set search_path = public as $$
  select jsonb_build_object('id', c.id, 'name', c.name, 'phone', c.phone, 'marketing', c.marketing,
    'marketing_at', c.marketing_at, 'notes', c.notes, 'created_at', c.created_at, 'updated_at', c.updated_at, 'erased', c.erased_at is not null,
    'total', coalesce(s.total, 0), 'completed', coalesce(s.completed, 0), 'cancelled', coalesce(s.cancelled, 0),
    'no_shows', coalesce(s.no_shows, 0), 'pending', coalesce(s.pending, 0),
    'first', _local(p_cal, s.first_at), 'last', _local(p_cal, s.last_at), 'next', _local(p_cal, s.next_at),
    'spent', s.spent, 'fav_specialist', s.fav_spec, 'fav_service', s.fav_svc)
$$;

-- Segments shared by the list and the export.
create or replace function _segment(p_cal text, p jsonb) returns setof jsonb
language plpgsql stable security definer set search_path = public as $$
declare v_seg text := coalesce(nullif(p->>'segment', ''), 'all'); v_q text := lower(btrim(coalesce(p->>'q', '')));
        v_qd text; v_from timestamptz; v_to timestamptz; v_tz text; r record;
begin
  select tz into v_tz from calendars where id = p_cal;
  v_qd := regexp_replace(v_q, '\D', '', 'g');
  v_from := coalesce(nullif(p->>'from', '')::date, '2000-01-01'::date)::timestamp at time zone v_tz;
  v_to   := (coalesce(nullif(p->>'to', '')::date, '2999-12-31'::date) + 1)::timestamp at time zone v_tz;
  for r in
    select c as cust, s from customers c left join _cust_stats(p_cal) s on s.customer_id = c.id
    where c.calendar_id = p_cal and c.erased_at is null
      and (v_q = '' or lower(c.name) like '%' || v_q || '%' or (length(v_qd) >= 3 and c.phone like '%' || v_qd || '%'))
      and case v_seg
        when 'all'       then true
        when 'new'       then c.created_at >= v_from and c.created_at < v_to
        when 'returning' then coalesce(s.total, 0) >= 2
        when 'frequent'  then coalesce(s.total, 0) >= 4
        when 'active'    then coalesce(s.next_at, s.last_at) >= now() - interval '90 days'
        when 'inactive'  then coalesce(s.next_at, s.last_at, c.created_at) < now() - interval '90 days'
        when 'upcoming'  then s.next_at is not null
        when 'marketing' then c.marketing
        when 'issues'    then coalesce(s.no_shows, 0) + coalesce(s.cancelled, 0) > 0
        else false end
    order by coalesce(s.next_at, s.last_at, c.created_at) desc nulls last
  loop
    return next _cust_json(p_cal, r.cust, r.s);
  end loop;
end $$;

-- {cal, q?, segment?, from?, to?, limit?, offset?}
create or replace function crm_list(p jsonb) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare v_cal text := p->>'cal'; v_lim int := least(greatest(coalesce((p->>'limit')::int, 50), 1), 200); v_off int := greatest(coalesce((p->>'offset')::int, 0), 0);
begin
  if not _is_staff(v_cal) then return jsonb_build_object('ok', false, 'error', 'forbidden'); end if;
  return jsonb_build_object('ok', true,
    'total', (select count(*) from _segment(v_cal, p)),
    'items', (select coalesce(jsonb_agg(x), '[]'::jsonb) from (select x from _segment(v_cal, p) x limit v_lim offset v_off) y));
end $$;

-- {cal, id}
create or replace function crm_get(p jsonb) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare v_cal text := p->>'cal'; c customers; s cust_stat;
begin
  if not _is_staff(v_cal) then return jsonb_build_object('ok', false, 'error', 'forbidden'); end if;
  select * into c from customers where id = (p->>'id')::uuid and calendar_id = v_cal;
  if not found then return jsonb_build_object('ok', false, 'error', 'not_found'); end if;
  select * into s from _cust_stats(v_cal) x where x.customer_id = c.id;
  return jsonb_build_object('ok', true, 'customer', _cust_json(v_cal, c, s),
    'history', (select coalesce(jsonb_agg(_staff_view(b) || jsonb_build_object('status', b.status) order by lower(b.during) desc), '[]'::jsonb)
                from bookings b where b.calendar_id = v_cal and b.customer_id = c.id and b.kind = 'appointment'),
    'notes', (select coalesce(jsonb_agg(jsonb_build_object('id', n.id, 'body', n.body, 'at', _local(v_cal, n.created_at)) order by n.created_at desc), '[]'::jsonb)
              from customer_notes n where n.customer_id = c.id and n.calendar_id = v_cal));
end $$;

-- {cal, id, name?, phone?, notes?, marketing?:bool}
create or replace function crm_update(p jsonb) returns jsonb
language plpgsql volatile security definer set search_path = public as $$
declare v_cal text := p->>'cal'; c customers; v_ph text; v_ch jsonb := '{}'::jsonb;
begin
  if not _is_staff(v_cal) then return jsonb_build_object('ok', false, 'error', 'forbidden'); end if;
  select * into c from customers where id = (p->>'id')::uuid and calendar_id = v_cal and erased_at is null for update;
  if not found then return jsonb_build_object('ok', false, 'error', 'not_found'); end if;
  if p ? 'name' then
    if btrim(coalesce(p->>'name', '')) = '' then return jsonb_build_object('ok', false, 'error', 'details'); end if;
    if c.name <> left(btrim(p->>'name'), 80) then v_ch := v_ch || jsonb_build_object('name', true); end if;
    c.name := left(btrim(p->>'name'), 80);
  end if;
  if p ? 'phone' then
    v_ph := _norm_phone(p->>'phone');
    if length(v_ph) < 8 or length(v_ph) > 15 then return jsonb_build_object('ok', false, 'error', 'details'); end if;
    if v_ph <> c.phone then
      if exists (select 1 from customers where calendar_id = v_cal and phone = v_ph and id <> c.id) then
        return jsonb_build_object('ok', false, 'error', 'duplicate_phone'); end if;
      v_ch := v_ch || jsonb_build_object('phone', true); c.phone := v_ph;
    end if;
  end if;
  if p ? 'notes' then c.notes := nullif(left(btrim(p->>'notes'), 600), ''); v_ch := v_ch || jsonb_build_object('notes', true); end if;
  if p ? 'marketing' and (p->>'marketing')::boolean is distinct from c.marketing then
    c.marketing := (p->>'marketing')::boolean; c.marketing_at := now();
    c.marketing_src := case when c.marketing then 'reception' else 'withdrawn' end;
    v_ch := v_ch || jsonb_build_object('marketing', c.marketing);
  end if;
  update customers set name = c.name, phone = c.phone, notes = c.notes, marketing = c.marketing,
    marketing_at = c.marketing_at, marketing_src = c.marketing_src, updated_at = now() where id = c.id;
  if v_ch ? 'name' or v_ch ? 'phone' then
    update bookings set customer_name = c.name, phone = c.phone, updated_at = now()
    where customer_id = c.id and calendar_id = v_cal and lower(during) > now() and status in ('pending','confirmed');
  end if;
  perform _audit(v_cal, 'customer_update', c.id::text, v_ch);
  return crm_get(jsonb_build_object('cal', v_cal, 'id', c.id));
end $$;

-- {cal, id, body}
create or replace function crm_note_add(p jsonb) returns jsonb
language plpgsql volatile security definer set search_path = public as $$
declare v_cal text := p->>'cal'; v_body text := left(btrim(coalesce(p->>'body', '')), 600);
begin
  if not _is_staff(v_cal) then return jsonb_build_object('ok', false, 'error', 'forbidden'); end if;
  if v_body = '' then return jsonb_build_object('ok', false, 'error', 'details'); end if;
  if not exists (select 1 from customers where id = (p->>'id')::uuid and calendar_id = v_cal and erased_at is null) then
    return jsonb_build_object('ok', false, 'error', 'not_found'); end if;
  insert into customer_notes(calendar_id, customer_id, body, created_by) values (v_cal, (p->>'id')::uuid, v_body, auth.uid());
  perform _audit(v_cal, 'note_add', p->>'id', '{}'::jsonb);
  return jsonb_build_object('ok', true);
end $$;

-- Admin only. {cal, segment, from?, to?} → rows for CSV / Excel. Every export is logged.
create or replace function crm_export(p jsonb) returns jsonb
language plpgsql volatile security definer set search_path = public as $$
declare v_cal text := p->>'cal'; v_rows jsonb;
begin
  if not _is_admin(v_cal) then return jsonb_build_object('ok', false, 'error', 'forbidden'); end if;
  select coalesce(jsonb_agg(x), '[]'::jsonb) into v_rows from _segment(v_cal, p - 'q') x;
  perform _audit(v_cal, 'export', coalesce(p->>'segment', 'all'),
                 jsonb_build_object('rows', jsonb_array_length(v_rows), 'from', p->>'from', 'to', p->>'to'));
  return jsonb_build_object('ok', true, 'rows', v_rows);
end $$;

-- Admin only: remove a customer's personal data on request. Booking history stays for the
-- calendar, without name or phone. {cal, id, confirm:'ERASE'}
create or replace function crm_erase(p jsonb) returns jsonb
language plpgsql volatile security definer set search_path = public as $$
declare v_cal text := p->>'cal'; c customers;
begin
  if not _is_admin(v_cal) then return jsonb_build_object('ok', false, 'error', 'forbidden'); end if;
  if p->>'confirm' is distinct from 'ERASE' then return jsonb_build_object('ok', false, 'error', 'confirm'); end if;
  select * into c from customers where id = (p->>'id')::uuid and calendar_id = v_cal and erased_at is null for update;
  if not found then return jsonb_build_object('ok', false, 'error', 'not_found'); end if;
  update bookings set customer_name = '—', phone = null, note = null, updated_at = now() where customer_id = c.id and calendar_id = v_cal;
  delete from customer_notes where customer_id = c.id;
  update customers set name = '—', phone = 'erased-' || c.id::text, notes = null, marketing = false,
         marketing_src = 'withdrawn', marketing_at = now(), erased_at = now(), updated_at = now() where id = c.id;
  perform _audit(v_cal, 'customer_erase', c.id::text, '{}'::jsonb);
  return jsonb_build_object('ok', true);
end $$;

-- Analytics from stored records only. {cal, months?:int}
create or replace function crm_stats(p jsonb) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare v_cal text := p->>'cal'; v_tz text; v_m0 timestamptz; v_n int; v_ret int; v_appts int; v_canc int; v_ns int; v_done int;
begin
  if not _is_staff(v_cal) then return jsonb_build_object('ok', false, 'error', 'forbidden'); end if;
  select tz into v_tz from calendars where id = v_cal;
  v_m0 := date_trunc('month', now() at time zone v_tz) at time zone v_tz;
  select count(*) into v_n from customers where calendar_id = v_cal and erased_at is null;
  select count(*) into v_ret from _cust_stats(v_cal) s join customers c on c.id = s.customer_id and c.erased_at is null where s.total >= 2;
  select count(*) filter (where status <> 'cancelled'), count(*) filter (where status = 'cancelled'),
         count(*) filter (where status = 'no_show'), count(*) filter (where status = 'completed')
    into v_appts, v_canc, v_ns, v_done
    from bookings where calendar_id = v_cal and kind = 'appointment';
  return jsonb_build_object('ok', true,
    'customers', v_n,
    'new_this_month', (select count(*) from customers where calendar_id = v_cal and erased_at is null and created_at >= v_m0),
    'returning', v_ret,
    'returning_rate', case when v_n > 0 then round(v_ret::numeric / v_n, 3) end,
    'marketing_optin', (select count(*) from customers where calendar_id = v_cal and erased_at is null and marketing),
    'appointments', v_appts, 'completed', v_done,
    'cancellation_rate', case when v_appts + v_canc > 0 then round(v_canc::numeric / (v_appts + v_canc), 3) end,
    'no_show_rate', case when v_done + v_ns > 0 then round(v_ns::numeric / (v_done + v_ns), 3) end,
    'avg_visits_per_customer', case when v_n > 0 then round(v_appts::numeric / v_n, 2) end,
    'recorded_revenue', (select sum(amount_paid) from bookings where calendar_id = v_cal and status = 'completed'),
    'recorded_payments', (select count(*) from bookings where calendar_id = v_cal and status = 'completed' and amount_paid is not null),
    'top_services', (select coalesce(jsonb_agg(jsonb_build_object('service', service_id, 'n', n) order by n desc), '[]'::jsonb) from (
        select service_id, count(*) n from bookings where calendar_id = v_cal and kind = 'appointment' and status <> 'cancelled'
        group by service_id order by count(*) desc limit 6) t),
    'monthly', (select coalesce(jsonb_agg(jsonb_build_object('month', m, 'bookings', b, 'new_customers', nc) order by m), '[]'::jsonb) from (
        select to_char(g, 'YYYY-MM') m,
          (select count(*) from bookings k where k.calendar_id = v_cal and k.kind = 'appointment' and k.status <> 'cancelled'
             and (lower(k.during) at time zone v_tz) >= g and (lower(k.during) at time zone v_tz) < g + interval '1 month') b,
          (select count(*) from customers c where c.calendar_id = v_cal and c.erased_at is null
             and (c.created_at at time zone v_tz) >= g and (c.created_at at time zone v_tz) < g + interval '1 month') nc
        from generate_series(date_trunc('month', now() at time zone v_tz) - interval '5 months',
                             date_trunc('month', now() at time zone v_tz), interval '1 month') g) t));
end $$;

-- Admin only. {cal, limit?}
create or replace function crm_audit(p jsonb) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare v_cal text := p->>'cal';
begin
  if not _is_admin(v_cal) then return jsonb_build_object('ok', false, 'error', 'forbidden'); end if;
  return jsonb_build_object('ok', true, 'items', (select coalesce(jsonb_agg(jsonb_build_object(
      'at', _local(v_cal, a.created_at), 'action', a.action, 'target', a.target, 'detail', a.detail) order by a.created_at desc), '[]'::jsonb)
    from (select * from audit_log where calendar_id = v_cal order by created_at desc limit least(coalesce((p->>'limit')::int, 100), 500)) a));
end $$;

-- ───────────── 7. backfill: link existing appointments to customers ─────────────
do $$ declare r record; v uuid; begin
  for r in select distinct on (calendar_id, _norm_phone(phone)) calendar_id, customer_name, phone
           from bookings where kind = 'appointment' and customer_id is null and phone is not null
             and length(_norm_phone(phone)) >= 8
           order by calendar_id, _norm_phone(phone), created_at desc loop
    v := _upsert_customer(r.calendar_id, coalesce(nullif(r.customer_name, ''), '—'), r.phone, false, null);
    update bookings set customer_id = v where calendar_id = r.calendar_id and kind = 'appointment'
      and customer_id is null and _norm_phone(phone) = _norm_phone(r.phone);
  end loop;
  -- first-seen date = first booking
  update customers c set created_at = least(c.created_at, x.f)
  from (select customer_id, min(created_at) f from bookings where customer_id is not null group by 1) x where x.customer_id = c.id;
end $$;

-- ───────────── 8. who may call what ─────────────
revoke all on all functions in schema public from public, anon, authenticated;
do $$ declare f text; begin
  -- Same contract as before the upgrade: every API function is callable, and each staff/CRM function
  -- checks the signed-in user's calendar and role itself and answers 'forbidden' otherwise.
  -- Internal helpers (names starting with _) stay closed to everyone.
  foreach f in array array['get_slots','book_online','booking_status',
                           'staff_check','staff_list','staff_add','staff_move','staff_cancel','staff_block','staff_set_status',
                           'crm_list','crm_get','crm_update','crm_note_add','crm_export','crm_erase','crm_stats','crm_audit'] loop
    execute format('grant execute on function public.%I(jsonb) to anon, authenticated', f);
  end loop;
end $$;
revoke all on all tables in schema public from anon, authenticated;
