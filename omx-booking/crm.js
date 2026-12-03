// Reception CRM: customers, profiles, statuses, insights, exports. Reusable for any salon:
// it reads names and services from salon.js and talks only to the database functions.
// Loaded before the page script; it uses the page's helpers ($, t, esc, open, toast, st, L …) when called.
window.CRM_T = {
 ar: { tabDay: 'المواعيد', tabCrm: 'الزبائن', tabStats: 'الأرقام',
  search: 'ابحثي بالاسم أو الرقم', segAll: 'الكل', segNew: 'جدد هالشهر', segReturning: 'رجعوا أكثر من مرة', segFrequent: 'دائمات (٤+)', segActive: 'نشطات', segInactive: 'منقطعات ٩٠ يوم',
  segUpcoming: 'عندهم موعد قادم', segMarketing: 'وافقوا على العروض', segIssues: 'إلغاء أو عدم حضور',
  nCust: '{n} زبونة', noCust: 'ما فيه زبائن بهالفلتر.', more: 'عرض المزيد', newC: 'جديدة', retC: 'راجعة', visits: '{n} زيارة', nextA: 'الموعد الجاي', lastA: 'آخر زيارة',
  total: 'الحجوزات', completed: 'حضرت', cancels: 'إلغاء', noShows: 'ما حضرت', spent: 'المدفوع المسجّل', first: 'أول حجز', favPro: 'المختصة المفضلة', favSvc: 'الخدمة الأكثر',
  history: 'سجل المواعيد', notes: 'ملاحظات داخلية', addNote: 'إضافة ملاحظة', notePh: 'ملاحظة للفريق فقط', profileNote: 'ملاحظة دائمة',
  edit: 'تعديل البيانات', mktOn: 'وافقت على استلام العروض', mktOff: 'ما وافقت على العروض', mktLabel: 'الزبونة وافقت بنفسها على استلام العروض على واتساب', mktSince: 'منذ',
  waChat: 'محادثة واتساب', call: 'اتصال', updated: 'انحفظ', dupPhone: 'هالرقم مسجّل لزبونة ثانية.', badPhone: 'رقم غير صحيح', erase: 'حذف بيانات الزبونة',
  eraseP: 'يمسح الاسم والرقم والملاحظات نهائياً، ويبقى سجل المواعيد بدون بيانات شخصية. اكتبي ERASE للتأكيد.', erased: 'انحذفت البيانات',
  st_pending: 'بانتظار التأكيد', st_confirmed: 'مؤكد', st_completed: 'حضرت', st_cancelled: 'ملغي', st_no_show: 'ما حضرت',
  confirmB: 'تأكيد', doneB: 'حضرت', noShowB: 'ما حضرت', doneT: 'تسجيل الحضور', paidL: 'المبلغ المدفوع فعلياً (د.ك) · اختياري', paidH: 'سجّليه بس إذا استلمتيه. هالرقم يدخل في الإيرادات المسجّلة.',
  stFuture: 'ما تقدرين تسجلين حضور لموعد ما بدا.', stOk: 'انحفظت الحالة', profile: 'ملف الزبونة',
  export: 'تصدير', exportP: 'للمديرة فقط. كل تصدير ينسجّل.', exSeg: 'القائمة', exFrom: 'من', exTo: 'إلى', csv: 'CSV', xlsx: 'Excel', exDone: 'تم تصدير {n} زبونة', exNone: 'ما فيه أحد بهالقائمة',
  sCust: 'الزبائن المسجلات', sNew: 'جدد هالشهر', sRet: 'نسبة الراجعات', sCanc: 'نسبة الإلغاء', sNs: 'نسبة عدم الحضور', sAvg: 'متوسط الحجوزات للزبونة', sRev: 'الإيرادات المسجّلة',
  sRevN: 'من {n} دفعة سجلها الاستقبال. ما يشمل اللي ما انسجّل.', sRevNone: 'ما فيه دفعات مسجّلة لين الحين.', sTop: 'أكثر الخدمات طلباً', sTrend: 'الحجوزات والزبائن الجدد آخر ٦ شهور',
  sBook: 'حجوزات', sNewC: 'زبائن جدد', sTest: 'بيانات تجريبية', sOpt: 'وافقوا على العروض', audit: 'سجل العمليات الحساسة', aExport: 'تصدير', aUpdate: 'تعديل زبونة', aErase: 'حذف بيانات', aStatus: 'تغيير حالة', aNote: 'ملاحظة',
  cols: ['الاسم', 'واتساب (دولي)', 'أول حجز', 'آخر زيارة', 'الموعد القادم', 'الحجوزات', 'حضرت', 'إلغاء', 'ما حضرت', 'المدفوع المسجّل', 'المختصة المفضلة', 'موافقة العروض', 'تاريخ الموافقة', 'تاريخ التسجيل'] },
 en: { tabDay: 'Appointments', tabCrm: 'Customers', tabStats: 'Insights',
  search: 'Search name or number', segAll: 'All', segNew: 'New this month', segReturning: 'Returning', segFrequent: 'Frequent (4+)', segActive: 'Active', segInactive: 'Inactive 90 days',
  segUpcoming: 'Upcoming visit', segMarketing: 'Opted in to offers', segIssues: 'Cancels / no-shows',
  nCust: '{n} customers', noCust: 'No customers in this view.', more: 'Show more', newC: 'New', retC: 'Returning', visits: '{n} visits', nextA: 'Next visit', lastA: 'Last visit',
  total: 'Bookings', completed: 'Attended', cancels: 'Cancelled', noShows: 'No-shows', spent: 'Recorded paid', first: 'First booking', favPro: 'Preferred specialist', favSvc: 'Top service',
  history: 'Appointment history', notes: 'Internal notes', addNote: 'Add note', notePh: 'Visible to the team only', profileNote: 'Profile note',
  edit: 'Edit details', mktOn: 'Agreed to receive offers', mktOff: 'Has not agreed to offers', mktLabel: 'The customer herself agreed to receive offers on WhatsApp', mktSince: 'since',
  waChat: 'WhatsApp chat', call: 'Call', updated: 'Saved', dupPhone: 'This number belongs to another customer.', badPhone: 'Invalid number', erase: 'Delete customer data',
  eraseP: 'Permanently removes name, number and notes. The appointment history stays without personal data. Type ERASE to confirm.', erased: 'Data deleted',
  st_pending: 'Pending', st_confirmed: 'Confirmed', st_completed: 'Attended', st_cancelled: 'Cancelled', st_no_show: 'No-show',
  confirmB: 'Confirm', doneB: 'Attended', noShowB: 'No-show', doneT: 'Mark as attended', paidL: 'Amount actually paid (KWD) · optional', paidH: 'Only if you received it. It counts toward recorded revenue.',
  stFuture: 'You cannot mark an appointment that has not started.', stOk: 'Status saved', profile: 'Customer profile',
  export: 'Export', exportP: 'Admins only. Every export is logged.', exSeg: 'List', exFrom: 'From', exTo: 'To', csv: 'CSV', xlsx: 'Excel', exDone: 'Exported {n} customers', exNone: 'Nobody in this list',
  sCust: 'Registered customers', sNew: 'New this month', sRet: 'Returning rate', sCanc: 'Cancellation rate', sNs: 'No-show rate', sAvg: 'Bookings per customer', sRev: 'Recorded revenue',
  sRevN: 'From {n} payments entered by reception. Unrecorded payments are not included.', sRevNone: 'No payments recorded yet.', sTop: 'Most booked services', sTrend: 'Bookings and new customers, last 6 months',
  sBook: 'Bookings', sNewC: 'New customers', sTest: 'Test data', sOpt: 'Opted in to offers', audit: 'Sensitive actions log', aExport: 'Export', aUpdate: 'Customer edited', aErase: 'Data deleted', aStatus: 'Status change', aNote: 'Note',
  cols: ['Name', 'WhatsApp (international)', 'First booking', 'Last visit', 'Next visit', 'Bookings', 'Attended', 'Cancelled', 'No-shows', 'Recorded paid', 'Preferred specialist', 'Offers consent', 'Consent date', 'Registered'] }
};

