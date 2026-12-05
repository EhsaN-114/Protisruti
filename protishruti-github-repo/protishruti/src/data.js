// Mock data for the static mockup. Names are real brands; prices are
// illustrative only (not verified MRP) and every shop is fictional.

export const MEDICINES = [
  { id: 'seclo20', brand: 'Seclo 20', generic: 'Omeprazole 20 mg', unit: 'পাতা', price: 60 },
  { id: 'fexo120', brand: 'Fexo 120', generic: 'Fexofenadine 120 mg', unit: 'পাতা', price: 90 },
  { id: 'monas10', brand: 'Monas 10', generic: 'Montelukast 10 mg', unit: 'পাতা', price: 150 },
  { id: 'montene10', brand: 'Montene 10', generic: 'Montelukast 10 mg', unit: 'পাতা', price: 150 },
  { id: 'monocast10', brand: 'Monocast 10', generic: 'Montelukast 10 mg', unit: 'পাতা', price: 140 },
  { id: 'napaext', brand: 'Napa Extend', generic: 'Paracetamol 665 mg', unit: 'পাতা', price: 20 },
  { id: 'napa500', brand: 'Napa 500', generic: 'Paracetamol 500 mg', unit: 'পাতা', price: 12 },
  { id: 'sergel20', brand: 'Sergel 20', generic: 'Esomeprazole 20 mg', unit: 'পাতা', price: 70 },
  { id: 'novorapid', brand: 'Novorapid FlexPen', generic: 'Insulin aspart', unit: 'পিস', price: 750 },
  { id: 'ryzodeg30', brand: 'Ryzodeg 30', generic: 'Insulin degludec + aspart', unit: 'পিস', price: 1400 },
  { id: 'rivotril05', brand: 'Rivotril 0.5', generic: 'Clonazepam 0.5 mg', unit: 'পাতা', price: 60 },
  { id: 'ors', brand: 'ORS', generic: 'Oral rehydration salt', unit: 'প্যাকেট', price: 6 },
  { id: 'ace', brand: 'Ace Plus', generic: 'Paracetamol + Caffeine', unit: 'পাতা', price: 25 },
  { id: 'amlo5', brand: 'Amlopin 5', generic: 'Amlodipine 5 mg', unit: 'পাতা', price: 40 },
  { id: 'losectil20', brand: 'Losectil 20', generic: 'Omeprazole 20 mg', unit: 'পাতা', price: 55 },
  { id: 'comet500', brand: 'Comet 500', generic: 'Metformin 500 mg', unit: 'পাতা', price: 40 },
  { id: 'bizoran', brand: 'Bizoran 5/20', generic: 'Amlodipine + Olmesartan', unit: 'পাতা', price: 120 },
  { id: 'alatrol', brand: 'Alatrol 10', generic: 'Cetirizine 10 mg', unit: 'পাতা', price: 30 },
];

export const findMedicine = (id) => MEDICINES.find((m) => m.id === id);

// Very small fuzzy search: matches brand or generic, ignores case and spaces.
export function searchMedicines(query, limit = 5) {
  const q = query.toLowerCase().replace(/\s+/g, '');
  if (q.length < 2) return [];
  return MEDICINES.filter((m) =>
    (m.brand + m.generic).toLowerCase().replace(/\s+/g, '').includes(q),
  ).slice(0, limit);
}

// What "Gemini read" from the sample prescription. One line is uncertain on purpose.
export const SAMPLE_READING = [
  { key: 'a', medId: 'seclo20', slots: [1, 0, 1], food: 'আগে', days: 7 },
  { key: 'b', medId: 'fexo120', slots: [0, 0, 1], food: 'পরে', days: 14 },
  { key: 'c', medId: null, raw: 'Mon?s 10', options: ['monas10', 'montene10', 'monocast10'], slots: [0, 0, 1], food: 'পরে', days: 30 },
  { key: 'd', medId: 'napaext', slots: [0, 1, 0], food: 'পরে', days: 3, note: 'জ্বর থাকলে' },
];

export const SLOT_NAMES = ['সকাল', 'দুপুর', 'রাত'];
export const SLOT_TIMES = ['সকাল ৮:০০', 'দুপুর ২:০০', 'রাত ৯:০০'];

// Fictional shops around Panchlaish, Chattogram.
export const SHOPS = [
  { id: 'rahman', name: 'রহমান ফার্মেসি', dist: '৩৫০ মি', walk: '৫ মিনিট', reliability: 96, has: 'all', member: true, x: 38, y: 33 },
  { id: 'shifa', name: 'নিউ শিফা মেডিকেল হল', dist: '৭০০ মি', walk: '৯ মিনিট', reliability: 89, has: 'missing:monas10', member: true, x: 68, y: 64 },
  { id: 'lucky', name: 'লাকি ড্রাগ হাউস', dist: '৮৫০ মি', walk: '১১ মিনিট', reliability: 74, has: 'none', member: true, x: 22, y: 70 },
  { id: 'maa', name: 'মা ফার্মেসি', dist: '৯০০ মি', walk: '১২ মিনিট', reliability: null, has: 'unknown', member: false, x: 80, y: 22 },
];

export const SHOP_REQUESTS = [
  { id: 'r1', medId: 'novorapid', qty: '১টা', dist: '৩৫০ মি' },
  { id: 'r2', medId: 'monas10', qty: '১ পাতা', dist: '৬০০ মি' },
  { id: 'r3', medId: 'ryzodeg30', qty: '১টা', dist: '১.২ কিমি' },
];

export const TOP_SELLERS = ['napaext', 'seclo20', 'fexo120', 'monas10', 'sergel20', 'ors'];

export const LOST_DEMAND = [
  { medId: 'novorapid', times: 7 },
  { medId: 'ryzodeg30', times: 4 },
  { medId: 'rivotril05', times: 3 },
];

export const WEEK = [
  { day: 'শনি', value: 9400 },
  { day: 'রবি', value: 11600 },
  { day: 'সোম', value: 8100 },
  { day: 'মঙ্গল', value: 12900 },
  { day: 'বুধ', value: 10600 },
  { day: 'বৃহঃ', value: 14100 },
];

export const DEMO_LICENCE = 'DEMO-0001';
