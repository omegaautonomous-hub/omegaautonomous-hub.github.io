// OMEGA MX suite · shared browser code: backend calls, safe DOM builder, language, money, exports.
window.OMX = (() => {
  const ENV = window.OMX_ENV || {};
  const local = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) || !ENV.url;
  const base = (local ? location.origin : ENV.url).replace(/\/$/, '');
  const anon = local ? 'local-anon' : ENV.anon;
  const TENANT = window.OMX_TENANT;
  const KEY = 'omx-session-' + TENANT;
  let session = null;
  try { session = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
  const save = s => { session = s; try { s ? localStorage.setItem(KEY, JSON.stringify(s)) : localStorage.removeItem(KEY); } catch (e) {} };

  async function authCall(body, grant) {
    const r = await fetch(`${base}/auth/v1/token?grant_type=${grant}`, { method: 'POST', headers: { apikey: anon, 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok || !j.access_token) throw new Error('auth');
    save({ access_token: j.access_token, refresh_token: j.refresh_token, expires_at: Date.now() + (j.expires_in || 3600) * 1000, email: body.email || (session && session.email) });
    return session;
  }
  async function token() {
    if (!session) return null;
    if (Date.now() > session.expires_at - 60e3) { try { await authCall({ refresh_token: session.refresh_token }, 'refresh_token'); } catch (e) { save(null); return null; } }
    return session.access_token;
  }
  // ---- DEMO MODE (static hosting, no backend): catalogue snapshot + simulated requests. Nothing is stored or sent.
  let demoData = null;
  async function demoRpc(fn, a, staff) {
    if (staff) return { ok: false, error: 'signed_out' };
    if (!demoData) { try { demoData = await (await fetch(ENV.demoData || '../omx-shared/demo-data.json')).json(); } catch (e) { return { ok: false, error: 'network' }; } }
    const D = demoData[TENANT] || {}, day = n => new Date(Date.now() + 3 * 3600e3 + n * 864e5).toISOString().slice(0, 10);
    const ref = p => p + '-DEMO' + Math.random().toString(36).slice(2, 5).toUpperCase();
    if (fn === 'core_config') return D.core_config;
    if (/_catalog$/.test(fn)) return D.catalog;
    if (fn === 'cc_availability') { const days = {}; for (let i = 0; i < (a.days || 56); i++) { const d = day(i); days[d] = i < 2 ? { open: false, reason: 'lead_time', earliest: day(2) } : (i % 9 === 4 ? { open: false, reason: 'full' } : { open: true, left: 3 }); } return { ok: true, days }; }
    if (fn === 'rn_availability') { const days = {}; for (let i = 2; i < (a.span || 70); i++) days[day(i)] = i % 11 === 6 || i % 11 === 7 ? { free: 0, open: false } : { free: 1, open: true }; return { ok: true, days, pickup_before: 1 }; }
    if (fn === 'cc_submit') { const p = ((D.catalog || {}).products || []).find(x => x.id === a.product) || {}; let u = Number(p.base_price || p.price || 0); for (const g of p.groups || []) { const sel = (a.selections || {})[g.id]; for (const o of g.options || []) if (sel === o.id || (Array.isArray(sel) && sel.includes(o.id))) u += Number(o.delta || 0); } const total = Math.round(u * (a.qty || 1) * 1000) / 1000; return { ok: true, ref: ref('CC'), total, deposit: Math.round(total * 0.5 * 1000) / 1000, needs_quote: !(total > 0), demo: true }; }
    if (fn === 'rn_request') { const p = ((D.catalog || {}).products || []).find(x => x.id === a.product) || {}; const days = a.days || p.period_days || 3, charge = Number(p.price || 0) + Math.max(0, days - (p.period_days || 3)) * Number(p.extra_day || 0); const s = new Date(a.event_date + 'T00:00:00Z'); const sd = new Date(s - 864e5).toISOString().slice(0, 10), ed = new Date(+new Date(sd + 'T00:00:00Z') + days * 864e5).toISOString().slice(0, 10); return { ok: true, ref: ref('RN'), charge, security: Number(p.deposit || 0), reservation_due: Math.round(charge * 0.3 * 100) / 100, start_date: sd, end_date: ed, status: 'requested', hold_expires: new Date(Date.now() + 48 * 36e5).toISOString(), demo: true }; }
    if (fn === 'ev_inquire') return { ok: true, ref: ref('EV'), demo: true };
    if (/_track$|ev_quote_/.test(fn)) return { ok: false, error: 'not_found' };
    return { ok: false, error: 'demo_unavailable' };
  }
  async function rpc(fn, args, staff) {
    if (ENV.demo) return demoRpc(fn, args || {}, staff);
    const t = staff ? await token() : null;
    if (staff && !t) return { ok: false, error: 'signed_out' };
    let r;
    try {
      r = await fetch(`${base}/rest/v1/rpc/${fn}`, { method: 'POST', headers: Object.assign({ apikey: anon, 'Content-Type': 'application/json' }, t ? { Authorization: 'Bearer ' + t } : {}),
        body: JSON.stringify({ p: Object.assign({ tenant: TENANT }, args || {}) }) });
    } catch (e) { return { ok: false, error: 'network' }; }
    if ((r.status === 401 || r.status === 403) && staff) return { ok: false, error: 'forbidden' };
    const j = await r.json().catch(() => null);
    if (!r.ok || j == null) return { ok: false, error: 'server', status: r.status };
    return j;
  }
  const uuid = () => (crypto.randomUUID ? crypto.randomUUID() : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => { const r = Math.random() * 16 | 0; return (c === 'x' ? r : (r & 3 | 8)).toString(16); }));

  // ---- safe DOM builder: text is always set with textContent, never innerHTML
  function h(tag, attrs, ...kids) {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (k.startsWith('aria-') && v != null) { e.setAttribute(k, String(v)); continue; }
      if (v == null || v === false) continue;
      if (k === 'class') e.className = v; else if (k === 'style' && typeof v === 'object') Object.assign(e.style, v);
      else if (k.startsWith('on') && typeof v === 'function') e.addEventListener(k.slice(2), v);
      else if (k === 'value') e.value = v; else if (k === 'checked' || k === 'disabled' || k === 'selected' || k === 'hidden') e[k] = !!v;
      else e.setAttribute(k, v === true ? '' : v);
    }
    for (const c of kids.flat(9)) { if (c == null || c === false) continue; e.append(c.nodeType ? c : document.createTextNode(String(c))); }
    return e;
  }
  const clear = n => { while (n.firstChild) n.removeChild(n.firstChild); return n; };
  const mount = (n, ...kids) => { clear(n); kids.flat(9).forEach(k => k != null && k !== false && n.append(k.nodeType ? k : document.createTextNode(String(k)))); };

  // ---- language + number formatting
  let lang = 'ar';
  try { lang = localStorage.getItem('omx-lang') || 'ar'; } catch (e) {}
  const L = { get: () => lang, set: v => { lang = v; try { localStorage.setItem('omx-lang', v); } catch (e) {} document.documentElement.lang = v; document.documentElement.dir = v === 'ar' ? 'rtl' : 'ltr'; } };
  L.set(lang);
  const digits = s => lang === 'ar' ? String(s).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]) : String(s);
  const money = (v, cur) => v == null ? '—' : digits((Math.round(v * 1000) / 1000).toFixed(3).replace(/0$/, '')) + ' ' + (cur === 'KWD' || !cur ? (lang === 'ar' ? 'د.ك' : 'KD') : cur);
  const pick = (o, k) => o[k + '_' + lang] || o[k + '_en'] || o[k + '_ar'] || '';
  const dfmt = (d, o) => { if (!d) return ''; const x = new Date(String(d).slice(0, 10) + 'T12:00:00'); return x.toLocaleDateString(lang === 'ar' ? 'ar-KW-u-nu-arab' : 'en-GB', o || { weekday: 'short', day: 'numeric', month: 'short' }); };
  const tfmt = d => d ? new Date(d).toLocaleString(lang === 'ar' ? 'ar-KW-u-nu-arab' : 'en-GB', { timeZone: 'Asia/Kuwait', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : '';
  const todayKW = () => new Date(Date.now() + 3 * 3600e3).toISOString().slice(0, 10);
  const addDays = (d, n) => { const x = new Date(d + 'T12:00:00Z'); x.setUTCDate(x.getUTCDate() + n); return x.toISOString().slice(0, 10); };

  // ---- reference images: shrink in the browser first
  function shrink(file, max = 900, q = 0.72) {
    return new Promise((res, rej) => {
      if (!/^image\//.test(file.type)) return rej(new Error('type'));
      const img = new Image(), url = URL.createObjectURL(file);
      img.onload = () => {
        const k = Math.min(1, max / Math.max(img.width, img.height)), c = document.createElement('canvas');
        c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url);
        let d = c.toDataURL('image/jpeg', q); if (d.length > 420000) d = c.toDataURL('image/jpeg', 0.5);
        d.length < 440000 ? res({ name: file.name.slice(0, 60), data: d }) : rej(new Error('big'));
      };
      img.onerror = () => rej(new Error('img')); img.src = url;
    });
  }

  // ---- exports (Excel opens both)
  const safeCell = v => { v = v == null ? '' : String(v); return /^[=+\-@\t\r]/.test(v) ? "'" + v : v; };   // blocks spreadsheet formula injection
  function saveBlob(name, mime, text, bom) {
    const b = new Blob([bom ? '﻿' + text : text], { type: mime + ';charset=utf-8' }), a = document.createElement('a');
    a.href = URL.createObjectURL(b); a.download = name; document.body.append(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }
  const csv = rows => { if (!rows.length) return ''; const k = Object.keys(rows[0]); return [k.join(','), ...rows.map(r => k.map(c => '"' + safeCell(r[c]).replace(/"/g, '""') + '"').join(','))].join('\r\n'); };
  const xml = s => String(s).replace(/[<>&"]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c]));
  function xls(name, rows) {
    const k = rows.length ? Object.keys(rows[0]) : [];
    const cell = v => typeof v === 'number' ? `<Cell><Data ss:Type="Number">${v}</Data></Cell>` : `<Cell><Data ss:Type="String">${xml(safeCell(v))}</Data></Cell>`;
    return `<?xml version="1.0" encoding="UTF-8"?><Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet"><Worksheet ss:Name="${xml(name.slice(0, 30))}"><Table>` +
      `<Row>${k.map(c => `<Cell><Data ss:Type="String">${xml(c)}</Data></Cell>`).join('')}</Row>${rows.map(r => `<Row>${k.map(c => cell(r[c])).join('')}</Row>`).join('')}</Table></Worksheet></Workbook>`;
  }
  const exportRows = (name, rows, fmt) => fmt === 'xls' ? saveBlob(name + '.xls', 'application/vnd.ms-excel', xls(name, rows)) : saveBlob(name + '.csv', 'text/csv', csv(rows), true);
  const wa = (num, text) => `https://wa.me/${String(num || '').replace(/\D/g, '')}?text=${encodeURIComponent(text || '')}`;

  return { rpc, uuid, h, clear, mount, L, money, pick, digits, dfmt, tfmt, todayKW, addDays, shrink, exportRows, csv, xls, wa, safeCell, TENANT,
    auth: { signIn: (email, password) => authCall({ email, password }, 'password'), signOut: () => save(null), session: () => session }, local };
})();
