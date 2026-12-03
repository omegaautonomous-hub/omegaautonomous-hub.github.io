// ─────────────────────────────────────────────────────────────
// By Ameela · everything about the salon lives in this one file.
// The page, the reception calendar and the database seed all read it.
// SAMPLE DATA until the salon sends its real services, prices,
// specialists and hours. Fields marked TODO wait for their reply.
// ─────────────────────────────────────────────────────────────
window.SALON = {
  sample: true,                         // shows the "test data" ribbon; set false at launch
  calendar: 'ameela-test',              // 'ameela-live' at launch (separate calendar)
  refPrefix: 'AM',
  tz: 'Asia/Kuwait',
  slotStep: 30, minNotice: 30, maxDays: 21,

  name: { ar: 'باي أميلة', en: 'By Ameela' },        // TODO confirm Arabic spelling
  tagline: { ar: 'صالون تجميل نسائي', en: 'Ladies beauty salon' },
  area: { ar: 'بنيد القار، الكويت', en: 'Bneid Al-Gar, Kuwait' },
  address: { ar: 'بنيد القار، قطعة 1، شارع 80، بناية أمان، الدور الأول، رقم 2',
             en: 'Bneid Al-Gar, Block 1, Street 80, Aman Building, 1st floor, No. 2' },
  map: 'https://www.google.com/maps/search/?api=1&query=By%20Ameela%20beauty%20salon&query_place_id=ChIJje2aU3d3zz8RnY1xNtjcJpY',
  rating: { value: 4.8, count: 212 },
  instagram: '',                                       // TODO
  whatsapp: '',                                        // TODO reception number, e.g. '9656xxxxxxx'. Empty = WhatsApp asks whom to send to
  logo: '',                                            // TODO path or data: URI
  colors: { ground: '#F8F4EF', paper: '#FFFFFF', ink: '#2F2723', soft: '#7E7067',
            line: '#E9E0D7', accent: '#8B6F5E', deep: '#3B2F29', gold: '#B89B72' },

  // 0 = Sunday … 6 = Saturday. From Google Maps: Mon–Sat 10am–8pm, Sunday closed.
  hours: { 1: ['10:00', '20:00'], 2: ['10:00', '20:00'], 3: ['10:00', '20:00'],
           4: ['10:00', '20:00'], 5: ['10:00', '20:00'], 6: ['10:00', '20:00'] },

  categories: [
    { id: 'hair',   ar: 'الشعر',   en: 'Hair' },
    { id: 'nails',  ar: 'الأظافر', en: 'Nails' },
    { id: 'skin',   ar: 'البشرة',  en: 'Skin' },
    { id: 'makeup', ar: 'المكياج', en: 'Make-up' }
  ],

  services: [
    { id: 'cut',    cat: 'hair',   min: 60, price: 12, ar: 'قص وسشوار',     en: 'Cut and blow-dry',  by: ['sara', 'haya'] },
    { id: 'roots',  cat: 'hair',   min: 90, price: 18, ar: 'صبغة جذور',     en: 'Root colour',       by: ['sara', 'haya'] },
    { id: 'blow',   cat: 'hair',   min: 45, price: 7,  ar: 'سشوار',         en: 'Blow-dry',          by: ['sara', 'haya', 'noor'] },
    { id: 'gel',    cat: 'nails',  min: 60, price: 10, ar: 'مناكير جل',     en: 'Gel manicure',      by: ['noor', 'maha'] },
    { id: 'pedi',   cat: 'nails',  min: 50, price: 9,  ar: 'باديكير',       en: 'Pedicure',          by: ['noor', 'maha'] },
    { id: 'facial', cat: 'skin',   min: 60, price: 18, ar: 'تنظيف بشرة',    en: 'Facial',            by: ['maha'] },
    { id: 'event',  cat: 'makeup', min: 90, price: 45, ar: 'مكياج مناسبات', en: 'Occasion make-up',  by: ['maha'] }
  ],

  specialists: [
    { id: 'sara', ar: 'سارة', en: 'Sara', shifts: { 1: ['10:00', '20:00'], 2: ['10:00', '20:00'], 3: ['10:00', '20:00'], 4: ['10:00', '20:00'], 5: ['10:00', '20:00'], 6: ['10:00', '20:00'] } },
    { id: 'haya', ar: 'هيا',  en: 'Haya', shifts: { 1: ['12:00', '20:00'], 2: ['12:00', '20:00'], 3: ['12:00', '20:00'], 4: ['12:00', '20:00'], 5: ['12:00', '20:00'], 6: ['12:00', '20:00'] } },
    { id: 'noor', ar: 'نور',  en: 'Noor', shifts: { 1: ['10:00', '20:00'], 2: ['10:00', '20:00'], 3: ['10:00', '20:00'], 4: ['10:00', '20:00'], 5: ['10:00', '20:00'], 6: ['10:00', '20:00'] } },
    { id: 'maha', ar: 'مها',  en: 'Maha', shifts: { 1: ['12:00', '20:00'], 2: ['12:00', '20:00'], 3: ['12:00', '20:00'], 4: ['12:00', '20:00'], 5: ['12:00', '20:00'], 6: ['12:00', '20:00'] } }
  ],

  // Daily breaks. specialist null = everyone.
  breaks: [
    { specialist: 'noor', days: [1, 2, 3, 4, 5, 6], from: '15:00', to: '16:00' }
  ],

  // Online backend (Supabase). Filled in at deploy time.
  backend: { url: 'https://gluksloyqpfysiqpvpjo.supabase.co', anonKey: 'sb_publishable_FHHcsCi29QQWX_y8z4zuGw_CLYJFpHY' }
};
