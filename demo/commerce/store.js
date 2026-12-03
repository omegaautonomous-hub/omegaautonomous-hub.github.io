(() => {
const { h, mount, rpc, L, money, pick, digits, dfmt, todayKW, addDays, shrink, wa, uuid } = OMX;
const S = {
  ar: { brand: 'ميزون أوريليا', hero: 'هدايا وحلويات وزهور مصنوعة باسمك', sub: 'اختاري التفاصيل، شوفي السعر مباشرة، وأرسلي الطلب. نراجع كل طلب مخصص قبل أي دفعة.',
    all: 'الكل', cakes: 'كيك', flowers: 'ورد', gifts: 'هدايا', from: 'يبدأ من', quote: 'حسب الطلب', quoteBtn: 'اطلب عرض سعر', orderBtn: 'أرسل الطلب', back: 'رجوع',
    required: 'مطلوب', qty: 'الكمية', date: 'تاريخ الاستلام أو التوصيل', dateHelp: 'الأيام المتاحة فقط، حسب مدة التحضير وطاقة المشغل.', pickup: 'استلام من المشغل', delivery: 'توصيل',
    area: 'منطقة التوصيل', address: 'العنوان بالتفصيل', time: 'الوقت المفضل', morning: 'صباحاً ١٠–١٢', noon: 'ظهراً ١٢–٤', evening: 'مساءً ٤–٨',
    name: 'الاسم', phone: 'رقم الواتساب', consent: 'أوافق أن تتواصل معي ميزون أوريليا بعروضها (اختياري)', note: 'ملاحظات للمشغل', gift: 'رسالة الهدية (اختياري)',
    photo: 'صورة مرجعية (اختياري، حتى ٣)', summary: 'ملخص الطلب', est: 'السعر التقديري', total: 'الإجمالي', fee: 'رسوم التوصيل', deposit: 'العربون عند التأكيد',
    quoteNote: 'هذا الطلب يحتاج مراجعة. لن يظهر سعر حتى يرسل لك المشغل عرضاً.', estNote: 'السعر النهائي يؤكده الخادم عند الإرسال ويراجعه المشغل.',
    sent: 'وصل طلبك', refLabel: 'رقم الطلب', wa: 'أرسلي التفاصيل على واتساب', track: 'تتبع الطلب', trackBtn: 'عرض الحالة', home: 'الرئيسية', again: 'طلب جديد',
    demoRibbon: 'عرض تجريبي لنظام OMEGA MX: علامة وهمية وبيانات اصطناعية. لا يوجد دفع حقيقي.', needDate: 'اختاري التاريخ', needName: 'اكتبي الاسم', needPhone: 'رقم واتساب غير صحيح',
    needAddr: 'اختاري المنطقة واكتبي العنوان', sending: 'جارٍ الإرسال…', failNet: 'تعذر الاتصال، حاولي مرة ثانية.', failDate: 'هذا التاريخ لم يعد متاحاً، اختاري تاريخاً آخر.',
    s_submitted: 'تم الاستلام', s_under_review: 'قيد المراجعة', s_quoted: 'تم التسعير', s_awaiting_deposit: 'بانتظار العربون', s_accepted: 'مقبول', s_in_production: 'قيد التحضير', s_ready: 'جاهز',
    s_completed: 'مكتمل', s_cancelled: 'ملغي', s_rejected: 'مرفوض', notfound: 'لم نجد طلباً بهذه البيانات.', paid: 'المدفوع', due: 'الموعد', lead: 'أقرب موعد', 
    r_lead_time: 'قريب جداً', r_blocked: 'مغلق', r_day_full: 'اكتملت الطلبات', r_product_full: 'اكتمل هذا المنتج', r_area_full: 'اكتمل التوصيل', r_closed_day: 'إجازة', r_too_far: 'بعيد',
    wamsg: (r, p, d) => `السلام عليكم، قدمت طلباً على ميزون أوريليا.\nرقم الطلب: ${r}\nالمنتج: ${p}\nالموعد: ${d}`, powered: 'مدعوم بنظام OMEGA MX' },
  en: { brand: 'Maison Aurelia', hero: 'Cakes, flowers and gifts made for you', sub: 'Choose every detail, see the price live, and send your order. Custom requests are reviewed before any payment.',
    all: 'All', cakes: 'Cakes', flowers: 'Flowers', gifts: 'Gifts', from: 'From', quote: 'On request', quoteBtn: 'Request a quote', orderBtn: 'Send order', back: 'Back',
    required: 'Required', qty: 'Quantity', date: 'Pickup or delivery date', dateHelp: 'Only available days are shown, based on preparation time and atelier capacity.', pickup: 'Pickup from atelier', delivery: 'Delivery',
    area: 'Delivery area', address: 'Full address', time: 'Preferred time', morning: 'Morning 10–12', noon: 'Midday 12–4', evening: 'Evening 4–8',
    name: 'Name', phone: 'WhatsApp number', consent: 'Maison Aurelia may contact me with offers (optional)', note: 'Notes for the atelier', gift: 'Gift message (optional)',
    photo: 'Reference photo (optional, up to 3)', summary: 'Order summary', est: 'Estimated price', total: 'Total', fee: 'Delivery fee', deposit: 'Deposit on confirmation',
    quoteNote: 'This request needs review. No price is shown until the atelier sends you a quote.', estNote: 'The final price is confirmed by the server on submit and reviewed by the atelier.',
    sent: 'Your order is in', refLabel: 'Order reference', wa: 'Send details on WhatsApp', track: 'Track an order', trackBtn: 'Show status', home: 'Home', again: 'New order',
    demoRibbon: 'OMEGA MX demo: fictional brand and synthetic data. No real payments.', needDate: 'Choose a date', needName: 'Enter your name', needPhone: 'Invalid WhatsApp number',
    needAddr: 'Choose an area and enter the address', sending: 'Sending…', failNet: 'Could not connect, please try again.', failDate: 'That date is no longer available, please pick another.',
    s_submitted: 'Received', s_under_review: 'Under review', s_quoted: 'Quoted', s_awaiting_deposit: 'Awaiting deposit', s_accepted: 'Accepted', s_in_production: 'In production', s_ready: 'Ready',
    s_completed: 'Completed', s_cancelled: 'Cancelled', s_rejected: 'Rejected', notfound: 'No order matches these details.', paid: 'Paid', due: 'Due', lead: 'Earliest',
    r_lead_time: 'Too soon', r_blocked: 'Closed', r_day_full: 'Fully booked', r_product_full: 'Item full', r_area_full: 'Delivery full', r_closed_day: 'Day off', r_too_far: 'Too far',
    wamsg: (r, p, d) => `Hello, I placed an order at Maison Aurelia.\nReference: ${r}\nItem: ${p}\nDate: ${d}`, powered: 'Powered by OMEGA MX' }
};
const t = k => S[L.get()][k];
const app = document.getElementById('app');
const st = { cfg: null, preset: 'all', view: 'home', p: null, sel: {}, qty: 1, date: '', time: 'noon', delivery: 'pickup', area: '', address: '', name: '', phone: '', consent: false,
  note: '', gift: '', images: [], avail: null, availKey: '', err: '', busy: false, done: null, idem: uuid(), track: { ref: '', phone: '', res: null, busy: false } };

const brandVars = b => { const r = document.documentElement.style; if (!b) return; r.setProperty('--ink', b.ink); r.setProperty('--paper', b.paper); r.setProperty('--accent', b.accent); r.setProperty('--accent2', b.accent2); };
const ART = p => OMX_ART(p.art, (st.cfg.config.brand || {}));
const art = p => { const d = h('div', { class: 'art' }); d.innerHTML = ART(p); return d; };   // SVG is our own static string, never user data

function calc() {
  const p = st.p; let unit = Number(p.base_price), nq = p.quote_only;
  for (const g of p.groups) {
    const v = st.sel[g.id]; if (g.kind === 'text' || v == null) continue;
    for (const id of (Array.isArray(v) ? v : [v])) { const o = g.options.find(x => x.id === id); if (o) { unit += Number(o.delta); nq = nq || o.needs_quote; } }
  }
  const fee = st.delivery === 'delivery' && st.area ? Number((st.cfg.areas.find(a => a.id === st.area) || {}).fee || 0) : 0;
  const sub = nq ? null : unit * st.qty;
  return { unit, nq, sub, fee, total: nq ? null : sub + fee, dep: nq ? null : (sub + fee) * (Number(st.cfg.config.deposit_pct || 50) / 100) };
}
function missing() {
  const p = st.p;
  for (const g of p.groups) if (g.required) { const v = st.sel[g.id]; if (g.kind === 'text' ? !String(v || '').trim() : !v || (Array.isArray(v) && !v.length)) return g.id; }
  return null;
}

async function loadAvail() {
  const key = [st.p.id, st.delivery === 'delivery' ? st.area : ''].join('|');
  if (key === st.availKey) return;
  st.availKey = key; st.avail = null;
  const r = await rpc('cc_availability', { product: st.p.id, area: st.delivery === 'delivery' ? st.area : '', days: 56 });
  if (key !== st.availKey) return;
  st.avail = r.ok ? r.days : {};
  if (st.date && st.avail[st.date] && !st.avail[st.date].open) st.date = '';
  render(true);
}

function header() {
  const c = st.cfg;
  return h('header', { class: 'top' },
    h('a', { class: 'logo', href: '#', onclick: e => { e.preventDefault(); st.view = 'home'; st.p = null; render(); } }, h('i', {}, L.get() === 'ar' ? 'أ' : 'A'), pick(c, 'name')),
    h('div', { class: 'row' },
      h('button', { class: 'btn sm alt', onclick: () => { st.view = 'track'; st.track.res = null; render(); } }, t('track')),
      h('div', { class: 'seg', role: 'group', 'aria-label': 'Language' },
        h('button', { 'aria-pressed': L.get() === 'ar', onclick: () => { L.set('ar'); render(); } }, 'عربي'),
        h('button', { 'aria-pressed': L.get() === 'en', onclick: () => { L.set('en'); render(); } }, 'EN'))));
}

function home() {
  const c = st.cfg, presets = ['all', 'cakes', 'flowers', 'gifts'];
  const list = c.products.filter(p => st.preset === 'all' || p.preset === st.preset);
  return [h('section', { class: 'hero' }, h('h1', {}, t('hero')), h('p', {}, t('sub'))),
    h('div', { class: 'tabs', role: 'tablist' }, presets.map(k => h('button', { role: 'tab', 'aria-pressed': st.preset === k, onclick: () => { st.preset = k; render(); } }, t(k)))),
    h('div', { class: 'cards' }, list.map(p => h('button', { class: 'pc', onclick: () => openProduct(p) },
      art(p), h('div', { class: 'in' }, h('h3', {}, pick(p, 'name')),
        h('span', { class: 'mute' }, pick(p, 'desc').slice(0, 60)),
        h('span', { class: p.quote_only ? 'pill warn' : 'pr' }, p.quote_only ? t('quote') : `${t('from')} ${money(p.base_price, c.currency)}`))))) ];
}

function openProduct(p) {
  st.p = p; st.view = 'product'; st.sel = {}; st.qty = 1; st.date = ''; st.images = []; st.err = ''; st.availKey = ''; st.avail = null; st.idem = uuid();
  for (const g of p.groups) if (g.kind === 'single' && g.required && g.options.length === 1) st.sel[g.id] = g.options[0].id;
  render(); window.scrollTo(0, 0); loadAvail();
}

function group(g) {
  const lab = h('h3', {}, pick(g, 'label'), g.required ? h('span', { class: 'req' }, t('required')) : null);
  if (g.kind === 'text') return h('div', { class: 'grp' }, lab, h('input', { class: 't', type: 'text', maxlength: 160, value: st.sel[g.id] || '', 'aria-label': pick(g, 'label'), oninput: e => { st.sel[g.id] = e.target.value; refresh(); } }));
  return h('div', { class: 'grp', role: 'group', 'aria-label': pick(g, 'label') }, lab, h('div', { class: 'opts' }, g.options.map(o => {
    const on = g.kind === 'multi' ? (st.sel[g.id] || []).includes(o.id) : st.sel[g.id] === o.id;
    const ex = o.needs_quote ? t('quote') : Number(o.delta) ? '+' + money(o.delta, st.cfg.currency) : '';
    return h('button', { class: 'opt', 'aria-pressed': on, onclick: () => {
      if (g.kind === 'multi') { const a = new Set(st.sel[g.id] || []); on ? a.delete(o.id) : a.add(o.id); st.sel[g.id] = [...a]; } else st.sel[g.id] = o.id; render(true); } },
      pick(o, 'label'), ex ? h('small', {}, ex) : null);
  })));
}

function calendar() {
  const days = st.avail; if (!days) return h('p', { class: 'mute' }, '…');
  const keys = Object.keys(days).sort(); const first = new Date(keys[0] + 'T12:00:00Z').getUTCDay();
  const wd = L.get() === 'ar' ? ['أحد', 'اثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت'] : ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
  const cells = wd.map(w => h('div', { class: 'wd' }, w));
  for (let i = 0; i < first; i++) cells.push(h('div'));
  for (const k of keys) { const d = days[k];
    cells.push(h('button', { disabled: !d.open, 'aria-pressed': st.date === k, 'aria-label': dfmt(k, { weekday: 'long', day: 'numeric', month: 'long' }) + (d.open ? '' : ' · ' + t('r_' + d.reason)),
      title: d.open ? '' : t('r_' + d.reason), onclick: () => { st.date = k; render(true); } }, digits(Number(k.slice(8)))));
  }
  return h('div', { class: 'cal', dir: 'ltr' }, cells);
}

let sumNode, barNode;
function summary() {
  const c = calc(), cur = st.cfg.currency;
  const rows = [h('div', {}, h('span', {}, t('est')), h('b', {}, c.nq ? t('quote') : money(c.sub, cur)))];
  if (st.delivery === 'delivery' && st.area) rows.push(h('div', {}, h('span', {}, t('fee')), h('span', {}, money(c.fee, cur))));
  if (!c.nq) rows.push(h('div', {}, h('span', {}, t('total')), h('b', {}, money(c.total, cur))), h('div', { class: 'mute' }, h('span', {}, t('deposit')), h('span', {}, money(c.dep, cur))));
  rows.push(h('p', { class: 'mute', style: { margin: '8px 0 0', fontSize: '13px' } }, c.nq ? t('quoteNote') : t('estNote')));
  return rows;
}
function refresh() { if (sumNode) mount(sumNode, summary()); if (barNode) mount(barNode, barContent()); }
function barContent() { const c = calc(); return [h('div', {}, h('div', { class: 'mute', style: { fontSize: '12px' } }, c.nq ? t('quote') : t('total')), h('b', {}, c.nq ? '—' : money(c.total, st.cfg.currency))),
  h('button', { class: 'btn acc', disabled: st.busy, onclick: submit }, st.busy ? t('sending') : (c.nq ? t('quoteBtn') : t('orderBtn')))]; }

function product() {
  const p = st.p, c = st.cfg;
  sumNode = h('div', { class: 'sum' }, summary());
  barNode = h('div', { class: 'in' }, barContent());
  const areaSel = h('select', { class: 't', 'aria-label': t('area'), onchange: e => { st.area = e.target.value; st.availKey = ''; render(true); loadAvail(); } },
    h('option', { value: '' }, '—'), c.areas.map(a => h('option', { value: a.id, selected: st.area === a.id }, pick(a, 'name') + ' · ' + money(a.fee, c.currency))));
  return [h('button', { class: 'back', onclick: () => { st.view = 'home'; render(); } }, (L.get() === 'ar' ? '→ ' : '← ') + t('back')),
    h('div', { class: 'pg' }, art(p), h('div', {},
      h('h1', { style: { fontSize: '40px' } }, pick(p, 'name')), h('p', { class: 'mute' }, pick(p, 'desc')),
      p.groups.map(group),
      h('div', { class: 'grp' }, h('h3', {}, t('qty')), h('div', { class: 'row' },
        h('button', { class: 'btn sm alt', 'aria-label': '−', onclick: () => { st.qty = Math.max(1, st.qty - 1); render(true); } }, '−'), h('b', {}, digits(st.qty)),
        h('button', { class: 'btn sm alt', 'aria-label': '+', onclick: () => { st.qty = Math.min(100, st.qty + 1); render(true); } }, '+'))),
      h('div', { class: 'grp' }, h('h3', {}, t('pickup') + ' / ' + t('delivery')), h('div', { class: 'opts' },
        ['pickup', 'delivery'].map(k => h('button', { class: 'opt', 'aria-pressed': st.delivery === k, onclick: () => { st.delivery = k; st.availKey = ''; render(true); loadAvail(); } }, t(k)))),
        st.delivery === 'delivery' ? [h('label', { class: 'f' }, t('area')), areaSel, h('label', { class: 'f' }, t('address')), h('textarea', { class: 't', maxlength: 300, value: st.address, oninput: e => { st.address = e.target.value; } })] : h('p', { class: 'mute' }, pick(c.config, 'pickup'))),
      h('div', { class: 'grp' }, h('h3', {}, t('date'), h('span', { class: 'req' }, t('required'))), h('p', { class: 'mute', style: { margin: '0 0 4px' } }, t('dateHelp')), calendar(),
        h('label', { class: 'f' }, t('time')), h('select', { class: 't', onchange: e => { st.time = e.target.value; } }, ['morning', 'noon', 'evening'].map(k => h('option', { value: k, selected: st.time === k }, t(k))))),
      h('div', { class: 'grp' }, h('h3', {}, t('name')), h('input', { class: 't', maxlength: 80, autocomplete: 'name', value: st.name, oninput: e => { st.name = e.target.value; } }),
        h('label', { class: 'f' }, t('phone')), h('input', { class: 't', type: 'tel', inputmode: 'tel', autocomplete: 'tel', dir: 'ltr', placeholder: '5xxxxxxx', value: st.phone, oninput: e => { st.phone = e.target.value; } }),
        h('label', { class: 'f' }, t('gift')), h('input', { class: 't', maxlength: 300, value: st.gift, oninput: e => { st.gift = e.target.value; } }),
        h('label', { class: 'f' }, t('note')), h('textarea', { class: 't', maxlength: 600, value: st.note, oninput: e => { st.note = e.target.value; } }),
        p.allow_image ? [h('label', { class: 'f' }, t('photo')), h('input', { type: 'file', accept: 'image/*', multiple: true, 'aria-label': t('photo'), onchange: async e => {
          for (const f of [...e.target.files].slice(0, 3 - st.images.length)) { try { st.images.push(await shrink(f)); } catch (x) {} } render(true); } }),
          h('div', { class: 'thumbs' }, st.images.map((im, i) => h('img', { src: im.data, alt: im.name, title: '×', onclick: () => { st.images.splice(i, 1); render(true); } })))] : null,
        h('label', { class: 'row', style: { marginTop: '14px', fontWeight: 400 } }, h('input', { type: 'checkbox', checked: st.consent, onchange: e => { st.consent = e.target.checked; } }), t('consent'))),
      sumNode, st.err ? h('p', { class: 'err', role: 'alert' }, st.err) : null)),
    h('div', { class: 'bar' }, barNode)];
}

async function submit() {
  const p = st.p; st.err = '';
  const mg = missing();
  if (mg) { const g = p.groups.find(x => x.id === mg); st.err = t('required') + ': ' + pick(g, 'label'); return render(true); }
  if (!st.date) { st.err = t('needDate'); return render(true); }
  if (st.delivery === 'delivery' && (!st.area || st.address.trim().length < 4)) { st.err = t('needAddr'); return render(true); }
  if (st.name.trim().length < 2) { st.err = t('needName'); return render(true); }
  if (String(st.phone).replace(/\D/g, '').length < 8) { st.err = t('needPhone'); return render(true); }
  st.busy = true; render(true);
  const r = await rpc('cc_submit', { product: p.id, selections: st.sel, qty: st.qty, delivery: st.delivery, area: st.delivery === 'delivery' ? st.area : '', address: st.address,
    date: st.date, time: st.time, name: st.name, phone: st.phone, consent: st.consent, note: st.note, gift: st.gift, images: st.images, lang: L.get(), idem: st.idem });
  st.busy = false;
  if (!r.ok) {
    st.err = r.error === 'date_unavailable' ? t('failDate') : r.error === 'bad_phone' ? t('needPhone') : r.error === 'network' ? t('failNet') : (r.error || 'error');
    if (r.error === 'date_unavailable') { st.availKey = ''; st.date = ''; loadAvail(); }
    return render(true);
  }
  st.done = { ...r, product: pick(p, 'name'), date: st.date }; st.view = 'done'; render(); window.scrollTo(0, 0);
}

function done() {
  const d = st.done, c = st.cfg;
  return h('div', { class: 'ok' }, h('h1', {}, t('sent')), h('div', { class: 'mute' }, t('refLabel')), h('div', { class: 'ref', id: 'ref' }, d.ref),
    h('span', { class: 'pill ' + (d.needs_quote ? 'warn' : 'good') }, d.needs_quote ? t('quoteNote') : t('s_submitted')),
    d.total != null ? h('p', {}, t('total') + ': ', h('b', {}, money(d.total, c.currency)), ' · ', t('deposit') + ': ', money(d.deposit, c.currency)) : null,
    h('p', { class: 'mute' }, dfmt(d.date)),
    h('div', { class: 'row', style: { justifyContent: 'center', marginTop: '18px' } },
      h('a', { class: 'btn acc', href: wa(c.wa, S[L.get()].wamsg(d.ref, d.product, dfmt(d.date))), target: '_blank', rel: 'noopener' }, t('wa')),
      h('button', { class: 'btn alt', onclick: () => { st.view = 'home'; st.idem = uuid(); render(); } }, t('again'))));
}

function track() {
  const k = st.track, steps = ['submitted', 'under_review', 'quoted', 'awaiting_deposit', 'accepted', 'in_production', 'ready', 'completed'];
  const res = k.res;
  return h('div', { style: { maxWidth: '520px', margin: '30px auto 60px' } }, h('h1', {}, t('track')),
    h('label', { class: 'f' }, t('refLabel')), h('input', { class: 't', dir: 'ltr', value: k.ref, placeholder: 'CC-XXXXX', oninput: e => { k.ref = e.target.value; } }),
    h('label', { class: 'f' }, t('phone')), h('input', { class: 't', dir: 'ltr', type: 'tel', value: k.phone, oninput: e => { k.phone = e.target.value; } }),
    h('p', {}, h('button', { class: 'btn', disabled: k.busy, onclick: async () => { k.busy = true; render(); k.res = await rpc('cc_track', { ref: k.ref, phone: k.phone }); k.busy = false; render(); } }, t('trackBtn'))),
    res ? (res.ok ? h('div', { class: 'card', id: 'trackres' }, h('b', {}, res.ref), h('div', { class: 'steps' }, steps.map(s => h('span', { class: s === res.status ? 'on' : '' }, t('s_' + s)))),
      ['cancelled', 'rejected'].includes(res.status) ? h('span', { class: 'pill bad' }, t('s_' + res.status)) : null,
      h('div', {}, t('due') + ': ' + dfmt(res.due_date)), res.total != null ? h('div', {}, t('total') + ': ' + money(res.total, st.cfg.currency) + ' · ' + t('paid') + ': ' + money(res.paid, st.cfg.currency)) : null)
      : h('p', { class: 'err', role: 'alert' }, t('notfound'))) : null);
}

let lastY = 0;
function render(keep) {
  lastY = window.scrollY;
  document.getElementById('ribbon').textContent = t('demoRibbon');
  document.title = pick(st.cfg, 'name') + ' · OMEGA Custom Commerce demo';
  mount(app, header(), st.view === 'home' ? home() : st.view === 'product' ? product() : st.view === 'done' ? done() : track(),
    h('footer', {}, t('powered'), ' · ', h('span', { class: 'mute' }, pick(st.cfg, 'name') + ' (demo)')));
  if (keep) window.scrollTo(0, lastY);
}

(async () => {
  const [c, cfg] = await Promise.all([rpc('cc_catalog', {}), rpc('core_config', {})]);
  if (!c.ok) return mount(app, h('p', { class: 'err' }, 'Service unavailable'));
  st.cfg = { ...c, name_ar: cfg.name_ar, name_en: cfg.name_en };
  brandVars(c.config.brand);
  render();
})();
})();
