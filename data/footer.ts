export type FootLink = { label: string; href: string };
export type FootColumn = { title: string; links: FootLink[] };

export const footerColumns: FootColumn[] = [
  {
    title: 'Cabang',
    links: [
      { label: 'Jakarta — Ketapang',   href: '#' },
      { label: 'Bandung — Riau',       href: '#' },
      { label: 'Yogyakarta — Kaliurang', href: '#' },
    ],
  },
  {
    title: 'Pesan Antar',
    links: [
      { label: 'GoFood',             href: '#' },
      { label: 'GrabFood',           href: '#' },
      { label: 'ShopeeFood',         href: '#' },
      { label: 'WhatsApp langsung',  href: '#' },
    ],
  },
  {
    title: 'Cerita lain',
    links: [
      { label: 'Instagram @gajahmada.mieayam', href: '#' },
      { label: 'Resep keluarga (newsletter)',  href: '#' },
      { label: 'Karir & magang dapur',         href: '#' },
    ],
  },
];

export const footerBrand = {
  title: 'Gajahmada',
  tagline:
    'Mie ayam pangsit, dimasak pelan oleh keluarga yang sama sejak 1987.',
};

export const footerSignoff = {
  copyright: '© 1987 — 2026 · Keluarga Tanjaya',
  stamp: 'Disajikan dengan cinta · No. 47',
  madeIn: 'Dibuat di Jakarta · pakai kuah panas',
};