const CRM = (() => {
  const c = { seg: 'all', q: '', items: [], total: 0, off: 0, timer: null, stats: null };
  const SEGS = ['all', 'new', 'returning', 'frequent', 'active', 'inactive', 'upcoming', 'marketing', 'issues'];
  const segKey = s => 'seg' + s[0].toUpperCase() + s.slice(1);
  const pct = v => v == null ? '—' : Math.round(v * 1000) / 10 + '%';
  const kwd = v => v == null ? '—' : Number(v).toFixed(3) + (L === 'ar' ? ' د.ك' : ' KWD');
  const day = s => s ? KT.fmtDay(s.slice(0, 10), L, { day: 'numeric', month: 'short', year: 'numeric' }) : '—';
  const dt = s => s ? `${day(s)} · ${hm(s.slice(11, 16))}` : '—';
  const fmtPh = p => p && /^\d+$/.test(p) ? (p.startsWith('965') && p.length === 11 ? `+965 ${p.slice(3, 7)} ${p.slice(7)}` : '+' + p) : (p || '');
  const monthStart = () => KT.today().slice(0, 8) + '01';
  const isAdmin = () => st.role === 'admin';

  function tabs() {
    const k = st.tab || 'day';
    $('tabs').innerHTML = [['day', 'tabDay'], ['crm', 'tabCrm'], ['stats', 'tabStats']].map(([id, l]) =>
      `<button class="tab" type="button" data-tab="${id}" aria-selected="${k === id}" role="tab">${t(l)}</button>`).join('');
    $('dayView').hidden = k !== 'day'; $('crmView').hidden = k !== 'crm'; $('statsView').hidden = k !== 'stats';
    document.querySelector('.fab').hidden = k !== 'day';
  }
  function setTab(k) { st.tab = k; try { sessionStorage.setItem('omx-rtab', k); } catch (e) {} tabs(); if (k === 'crm') { drawList(); load(true); } if (k === 'stats') loadStats(); }

  // ── customer list ──
  async function load(reset) {
    if (reset) { c.off = 0; c.items = []; }
    const p = { q: c.q, segment: c.seg, limit: 30, offset: c.off };
    if (c.seg === 'new') { p.from = monthStart(); p.to = KT.today(); }
    const r = await API.crm.list(p);
    if (!r.ok) { if (r.error === 'forbidden') { API.signOut(); return showLogin(t('forbidden')); } return toast(t('netErr')); }
    c.items = reset ? r.items : c.items.concat(r.items); c.total = r.total; c.off = c.items.length; drawList();
  }
  function drawList() {
    const v = $('crmView'); if (!v.dataset.ready) {
      v.innerHTML = `<div class="crmtop"><input id="cq" type="search" autocomplete="off"><div class="chips" id="segs"></div></div>
        <div id="exBox"></div><div class="meta"><span id="ccount"></span></div><div class="list" id="clist"></div>
        <div style="text-align:center;margin:12px 0"><button class="pill" id="cmore" type="button" hidden></button></div>`;
      v.dataset.ready = 1;
      $('cq').oninput = () => { clearTimeout(c.timer); c.timer = setTimeout(() => { c.q = $('cq').value.trim(); load(true); }, 250); };
      $('cmore').onclick = () => load(false);
    }
    $('cq').placeholder = t('search');
    $('segs').innerHTML = SEGS.map(s => `<button class="pill" type="button" data-seg="${s}" aria-pressed="${c.seg === s}">${t(segKey(s))}</button>`).join('');
    $('ccount').textContent = t('nCust').replace('{n}', c.total);
    $('clist').innerHTML = c.items.length ? c.items.map(row).join('') : `<div class="empty">${t('noCust')}</div>`;
    $('cmore').hidden = c.items.length >= c.total; $('cmore').textContent = t('more');
    // keep the export panel (and its open/closed state) when the list refreshes
    if (!isAdmin()) $('exBox').innerHTML = ''; else if (!$('exs') || $('exBox').dataset.lang !== L) { $('exBox').innerHTML = exportBox(); $('exBox').dataset.lang = L; }
  }
  function row(x) {
    const ret = x.total >= 2;
    return `<button class="crow" type="button" data-cust="${x.id}"><span class="av">${esc((x.name || '?').trim().slice(0, 1))}</span>
      <span class="cmain"><b>${esc(x.name)}</b><span class="phone">${esc(fmtPh(x.phone))}</span></span>
      <span class="cside"><span class="tag ${ret ? 'ret' : 'new'}">${ret ? t('retC') : t('newC')}</span>
        <small>${t('visits').replace('{n}', x.total)}${x.no_shows ? ` · <span class="bad">${x.no_shows} ${t('noShows')}</span>` : ''}</small>
        <small>${x.next ? t('nextA') + ': ' + day(x.next) : x.last ? t('lastA') + ': ' + day(x.last) : ''}</small></span></button>`;
  }

  // ── exports (admin) ──
  function exportBox() {
    return `<details class="exbox"><summary>${t('export')}</summary><p class="hint">${t('exportP')}</p><div class="f">
      <div><label for="exs">${t('exSeg')}</label><select id="exs">${SEGS.filter(s => s !== 'issues' && s !== 'active').map(s => `<option value="${s}">${t(segKey(s))}</option>`).join('')}</select></div>
      <div class="two" id="exRange" hidden><div><label for="exf">${t('exFrom')}</label><input type="date" id="exf" value="${monthStart()}"></div><div><label for="ext">${t('exTo')}</label><input type="date" id="ext" value="${KT.today()}"></div></div>
      <div class="btns" style="margin-top:4px"><button class="btn ghost" type="button" data-ex="csv">${t('csv')}</button><button class="btn primary" type="button" data-ex="xlsx">${t('xlsx')}</button></div></div></details>`;
  }
  async function doExport(kind) {
    const seg = $('exs').value, p = { segment: seg };
    if (seg === 'new') { p.from = $('exf').value; p.to = $('ext').value; }
    const r = await API.crm.export(p);
    if (!r.ok) return toast(r.error === 'forbidden' ? t('forbidden') : t('netErr'));
    if (!r.rows.length) return toast(t('exNone'));
    const rows = r.rows.map(x => [x.name, fmtPh(x.phone).replace(/^\+/, ''), (x.first || '').slice(0, 10), (x.last || '').slice(0, 10), (x.next || '').replace('T', ' '),
      x.total, x.completed, x.cancelled, x.no_shows, x.spent == null ? '' : x.spent, nm(proBy(x.fav_specialist)), x.marketing ? (L === 'ar' ? 'نعم' : 'Yes') : (L === 'ar' ? 'لا' : 'No'),
      x.marketing && x.marketing_at ? String(x.marketing_at).slice(0, 10) : '', String(x.created_at).slice(0, 10)]);
    const name = `${S.calendar}-customers-${seg}-${KT.today()}.${kind}`;
    XPORT.save(kind === 'csv' ? XPORT.csv(t('cols'), rows) : XPORT.xlsx(t('cols'), rows, { rtl: L === 'ar', numericCols: [5, 6, 7, 8, 9], sheet: t('tabCrm') }), name);
    toast(t('exDone').replace('{n}', rows.length));
  }

  // ── profile ──
  async function profile(id) {
    const r = await API.crm.get(id);
    if (!r.ok) return toast(r.error === 'forbidden' ? t('forbidden') : t('netErr'));
    const x = r.customer, ph = x.phone;
    const stat = (k, v) => `<div class="kv"><span>${t(k)}</span><b>${v}</b></div>`;
    open(`<div class="phead"><span class="av lg">${esc(x.name.slice(0, 1))}</span><div><h3 style="margin:0">${esc(x.name)}</h3>
        <a class="phone" href="tel:+${esc(ph)}">${esc(fmtPh(ph))}</a> <span class="tag ${x.total >= 2 ? 'ret' : 'new'}">${x.total >= 2 ? t('retC') : t('newC')}</span></div></div>
      <div class="btns" style="margin:10px 0 14px"><a class="btn wa" href="https://wa.me/${esc(ph)}" target="_blank" rel="noopener">${t('waChat')}</a><a class="btn ghost" href="tel:+${esc(ph)}">${t('call')}</a></div>
      <div class="kvs">${stat('total', x.total)}${stat('completed', x.completed)}${stat('cancels', x.cancelled)}${stat('noShows', x.no_shows)}
        ${stat('spent', kwd(x.spent))}${stat('first', day(x.first))}${stat('lastA', day(x.last))}${stat('nextA', x.next ? dt(x.next) : '—')}
        ${stat('favPro', esc(nm(proBy(x.fav_specialist)) || '—'))}${stat('favSvc', esc(nm(svcBy(x.fav_service)) || '—'))}</div>
      <div class="mkt ${x.marketing ? 'on' : ''}">${x.marketing ? '✓ ' + t('mktOn') + (x.marketing_at ? ` · ${t('mktSince')} ${day(x.marketing_at)}` : '') : t('mktOff')}</div>
      <details class="exbox"><summary>${t('edit')}</summary><div class="f">
        <div class="two"><div><label for="en">${t('name')}</label><input id="en" value="${esc(x.name)}"></div><div><label for="ep">${t('tel')}</label><input id="ep" type="tel" dir="ltr" value="${esc(ph)}"></div></div>
        <div><label for="eno">${t('profileNote')}</label><input id="eno" value="${esc(x.notes || '')}"></div>
        <label class="optin"><input type="checkbox" id="emk" ${x.marketing ? 'checked' : ''}> <span>${t('mktLabel')}</span></label>
        <div class="msg bad" id="eErr" hidden></div><div class="btns"><button class="btn primary" id="esave" type="button">${t('save')}</button></div></div></details>
      <h4>${t('notes')}</h4>${x.notes ? `<div class="msg warn" style="margin-bottom:8px">${esc(x.notes)}</div>` : ''}
      <div class="notes">${r.notes.map(n => `<div class="note"><small>${dt(n.at)}</small>${esc(n.body)}</div>`).join('')}</div>
      <div class="f" style="margin-top:8px"><div class="two"><input id="nb" placeholder="${t('notePh')}" maxlength="600"><button class="btn ghost" id="nadd" type="button">${t('addNote')}</button></div></div>
      <h4>${t('history')}</h4><div class="hist">${r.history.map(h => `<div class="hrow"><span>${dt(h.start)}</span><span>${esc(nm(svcBy(h.service)) || h.service)} · ${esc(nm(proBy(h.specialist)))}</span>
        <span class="tag st-${h.status}">${t('st_' + h.status)}</span>${h.amount_paid != null ? `<span>${kwd(h.amount_paid)}</span>` : ''}<span class="ref">${esc(h.ref)}</span></div>`).join('') || '—'}</div>
      ${isAdmin() ? `<details class="exbox danger-z"><summary>${t('erase')}</summary><p class="hint">${t('eraseP')}</p><div class="two"><input id="ec" dir="ltr" autocomplete="off"><button class="btn danger" id="edel" type="button">${t('erase')}</button></div></details>` : ''}
      <div class="btns"><button class="btn ghost" type="button" id="x">${t('close')}</button></div>`);
    $('x').onclick = closeSheet;
    $('esave').onclick = async () => {
      const r2 = await API.crm.update({ id, name: $('en').value, phone: $('ep').value.replace(/\D/g, ''), notes: $('eno').value, marketing: $('emk').checked });
      if (!r2.ok) { $('eErr').textContent = r2.error === 'duplicate_phone' ? t('dupPhone') : r2.error === 'details' ? t('need') : t('netErr'); $('eErr').hidden = false; return; }
      toast(t('updated')); profile(id); if (st.tab === 'crm') load(true);
    };
    $('nadd').onclick = async () => { const b = $('nb').value.trim(); if (!b) return; const r2 = await API.crm.note({ id, body: b }); if (r2.ok) { toast(t('updated')); profile(id); } else toast(t('netErr')); };
    if ($('edel')) $('edel').onclick = async () => {
      const r2 = await API.crm.erase({ id, confirm: $('ec').value.trim() });
      if (r2.ok) { closeSheet(); toast(t('erased')); load(true); } else toast(r2.error === 'confirm' ? 'ERASE' : t('netErr'));
    };
  }

  // ── status from the day view ──
  async function setStatus(i, to) {
    if (to === 'completed') {
      open(`<h3>${t('doneT')}</h3><div class="msg ok" style="margin-bottom:10px">${esc(i.name)} · ${esc(nm(svcBy(i.service)))} · ${hm(i.start.slice(11))}</div>
        <div class="f"><div><label for="amt">${t('paidL')}</label><input id="amt" type="number" inputmode="decimal" min="0" step="0.001" dir="ltr"><p class="hint" style="margin:6px 0 0">${t('paidH')}</p></div>
        <div class="msg bad" id="fErr" hidden></div><div class="btns"><button class="btn primary" id="save" type="button">${t('doneB')}</button><button class="btn ghost" id="x" type="button">${t('back')}</button></div></div>`);
      $('x').onclick = closeSheet;
      $('save').onclick = async () => { const r = await API.staff.setStatus({ id: i.id, status: 'completed', amount: $('amt').value }); after(r, true); };
      return;
    }
    after(await API.staff.setStatus({ id: i.id, status: to }));
  }
  function after(r, sheet) {
    if (r.ok) { if (sheet) closeSheet(); toast(t('stOk')); load_day(); return; }
    const m = r.error === 'future' ? t('stFuture') : r.error === 'forbidden' ? t('forbidden') : t('netErr');
    if (sheet && $('fErr')) { $('fErr').textContent = m; $('fErr').hidden = false; } else toast(m);
  }
  const load_day = () => window.load && window.load();

  // ── insights ──
  async function loadStats() {
    const r = await API.crm.stats(); if (!r.ok) return toast(r.error === 'forbidden' ? t('forbidden') : t('netErr'));
    c.stats = r; let au = null;
    if (isAdmin()) { const a = await API.crm.audit(); if (a.ok) au = a.items; }
    drawStats(au);
  }
  function drawStats(au) {
    const s = c.stats; if (!s) return;
    const tile = (k, v, n) => `<div class="tile"><span>${t(k)}</span><b>${v}</b>${n ? `<small>${n}</small>` : ''}</div>`;
    const maxS = Math.max(1, ...s.top_services.map(x => x.n)), maxM = Math.max(1, ...s.monthly.map(x => Math.max(x.bookings, x.new_customers)));
    const mon = m => new Date(m + '-15T12:00:00Z').toLocaleDateString(L === 'ar' ? 'ar-KW-u-nu-latn' : 'en-GB', { month: 'short' });
    const act = { export: 'aExport', customer_update: 'aUpdate', customer_erase: 'aErase', booking_status: 'aStatus', note_add: 'aNote' };
    $('statsView').innerHTML = `${S.sample ? `<div class="msg warn" style="margin:12px 0">${t('sTest')}</div>` : ''}
      <div class="tiles">${tile('sCust', s.customers)}${tile('sNew', s.new_this_month)}${tile('sRet', pct(s.returning_rate))}${tile('sOpt', s.marketing_optin)}
      ${tile('sCanc', pct(s.cancellation_rate))}${tile('sNs', pct(s.no_show_rate))}${tile('sAvg', s.avg_visits_per_customer == null ? '—' : s.avg_visits_per_customer)}
      ${tile('sRev', s.recorded_payments ? kwd(s.recorded_revenue) : '—', s.recorded_payments ? t('sRevN').replace('{n}', s.recorded_payments) : t('sRevNone'))}</div>
      <h4>${t('sTop')}</h4><div class="bars">${s.top_services.map(x => `<div class="bar"><span>${esc(nm(svcBy(x.service)) || x.service)}</span><i style="width:${x.n / maxS * 100}%"></i><b>${x.n}</b></div>`).join('') || '—'}</div>
      <h4>${t('sTrend')}</h4><div class="trend">${s.monthly.map(m => `<div class="mcol"><div class="mb"><i class="b1" style="height:${m.bookings / maxM * 100}%" title="${m.bookings}"></i><i class="b2" style="height:${m.new_customers / maxM * 100}%" title="${m.new_customers}"></i></div><small>${mon(m.month)}</small><small>${m.bookings}/${m.new_customers}</small></div>`).join('')}</div>
      <div class="legend"><span><i class="b1"></i>${t('sBook')}</span><span><i class="b2"></i>${t('sNewC')}</span></div>
      ${au ? `<h4>${t('audit')}</h4><div class="hist">${au.slice(0, 40).map(a => `<div class="hrow"><span>${dt(a.at)}</span><span>${t(act[a.action] || 'aNote')}</span><span class="ref">${esc(a.target || '')}</span><span>${esc(a.detail && a.detail.rows != null ? a.detail.rows + ' rows' : a.detail && a.detail.to ? t('st_' + a.detail.to) : '')}</span></div>`).join('') || '—'}</div>` : ''}`;
  }

  document.addEventListener('click', e => {
    const b = e.target.closest('[data-tab],[data-seg],[data-cust],[data-ex],[data-st]'); if (!b) return;
    if (b.dataset.tab) setTab(b.dataset.tab);
    else if (b.dataset.seg) { c.seg = b.dataset.seg; load(true); }
    else if (b.dataset.cust) profile(b.dataset.cust);
    else if (b.dataset.ex) doExport(b.dataset.ex);
    else if (b.dataset.st) setStatus(st.items.find(i => i.id === b.dataset.id), b.dataset.st);
  });
  document.addEventListener('change', e => { if (e.target.id === 'exs') $('exRange').hidden = e.target.value !== 'new'; });
  return { tabs, setTab, profile, redraw: () => { tabs(); if (st.tab === 'crm') drawList(); if (st.tab === 'stats') drawStats(); } };
})();
