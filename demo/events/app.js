(() => {
const { h, mount, rpc, L, money, pick, digits, dfmt, todayKW, addDays, wa, uuid } = OMX;
const S = {
  ar: { hero: 'نصمّم مناسبتك، وننفّذها بهدوء', sub: 'أخبرنا عن مناسبتك في دقيقتين. نراجع الطلب ونتواصل معك لجلسة استشارة، وبعدها يصلك عرض سعر مكتوب.', start: 'ابدأ طلبك',
    steps: ['المناسبة', 'التفاصيل', 'الخدمات', 'بياناتك'], type: 'نوع المناسبة', date: 'تاريخ المناسبة', guests: 'عدد الحضور', from: 'من', to: 'إلى', times: 'وقت الحفل (اختياري)', venue: 'الموقع أو القاعة (اختياري)', theme: 'فكرة أو طابع المناسبة (اختياري)',
    notes: 'ملاحظات', budget: 'ميزانية تقريبية (اختياري)', bmin: 'من', bmax: 'إلى', services: 'الخدمات التي تهمّك', servicesHint: 'اختياري. اختر ما تريد، والسعر النهائي يُحدَّد في العرض المكتوب.', next: 'التالي', back: 'رجوع',
    est: 'تقدير أولي من أسعار الخدمات المنشورة', estNote: 'للإرشاد فقط وليس عرض سعر. السعر النهائي يعتمد على الموقع والتفاصيل ويصلك مكتوباً بعد الاستشارة.', perGuest: 'للشخص', perHour: 'للساعة', flat: 'مبلغ ثابت',
    name: 'الاسم', phone: 'رقم الواتساب', consent: 'أوافق أن يتواصل معي فريق نور بخصوص هذا الطلب (مطلوب)', mkt: 'أرغب باستلام عروض وأفكار من نور (اختياري)', send: 'أرسل الطلب',
    needType: 'اختر نوع المناسبة', needDate: 'اختر تاريخاً صحيحاً', needGuests: 'أدخل عدد الحضور', needName: 'اكتب الاسم', needPhone: 'رقم واتساب غير صحيح', needConsent: 'الموافقة على التواصل مطلوبة لإرسال الطلب',
    errs: { bad_date: 'التاريخ لازم يكون بعد ', bad_guests: 'عدد الحضور غير صحيح', too_many: 'وصلنا عدد كبير من الطلبات من هذا الرقم اليوم. سنتواصل معك قريباً.', consent_required: 'الموافقة على التواصل مطلوبة', network: 'تعذر الاتصال، حاول مرة ثانية.' },
    thanks: 'وصلنا طلبك', refl: 'رقم الطلب', follow: 'سيتواصل معك أحد منسقينا خلال يوم عمل لتحديد موعد الاستشارة. لا يوجد أي دفع في هذه المرحلة.', waBtn: 'راسلنا على واتساب', again: 'طلب جديد', repeatNote: 'لديك طلب مسبق بنفس التاريخ والنوع، وهذا رقمه.',
    ribbon: 'عرض تجريبي لنظام OMEGA MX Events: شركة وهمية وبيانات اصطناعية. لا دفع حقيقي.', powered: 'مدعوم بنظام OMEGA MX', dayWord: 'أيام', waMsg: (r, d) => `السلام عليكم، قدمت طلب مناسبة في نور.\nرقم الطلب: ${r}\nالتاريخ: ${d}` },
  en: { hero: 'We design your occasion, and run it calmly', sub: 'Tell us about your event in two minutes. We review it, call you for a consultation, and then send a written quotation.', start: 'Start your brief',
    steps: ['Occasion', 'Details', 'Services', 'You'], type: 'Type of event', date: 'Event date', guests: 'Guests', from: 'From', to: 'To', times: 'Event time (optional)', venue: 'Venue (optional)', theme: 'Theme or idea (optional)',
    notes: 'Notes', budget: 'Rough budget (optional)', bmin: 'From', bmax: 'To', services: 'Services you are interested in', servicesHint: 'Optional. Pick what you like; the final price is set in the written quotation.', next: 'Next', back: 'Back',
    est: 'Starting estimate from published service prices', estNote: 'Guidance only, not a quotation. The final price depends on venue and details, and arrives in writing after the consultation.', perGuest: 'per guest', perHour: 'per hour', flat: 'fixed',
    name: 'Name', phone: 'WhatsApp number', consent: 'I agree that the Noor team may contact me about this request (required)', mkt: 'I would like to receive offers and ideas from Noor (optional)', send: 'Send request',
    needType: 'Choose the type of event', needDate: 'Choose a valid date', needGuests: 'Enter the number of guests', needName: 'Enter your name', needPhone: 'Invalid WhatsApp number', needConsent: 'Consent to be contacted is required to send the request',
    errs: { bad_date: 'The date must be at least ', bad_guests: 'Invalid number of guests', too_many: 'We received many requests from this number today. We will contact you soon.', consent_required: 'Consent to be contacted is required', network: 'Could not connect, please try again.' },
    thanks: 'We received your brief', refl: 'Reference', follow: 'One of our coordinators will contact you within a business day to arrange the consultation. Nothing is charged at this stage.', waBtn: 'Message us on WhatsApp', again: 'New request', repeatNote: 'You already have a request with this date and type; this is its reference.',
    ribbon: 'OMEGA MX Events demo: fictional company and synthetic data. No real payments.', powered: 'Powered by OMEGA MX', dayWord: 'days', waMsg: (r, d) => `Hello, I sent an event brief to Noor.\nReference: ${r}\nDate: ${d}` } };
const t = k => S[L.get()][k];
const app = document.getElementById('app');
const st = { cfg: null, svcs: [], step: 0, type: '', date: '', guests: '', st: '', en: '', venue: '', theme: '', notes: '', bmin: '', bmax: '', sel: new Set(), name: '', phone: '', c1: false, c2: false, err: '', busy: false, done: null, idem: uuid() };
const brand = b => { const r = document.documentElement.style; if (!b) return; r.setProperty('--ink', b.ink); r.setProperty('--paper', b.paper); r.setProperty('--accent', b.accent); r.setProperty('--accent2', b.accent2); };
const minDate = () => addDays(todayKW(), Number(st.cfg.config.min_notice_days || 7));
const hrs = () => { if (!st.st || !st.en) return 4; const [a, b] = [st.st, st.en].map(x => Number(x.slice(0, 2)) * 60 + Number(x.slice(3, 5))); return Math.max(1, ((b <= a ? b + 1440 : b) - a) / 60); };
const estimate = () => st.svcs.filter(s => st.sel.has(s.id)).reduce((a, s) => a + Number(s.unit_price) * (s.unit === 'per_guest' ? Number(st.guests || 0) : s.unit === 'per_hour' ? hrs() : 1), 0);
const lights = () => { const d = document.createElement('div'); d.innerHTML = `<svg class="lights" viewBox="0 0 600 46" preserveAspectRatio="none" aria-hidden="true"><path d="M0 8 Q75 40 150 8 T300 8 T450 8 T600 8" fill="none" stroke="currentColor" stroke-width="1.5" opacity=".5"/>${[40, 112, 188, 262, 338, 412, 488, 560].map((x, i) => `<circle cx="${x}" cy="${[27, 30, 27, 30, 27, 30, 27, 30][i]}" r="6" fill="${['#B4452F', '#2E5E5A', '#C9A24A'][i % 3]}"/>`).join('')}</svg>`; return d.firstChild; };
const header = () => h('header', { class: 'top' }, h('div', { class: 'logo' }, pick(st.cfg, 'name')), h('div', { class: 'seg', role: 'group', 'aria-label': 'Language' }, h('button', { 'aria-pressed': L.get() === 'ar', onclick: () => { L.set('ar'); render(); } }, 'عربي'), h('button', { 'aria-pressed': L.get() === 'en', onclick: () => { L.set('en'); render(); } }, 'EN')));
const stepBar = () => h('div', { class: 'steps', 'aria-label': 'Steps' }, t('steps').map((s, i) => h('span', { class: i === st.step ? 'on' : i < st.step ? 'done' : '' }, digits(i + 1) + ' · ' + s)));
const inp = (k, ty, extra) => h('input', { class: 't', type: ty || 'text', value: st[k], oninput: e => { st[k] = e.target.value; if (k === 'guests' || k === 'st' || k === 'en') upEst(); }, ...(extra || {}) });
let estBox;
const upEst = () => { if (!estBox) return; estBox.firstChild && (estBox.querySelector('b').textContent = money(estimate(), st.cfg.currency)); };

function s0() {
  return h('div', { class: 'panel' }, h('h2', {}, t('type')), h('div', { class: 'types', role: 'group', 'aria-label': t('type') }, st.cfg.config.types.map(x => h('button', { class: 'type', 'data-type': x.id, 'aria-pressed': st.type === x.id, onclick: () => { st.type = x.id; if (!st.guests) st.guests = String(Math.max(x.min, 50)); render(); } }, x[L.get()] || x.en))));
}
function s1() {
  const ty = st.cfg.config.types.find(x => x.id === st.type) || {};
  return h('div', { class: 'panel' }, h('div', { class: 'two' }, h('div', {}, h('label', { class: 'f', for: 'd' }, t('date')), h('input', { class: 't', type: 'date', id: 'd', min: minDate(), value: st.date, oninput: e => { st.date = e.target.value; } })),
    h('div', {}, h('label', { class: 'f', for: 'g' }, t('guests') + (ty.min ? ` (${digits(ty.min)}–${digits(ty.max)})` : '')), h('input', { class: 't', type: 'number', id: 'g', min: 1, max: 5000, inputmode: 'numeric', value: st.guests, dir: 'ltr', oninput: e => { st.guests = e.target.value; } }))),
    h('label', { class: 'f' }, t('times')), h('div', { class: 'two' }, h('div', {}, h('small', { class: 'mute' }, t('from')), h('input', { class: 't', type: 'time', value: st.st, 'aria-label': t('from'), oninput: e => { st.st = e.target.value; } })), h('div', {}, h('small', { class: 'mute' }, t('to')), h('input', { class: 't', type: 'time', value: st.en, 'aria-label': t('to'), oninput: e => { st.en = e.target.value; } }))),
    h('label', { class: 'f', for: 'v' }, t('venue')), h('input', { class: 't', id: 'v', maxlength: 160, value: st.venue, oninput: e => { st.venue = e.target.value; } }),
    h('label', { class: 'f', for: 'th' }, t('theme')), h('input', { class: 't', id: 'th', maxlength: 80, value: st.theme, oninput: e => { st.theme = e.target.value; } }),
    h('label', { class: 'f' }, t('budget')), h('div', { class: 'two' }, h('input', { class: 't', type: 'number', min: 0, dir: 'ltr', placeholder: t('bmin'), 'aria-label': t('bmin'), value: st.bmin, oninput: e => { st.bmin = e.target.value; } }), h('input', { class: 't', type: 'number', min: 0, dir: 'ltr', placeholder: t('bmax'), 'aria-label': t('bmax'), value: st.bmax, oninput: e => { st.bmax = e.target.value; } })));
}
function s2() {
  const unit = s => s.unit === 'per_guest' ? t('perGuest') : s.unit === 'per_hour' ? t('perHour') : t('flat');
  estBox = h('div', { class: 'est', id: 'est' }, h('div', { class: 'mute' }, t('est')), h('b', {}, money(estimate(), st.cfg.currency)), h('p', { class: 'mute', style: { margin: '6px 0 0', fontSize: '13.5px' } }, t('estNote')));
  return h('div', { class: 'panel' }, h('h2', {}, t('services')), h('p', { class: 'mute' }, t('servicesHint')), h('div', { class: 'svc', role: 'group', 'aria-label': t('services') }, st.svcs.map(s => h('button', { 'data-svc': s.id, 'aria-pressed': st.sel.has(s.id),
    onclick: e => { st.sel.has(s.id) ? st.sel.delete(s.id) : st.sel.add(s.id); e.currentTarget.setAttribute('aria-pressed', st.sel.has(s.id)); upEst(); } }, h('span', {}, pick(s, 'name'), h('small', {}, pick(s, 'desc'))), h('span', { class: 'mute', style: { whiteSpace: 'nowrap' } }, money(s.unit_price, st.cfg.currency) + ' · ' + unit(s))))), estBox,
    h('label', { class: 'f', for: 'nt' }, t('notes')), h('textarea', { class: 't', id: 'nt', maxlength: 1000, value: st.notes, oninput: e => { st.notes = e.target.value; } }));
}
function s3() {
  return h('div', { class: 'panel' }, h('label', { class: 'f', for: 'nm' }, t('name')), h('input', { class: 't', id: 'nm', autocomplete: 'name', maxlength: 80, value: st.name, oninput: e => { st.name = e.target.value; } }),
    h('label', { class: 'f', for: 'ph' }, t('phone')), h('input', { class: 't', id: 'ph', type: 'tel', inputmode: 'tel', autocomplete: 'tel', dir: 'ltr', placeholder: '5xxxxxxx', value: st.phone, oninput: e => { st.phone = e.target.value; } }),
    h('label', { class: 'chk' }, h('input', { type: 'checkbox', id: 'c1', checked: st.c1, onchange: e => { st.c1 = e.target.checked; } }), t('consent')), h('label', { class: 'chk' }, h('input', { type: 'checkbox', id: 'c2', checked: st.c2, onchange: e => { st.c2 = e.target.checked; } }), t('mkt')));
}
function validate() {
  if (st.step === 0 && !st.type) return t('needType');
  if (st.step === 1) { if (!st.date || st.date < minDate()) return t('needDate') + ' (' + dfmt(minDate()) + ')'; if (!(Number(st.guests) >= 1 && Number(st.guests) <= 5000)) return t('needGuests'); }
  if (st.step === 3) { if (st.name.trim().length < 2) return t('needName'); if (st.phone.replace(/\D/g, '').length < 8) return t('needPhone'); if (!st.c1) return t('needConsent'); }
  return '';
}
async function submit() {
  st.busy = true; render();
  const r = await rpc('ev_inquire', { type: st.type, event_date: st.date, guests: Number(st.guests), start_time: st.st || null, end_time: st.en || null, venue: st.venue, theme: st.theme, notes: st.notes, budget_min: st.bmin || null, budget_max: st.bmax || null,
    services: [...st.sel], name: st.name, phone: st.phone, consent_contact: st.c1, consent_marketing: st.c2, idem: st.idem });
  st.busy = false;
  if (!r.ok) { st.err = r.error === 'bad_date' ? t('errs').bad_date + dfmt(minDate()) : (t('errs')[r.error] || r.error || 'error'); if (r.error === 'bad_date') st.step = 1; return render(); }
  st.done = r; render(); window.scrollTo(0, 0);
}
function done() {
  const d = st.done;
  return h('div', { class: 'ok', id: 'done' }, h('h1', {}, t('thanks')), h('div', { class: 'mute' }, t('refl')), h('div', { class: 'ref', id: 'ref' }, d.ref), d.repeat ? h('p', { class: 'mute' }, t('repeatNote')) : null, h('p', { style: { maxWidth: '46ch', margin: '12px auto' } }, t('follow')),
    h('div', { class: 'row', style: { justifyContent: 'center', marginTop: '16px' } }, h('a', { class: 'btn acc', target: '_blank', rel: 'noopener', href: wa(st.cfg.wa, t('waMsg')(d.ref, dfmt(st.date))) }, t('waBtn')), h('button', { class: 'btn alt', onclick: () => { Object.assign(st, { step: 0, type: '', date: '', guests: '', st: '', en: '', venue: '', theme: '', notes: '', bmin: '', bmax: '', sel: new Set(), name: '', phone: '', c1: false, c2: false, err: '', done: null, idem: uuid() }); render(); } }, t('again'))));
}
function render() {
  document.getElementById('ribbon').textContent = t('ribbon'); document.title = pick(st.cfg, 'name') + ' · OMEGA Events demo';
  if (st.done) return mount(app, header(), done(), footer());
  const body = [s0, s1, s2, s3][st.step]();
  mount(app, header(), h('section', { class: 'hero' }, h('h1', {}, t('hero')), h('p', {}, t('sub')), lights()), stepBar(), body, st.err ? h('p', { class: 'err', role: 'alert', id: 'err' }, st.err) : null,
    h('div', { class: 'row', style: { justifyContent: 'space-between', marginBottom: '30px' } }, st.step > 0 ? h('button', { class: 'btn alt', id: 'back', onclick: () => { st.err = ''; st.step--; render(); } }, t('back')) : h('span'),
      st.step < 3 ? h('button', { class: 'btn', id: 'next', onclick: () => { st.err = validate(); if (!st.err) st.step++; render(); window.scrollTo(0, 0); } }, t('next')) : h('button', { class: 'btn acc', id: 'send', disabled: st.busy, onclick: () => { st.err = validate(); if (st.err) return render(); submit(); } }, t('send'))), footer());
}
const footer = () => h('footer', {}, t('powered'), ' · ', pick(st.cfg, 'name') + ' (demo)');
(async () => {
  const [c, cfg] = await Promise.all([rpc('ev_catalog', {}), rpc('core_config', {})]);
  if (!c.ok) return mount(app, h('p', { class: 'err' }, 'Service unavailable'));
  st.cfg = { ...c, name_ar: cfg.name_ar, name_en: cfg.name_en }; st.svcs = c.services; brand(c.config.brand); render();
})();
})();
