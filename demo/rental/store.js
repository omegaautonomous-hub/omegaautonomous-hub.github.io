(() => {
const { h, mount, rpc, L, money, pick, digits, dfmt, todayKW, addDays, wa, uuid, tfmt } = OMX;
const S = {
  ar: { hero: 'فساتين وحقائب وإكسسوارات للإيجار', sub: 'اختاري تاريخ مناسبتك لنعرض لك القطع المتاحة فعلاً في ذلك اليوم، بمقاسك.', findDate: 'تاريخ المناسبة', findBtn: 'اعرضي المتاح', clear: 'مسح',
    all: 'الكل', evening: 'سهرة', bridal: 'زفاف', handbags: 'حقائب', traditional: 'تقليدي', perDays: 'لمدة', days: 'أيام', rent: 'الإيجار', fromP: 'من', size: 'المقاس', duration: 'مدة الإيجار',
    eventDate: 'تاريخ المناسبة', pickDate: 'الاستلام', retDate: 'الإرجاع', fitting: 'يمكن ترتيب موعد قياس بعد تأكيد الطلب.', delivery: 'طريقة الاستلام', pickup: 'من الأتيليه', deliv: 'توصيل (يُتفق عليه)',
    name: 'الاسم', phone: 'رقم الواتساب', consent: 'أوافق أن تتواصل معي أتيليه ليالي بعروضها (اختياري)', note: 'ملاحظات', charge: 'رسوم الإيجار', security: 'تأمين مسترد', securityNote: 'يُسدَّد عند الاستلام ويُرد بعد الفحص، وأي خصم يُسجَّل بسبب مكتوب.',
    resDue: 'عربون الحجز عند التأكيد', total: 'إجمالي الإيجار', send: 'أرسلي طلب الحجز', back: 'رجوع', avail: 'متاح', taken: 'محجوز', free: 'متاحة', needDate: 'اختاري تاريخ المناسبة', needSize: 'اختاري المقاس',
    needName: 'اكتبي الاسم', needPhone: 'رقم واتساب غير صحيح', sent: 'تم تثبيت القطعة مؤقتاً', holdNote: 'القطعة محجوزة لك مؤقتاً حتى', refLabel: 'رقم الطلب', wa: 'تأكيد على واتساب',
    track: 'تتبع الطلب', trackBtn: 'عرض الحالة', home: 'الرئيسية', unavailable: 'للأسف هذا المقاس لم يعد متاحاً في هذه التواريخ. جربي تاريخاً آخر.', failNet: 'تعذر الاتصال، حاولي مرة ثانية.',
    notfound: 'لم نجد طلباً بهذه البيانات.', demoRibbon: 'عرض تجريبي لنظام OMEGA MX Rental: أتيليه وهمي وبيانات اصطناعية. لا يوجد دفع حقيقي.', powered: 'مدعوم بنظام OMEGA MX',
    r: { requested: 'تم استلام الطلب', awaiting_confirmation: 'بانتظار تأكيد الأتيليه', awaiting_payment: 'بانتظار عربون الحجز', reserved: 'محجوز', ready_for_pickup: 'جاهز للاستلام', checked_out: 'مستلم', returned: 'تم الإرجاع', under_inspection: 'قيد الفحص',
      cleaning: 'قيد التنظيف', maintenance: 'قيد الصيانة', completed: 'مكتمل', cancelled: 'ملغي', rejected: 'مرفوض', expired: 'انتهت مهلة التثبيت' }, paid: 'المدفوع', holdUntil: 'مهلة التثبيت',
    wamsg: (r, p, d) => `السلام عليكم، قدمت طلب حجز في أتيليه ليالي.\nرقم الطلب: ${r}\nالقطعة: ${p}\nالمناسبة: ${d}` },
  en: { hero: 'Gowns, handbags and accessories to rent', sub: 'Pick your event date and we show only what is truly available that day, in your size.', findDate: 'Event date', findBtn: 'Show availability', clear: 'Clear',
    all: 'All', evening: 'Evening', bridal: 'Bridal', handbags: 'Handbags', traditional: 'Traditional', perDays: 'for', days: 'days', rent: 'Rental', fromP: 'From', size: 'Size', duration: 'Rental period',
    eventDate: 'Event date', pickDate: 'Pickup', retDate: 'Return', fitting: 'A fitting can be arranged after your request is confirmed.', delivery: 'Collection', pickup: 'At the atelier', deliv: 'Delivery (arranged with you)',
    name: 'Name', phone: 'WhatsApp number', consent: 'Atelier Layali may contact me with offers (optional)', note: 'Notes', charge: 'Rental fee', security: 'Refundable security deposit', securityNote: 'Paid at pickup and returned after inspection; any deduction is recorded with a written reason.',
    resDue: 'Reservation deposit on confirmation', total: 'Rental total', send: 'Send reservation request', back: 'Back', avail: 'Available', taken: 'Taken', free: 'free', needDate: 'Choose your event date', needSize: 'Choose a size',
    needName: 'Enter your name', needPhone: 'Invalid WhatsApp number', sent: 'Your item is held for you', holdNote: 'Held for you until', refLabel: 'Reference', wa: 'Confirm on WhatsApp',
    track: 'Track a request', trackBtn: 'Show status', home: 'Home', unavailable: 'Sorry, that size is no longer available on those dates. Please try another date.', failNet: 'Could not connect, please try again.',
    notfound: 'No request matches these details.', demoRibbon: 'OMEGA MX Rental demo: fictional boutique and synthetic data. No real payments.', powered: 'Powered by OMEGA MX',
    r: { requested: 'Request received', awaiting_confirmation: 'Awaiting atelier confirmation', awaiting_payment: 'Awaiting reservation deposit', reserved: 'Reserved', ready_for_pickup: 'Ready for pickup', checked_out: 'Checked out', returned: 'Returned', under_inspection: 'Under inspection',
      cleaning: 'Cleaning', maintenance: 'Maintenance', completed: 'Completed', cancelled: 'Cancelled', rejected: 'Rejected', expired: 'Hold expired' }, paid: 'Paid', holdUntil: 'Held until',
    wamsg: (r, p, d) => `Hello, I sent a reservation request at Atelier Layali.\nReference: ${r}\nItem: ${p}\nEvent: ${d}` } };
const t = k => S[L.get()][k];
const app = document.getElementById('app');
const st = { cfg: null, collection: 'all', ev: '', view: 'home', p: null, size: '', days: 0, date: '', delivery: 'pickup', name: '', phone: '', consent: false, note: '', avail: null, availKey: '', err: '', busy: false, done: null, idem: uuid(), track: { ref: '', phone: '', res: null, busy: false } };
const art = p => { const d = h('div', { class: 'art' }); d.innerHTML = OMX_ART(p.art, st.cfg.config.brand); return d; };
const brandVars = b => { const r = document.documentElement.style; if (!b) return; r.setProperty('--ink', b.ink); r.setProperty('--paper', b.paper); r.setProperty('--accent', b.accent); r.setProperty('--accent2', b.accent2); };
const charge = () => Number(st.p.price) + Math.max(0, st.days - st.p.period_days) * Number(st.p.extra_day);

async function loadCat() { const r = await rpc('rn_catalog', st.ev ? { event_date: st.ev } : {}); if (r.ok) { st.cfg = { ...st.cfg, ...r }; } }
async function loadAvail() {
  const key = [st.p.id, st.size, st.days].join('|'); if (!st.size) { st.avail = null; return; } if (key === st.availKey) return; st.availKey = key; st.avail = null;
  const r = await rpc('rn_availability', { product: st.p.id, size: st.size, days: st.days, span: 70 });
  if (key !== st.availKey) return; st.avail = r.ok ? r.days : {}; st.pb = r.pickup_before; if (st.date && st.avail[st.date] && !st.avail[st.date].open) st.date = ''; render(true);
}
function header() {
  return h('header', { class: 'top' }, h('a', { class: 'logo', href: '#', onclick: e => { e.preventDefault(); st.view = 'home'; st.p = null; render(); } }, pick(st.cfg, 'name')),
    h('div', { class: 'row' }, h('button', { class: 'btn sm alt', onclick: () => { st.view = 'track'; st.track.res = null; render(); } }, t('track')),
      h('div', { class: 'seg', role: 'group', 'aria-label': 'Language' }, h('button', { 'aria-pressed': L.get() === 'ar', onclick: () => { L.set('ar'); render(); } }, 'عربي'), h('button', { 'aria-pressed': L.get() === 'en', onclick: () => { L.set('en'); render(); } }, 'EN'))));
}
function home() {
  const c = st.cfg, cols = ['all', 'evening', 'bridal', 'handbags', 'traditional'], list = c.products.filter(p => st.collection === 'all' || p.collection === st.collection);
  const di = h('input', { type: 'date', id: 'evdate', min: addDays(todayKW(), 2), value: st.ev, 'aria-label': t('findDate') });
  return [h('section', { class: 'hero' }, h('h1', {}, t('hero')), h('p', {}, t('sub'))),
    h('div', { class: 'finder' }, h('div', {}, h('label', { for: 'evdate' }, t('findDate')), di), h('button', { class: 'btn', id: 'findbtn', onclick: async () => { st.ev = di.value; await loadCat(); render(); } }, t('findBtn')),
      st.ev ? h('button', { class: 'btn alt', onclick: async () => { st.ev = ''; await loadCat(); render(); } }, t('clear')) : null),
    h('div', { class: 'tabs', role: 'tablist' }, cols.map(k => h('button', { role: 'tab', 'aria-pressed': st.collection === k, onclick: () => { st.collection = k; render(); } }, t(k)))),
    h('div', { class: 'cards' }, list.map(p => h('button', { class: 'pc', onclick: () => openProduct(p) }, art(p), h('h3', {}, pick(p, 'name')),
      h('span', { class: 'mute' }, `${t('fromP')} ${money(p.price, c.currency)} · ${digits(p.period_days)} ${t('days')}`),
      h('div', { class: 'sz' }, p.sizes.map(s => h('span', { class: 'chip ' + (st.ev ? (s.free > 0 ? 'ok' : 'no') : '') }, s.size + (st.ev ? (s.free > 0 ? ' · ' + t('avail') : '') : ''))))))) ];
}
function openProduct(p) {
  st.p = p; st.view = 'product'; st.size = ''; st.days = p.period_days; st.date = st.ev || ''; st.err = ''; st.availKey = ''; st.avail = null; st.idem = uuid();
  const avail = p.sizes.filter(s => s.free == null || s.free > 0); if (p.sizes.length === 1) st.size = p.sizes[0].size; else if (avail.length === 1 && st.ev) st.size = avail[0].size;
  render(); window.scrollTo(0, 0); loadAvail();
}
function calendar() {
  if (!st.size) return h('p', { class: 'mute' }, t('needSize'));
  const days = st.avail; if (!days) return h('p', { class: 'mute' }, '…');
  const keys = Object.keys(days).sort(), first = new Date(keys[0] + 'T12:00:00Z').getUTCDay();
  const wd = L.get() === 'ar' ? ['أحد', 'اثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت'] : ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
  const cells = wd.map(w => h('div', { class: 'wd' }, w)); for (let i = 0; i < first; i++) cells.push(h('div'));
  for (const k of keys) { const d = days[k]; cells.push(h('button', { disabled: !d.open, 'aria-pressed': st.date === k, title: d.open ? '' : t('taken'), 'aria-label': dfmt(k, { weekday: 'long', day: 'numeric', month: 'long' }) + (d.open ? '' : ' · ' + t('taken')), onclick: () => { st.date = k; render(true); } }, digits(Number(k.slice(8))))); }
  return h('div', { class: 'cal', dir: 'ltr' }, cells);
}
let sumNode, barNode;
function summary() {
  const p = st.p, cur = st.cfg.currency, ch = charge(), res = Math.round(ch * Number(st.cfg.config.reservation_pct || 30) * 10) / 1000;
  const rows = [h('div', {}, h('span', {}, t('charge')), h('b', {}, money(ch, cur)))];
  if (st.date) { const pu = addDays(st.date, -Number(st.pb || st.cfg.config.pickup_before_days || 1)); rows.push(h('div', { class: 'mute' }, h('span', {}, t('pickDate')), h('span', {}, dfmt(pu))), h('div', { class: 'mute' }, h('span', {}, t('retDate')), h('span', {}, dfmt(addDays(pu, st.days))))); }
  rows.push(h('div', { class: 'sep' }, h('span', {}, t('resDue')), h('span', {}, money(res, cur))), h('div', {}, h('span', {}, t('security')), h('span', {}, money(p.deposit, cur))), h('p', { class: 'mute', style: { margin: '6px 0 0', fontSize: '13px' } }, t('securityNote')));
  return rows;
}
const barContent = () => [h('div', {}, h('div', { class: 'mute', style: { fontSize: '12px' } }, t('total')), h('b', {}, money(charge(), st.cfg.currency))), h('button', { class: 'btn acc', disabled: st.busy, onclick: submit }, t('send'))];
function product() {
  const p = st.p, c = st.cfg; sumNode = h('div', { class: 'sum' }, summary()); barNode = h('div', { class: 'in' }, barContent());
  return [h('button', { class: 'back', style: { background: 'none', border: 0, padding: '10px 0', color: 'var(--mute)', minHeight: '44px' }, onclick: () => { st.view = 'home'; render(); } }, (L.get() === 'ar' ? '→ ' : '← ') + t('back')),
    h('div', { class: 'pg' }, art(p), h('div', {}, h('h1', { style: { fontSize: '42px', fontWeight: 500 } }, pick(p, 'name')), h('p', { class: 'mute' }, pick(p, 'desc')),
      h('div', { class: 'grp', role: 'group', 'aria-label': t('size') }, h('h3', {}, t('size')), h('div', { class: 'opts' }, p.sizes.map(s => { const free = st.ev ? s.free > 0 : true;
        return h('button', { class: 'opt', disabled: !free, 'aria-pressed': st.size === s.size, onclick: () => { st.size = s.size; st.availKey = ''; render(true); loadAvail(); } }, s.size, st.ev ? h('small', {}, free ? t('avail') : t('taken')) : null); }))),
      h('div', { class: 'grp', role: 'group', 'aria-label': t('duration') }, h('h3', {}, t('duration')), h('div', { class: 'opts' }, Array.from({ length: 5 }, (_, i) => p.period_days + i).map(d =>
        h('button', { class: 'opt', 'aria-pressed': st.days === d, onclick: () => { st.days = d; st.availKey = ''; render(true); loadAvail(); } }, digits(d) + ' ' + t('days'), d > p.period_days ? h('small', {}, '+' + money((d - p.period_days) * p.extra_day, c.currency)) : null)))),
      h('div', { class: 'grp' }, h('h3', {}, t('eventDate')), calendar(), p.fitting ? h('p', { class: 'mute' }, t('fitting')) : null),
      h('div', { class: 'grp' }, h('h3', {}, t('delivery')), h('div', { class: 'opts' }, ['pickup', 'deliv'].map(k => h('button', { class: 'opt', 'aria-pressed': (st.delivery === 'delivery') === (k === 'deliv'), onclick: () => { st.delivery = k === 'deliv' ? 'delivery' : 'pickup'; render(true); } }, t(k)))),
        st.delivery === 'pickup' ? h('p', { class: 'mute' }, pick(c.config, 'pickup')) : null),
      h('div', { class: 'grp' }, h('h3', {}, t('name')), h('input', { class: 't', maxlength: 80, autocomplete: 'name', value: st.name, oninput: e => { st.name = e.target.value; } }),
        h('label', { class: 'f' }, t('phone')), h('input', { class: 't', type: 'tel', inputmode: 'tel', autocomplete: 'tel', dir: 'ltr', placeholder: '5xxxxxxx', value: st.phone, oninput: e => { st.phone = e.target.value; } }),
        h('label', { class: 'f' }, t('note')), h('textarea', { class: 't', maxlength: 500, value: st.note, oninput: e => { st.note = e.target.value; } }),
        h('label', { class: 'row', style: { marginTop: '14px', fontWeight: 400 } }, h('input', { type: 'checkbox', checked: st.consent, onchange: e => { st.consent = e.target.checked; } }), t('consent'))),
      sumNode, st.err ? h('p', { class: 'err', role: 'alert' }, st.err) : null)), h('div', { class: 'bar' }, barNode)];
}
async function submit() {
  st.err = ''; if (!st.size) { st.err = t('needSize'); return render(true); } if (!st.date) { st.err = t('needDate'); return render(true); }
  if (st.name.trim().length < 2) { st.err = t('needName'); return render(true); } if (String(st.phone).replace(/\D/g, '').length < 8) { st.err = t('needPhone'); return render(true); }
  st.busy = true; const r = await rpc('rn_request', { product: st.p.id, size: st.size, days: st.days, event_date: st.date, name: st.name, phone: st.phone, consent: st.consent, note: st.note, delivery: st.delivery, idem: st.idem }); st.busy = false;
  if (!r.ok) { st.err = r.error === 'unavailable' ? t('unavailable') : r.error === 'bad_phone' ? t('needPhone') : r.error === 'network' ? t('failNet') : (r.error || 'error'); if (r.error === 'unavailable') { st.availKey = ''; st.date = ''; loadAvail(); } return render(true); }
  st.done = { ...r, product: pick(st.p, 'name'), event: st.date }; st.view = 'done'; render(); window.scrollTo(0, 0);
}
function done() {
  const d = st.done, c = st.cfg;
  return h('div', { class: 'ok' }, h('h1', {}, t('sent')), h('div', { class: 'mute' }, t('refLabel')), h('div', { class: 'ref', id: 'ref' }, d.ref),
    h('p', {}, h('span', { class: 'pill warn' }, t('r').requested)), h('p', { class: 'mute' }, `${t('pickDate')}: ${dfmt(d.start_date)} · ${t('retDate')}: ${dfmt(d.end_date)}`),
    d.hold_expires ? h('p', {}, t('holdNote') + ' ' + tfmt(d.hold_expires)) : null,
    h('p', {}, t('total') + ': ', h('b', {}, money(d.charge, c.currency)), ' · ', t('resDue') + ': ', money(d.reservation_due, c.currency), ' · ', t('security') + ': ', money(d.security, c.currency)),
    h('div', { class: 'row', style: { justifyContent: 'center', marginTop: '18px' } }, h('a', { class: 'btn acc', href: wa(c.wa, S[L.get()].wamsg(d.ref, d.product, dfmt(d.event))), target: '_blank', rel: 'noopener' }, t('wa')),
      h('button', { class: 'btn alt', onclick: () => { st.view = 'home'; st.idem = uuid(); render(); } }, t('home'))));
}
function track() {
  const k = st.track, steps = ['requested', 'awaiting_payment', 'reserved', 'ready_for_pickup', 'checked_out', 'returned', 'completed'], res = k.res;
  return h('div', { style: { maxWidth: '520px', margin: '30px auto 60px' } }, h('h1', {}, t('track')),
    h('label', { class: 'f' }, t('refLabel')), h('input', { class: 't', dir: 'ltr', value: k.ref, placeholder: 'RN-XXXXX', oninput: e => { k.ref = e.target.value; } }),
    h('label', { class: 'f' }, t('phone')), h('input', { class: 't', dir: 'ltr', type: 'tel', value: k.phone, oninput: e => { k.phone = e.target.value; } }),
    h('p', {}, h('button', { class: 'btn', disabled: k.busy, onclick: async () => { k.busy = true; render(); k.res = await rpc('rn_track', { ref: k.ref, phone: k.phone }); k.busy = false; render(); } }, t('trackBtn'))),
    res ? (res.ok ? h('div', { class: 'card', id: 'trackres' }, h('b', {}, res.ref), h('div', { class: 'steps' }, steps.map(s => h('span', { class: s === res.status ? 'on' : '' }, t('r')[s]))),
      !steps.includes(res.status) ? h('p', {}, h('span', { class: 'pill bad' }, t('r')[res.status])) : null, h('div', {}, `${t('pickDate')}: ${dfmt(res.start_date)} · ${t('retDate')}: ${dfmt(res.end_date)}`),
      h('div', {}, `${t('total')}: ${money(res.charge, st.cfg.currency)} · ${t('paid')}: ${money(res.paid, st.cfg.currency)}`), res.hold_expires ? h('div', { class: 'mute' }, t('holdUntil') + ' ' + tfmt(res.hold_expires)) : null)
      : h('p', { class: 'err', role: 'alert' }, t('notfound'))) : null);
}
let lastY = 0;
function render(keep) {
  lastY = window.scrollY; document.getElementById('ribbon').textContent = t('demoRibbon'); document.title = pick(st.cfg, 'name') + ' · OMEGA Rental demo';
  mount(app, header(), st.view === 'home' ? home() : st.view === 'product' ? product() : st.view === 'done' ? done() : track(), h('footer', {}, t('powered'), ' · ', pick(st.cfg, 'name') + ' (demo)'));
  if (keep) window.scrollTo(0, lastY);
}
(async () => {
  const [c, cfg] = await Promise.all([rpc('rn_catalog', {}), rpc('core_config', {})]);
  if (!c.ok) return mount(app, h('p', { class: 'err' }, 'Service unavailable'));
  st.cfg = { ...c, name_ar: cfg.name_ar, name_en: cfg.name_en }; brandVars(c.config.brand); render();
})();
})();
