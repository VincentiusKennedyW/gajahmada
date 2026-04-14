export type Branch = {
  id: string;
  city: string;
  street: string;
  label: string; // short label (e.g. "Jakarta — Ketapang")
};

export const branches: Branch[] = [
  { id: 'jakarta',    city: 'Jakarta',    street: 'Ketapang',    label: 'Jakarta — Ketapang' },
  { id: 'bandung',    city: 'Bandung',    street: 'Riau',        label: 'Bandung — Riau' },
  { id: 'yogyakarta', city: 'Yogyakarta', street: 'Kaliurang',   label: 'Yogyakarta — Kaliurang' },
];

export const mainBranch = {
  title: 'Pusat',
  street: 'Jl. Ketapang No. 14',
  area: 'Tanah Abang, Jakarta Pusat 10160',
  phone: '021 · 384 · 1987',
  whatsapp: '+62 812 8719 8700',
  mapUrl: '#',
};
