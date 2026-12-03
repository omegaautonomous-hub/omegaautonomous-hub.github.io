// Talks to the booking database (Supabase REST). No library needed.
window.API = (() => {
  const S = window.SALON;
  // On this computer's test server use the local stand-in; everywhere else the real backend.
  const local = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) || !S.backend.url;
  const url = (local ? location.origin : S.backend.url).replace(/\/$/, '');
  const anon = local ? 'local-anon' : S.backend.anonKey;
  const KEY = 'omx-staff-' + S.calendar;
  let session = null;
  try { session = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
  const save = s => { session = s; try { s ? localStorage.setItem(KEY, JSON.stringify(s)) : localStorage.removeItem(KEY); } catch (e) {} };

  async function auth(body, grant) {
    const r = await fetch(`${url}/auth/v1/token?grant_type=${grant}`, {
      method: 'POST', headers: { apikey: anon, 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok || !j.access_token) throw Object.assign(new Error('auth'), { code: r.status, body: j });
    save({ access_token: j.access_token, refresh_token: j.refresh_token, expires_at: Date.now() + (j.expires_in || 3600) * 1000, email: body.email || (session && session.email) });
    return session;
  }
  async function token() {
    if (!session) return null;
    if (Date.now() > session.expires_at - 60e3) {
      try { await auth({ refresh_token: session.refresh_token }, 'refresh_token'); } catch (e) { save(null); return null; }
    }
    return session.access_token;
  }
  async function rpc(fn, args, asStaff) {
    const t = asStaff ? await token() : null;
    let r;
    try {
      r = await fetch(`${url}/rest/v1/rpc/${fn}`, {
        method: 'POST',
        headers: Object.assign({ apikey: anon, 'Content-Type': 'application/json' }, t ? { Authorization: 'Bearer ' + t } : {}),
        body: JSON.stringify({ p: { cal: S.calendar, ...args } }) });
    } catch (e) { return { ok: false, error: 'network' }; }
    if (r.status === 401 && asStaff) { save(null); return { ok: false, error: 'forbidden' }; }
    const j = await r.json().catch(() => null);
    if (!r.ok || j == null) return { ok: false, error: 'server', status: r.status };
    return j;
  }
  const uuid = () => (crypto.randomUUID ? crypto.randomUUID() :
    'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => { const r = Math.random() * 16 | 0; return (c === 'x' ? r : (r & 3 | 8)).toString(16); }));

  return {
    slots: (service, date, specialist, exclude) => rpc('get_slots', { service, date, specialist: specialist || 'any', exclude }, !!exclude),
    book: b => rpc('book_online', b),
    status: idem => rpc('booking_status', { idem }),
    signIn: (email, password) => auth({ email, password }, 'password'),
    signOut: () => save(null),
    session: () => session,
    staff: {
      check: () => rpc('staff_check', {}, true),
      list: (from, to, specialist) => rpc('staff_list', { from, to, specialist }, true),
      add: b => rpc('staff_add', b, true),
      move: b => rpc('staff_move', b, true),
      cancel: id => rpc('staff_cancel', { id }, true),
      block: b => rpc('staff_block', b, true),
      setStatus: b => rpc('staff_set_status', b, true)
    },
    crm: {
      list: p => rpc('crm_list', p, true),
      get: id => rpc('crm_get', { id }, true),
      update: b => rpc('crm_update', b, true),
      note: b => rpc('crm_note_add', b, true),
      export: p => rpc('crm_export', p, true),
      erase: b => rpc('crm_erase', b, true),
      stats: () => rpc('crm_stats', {}, true),
      audit: () => rpc('crm_audit', {}, true)
    },
    uuid
  };
})();

// Salon-local (Kuwait) calendar helpers shared by both pages.
window.KT = (() => {
  const S = window.SALON;
  const parts = d => Object.fromEntries(new Intl.DateTimeFormat('en-CA', { timeZone: S.tz, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
    .formatToParts(d).map(p => [p.type, p.value]));
  const today = () => { const p = parts(new Date()); return `${p.year}-${p.month}-${p.day}`; };
  const nowHM = () => { const p = parts(new Date()); return `${p.hour}:${p.minute}`; };
  const addDays = (iso, n) => { const d = new Date(iso + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
  const dow = iso => new Date(iso + 'T12:00:00Z').getUTCDay();
  const loc = L => L === 'ar' ? 'ar-KW-u-nu-latn' : 'en-GB';
  const fmtDay = (iso, L, opts) => new Date(iso + 'T12:00:00Z').toLocaleDateString(loc(L), { timeZone: 'UTC', ...opts });
  const hm = (t, L) => { const [h, m] = t.split(':').map(Number); const h12 = ((h + 11) % 12) + 1;
    return L === 'ar' ? `${h12}:${String(m).padStart(2, '0')} ${h < 12 ? 'ص' : 'م'}` : `${h12}:${String(m).padStart(2, '0')} ${h < 12 ? 'am' : 'pm'}`; };
  const mins = t => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
  const t = m => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
  return { today, nowHM, addDays, dow, fmtDay, hm, mins, t };
})();
