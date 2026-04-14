export type Dish = {
  id: string;
  number: string;          // e.g. "№ 01 — Sejak Hari Pertama" or "№ 02"
  name: string;            // plain start
  nameItalic?: string;     // italic broth-red portion
  nameAfter?: string;      // plain after italic
  tagline: string;         // Caveat quote e.g. "Yang bikin Mama nangis."
  description: string;
  price: string;           // "Rp 38.000"
  heat?: string;           // "★★★★★ — sinyal: keluarga"
  heatTurmeric?: boolean;  // color heat with turmeric instead of chili
  tag?: string;            // "Paling Dicari"
  hero?: boolean;          // larger hero card variant
  batik?: boolean;         // show batik divider (hero card)
};

export const menu: Dish[] = [
  {
    id: 'mie-ayam-spesial',
    number: '№ 01 — Sejak Hari Pertama',
    name: 'Mie Ayam',
    nameItalic: 'Spesial',
    nameAfter: 'Gajahmada',
    tagline: '"Yang bikin Mama nangis."',
    description:
      'Mie kuning tipis hasil gilingan tangan, ayam cincang manis-gurih dengan jamur kuping, taburan bawang putih goreng & daun bawang. Disajikan dengan kuah kaldu jernih (terpisah, gaya Bandung) dan dua pangsit goreng renyah di sisi mangkok.',
    price: 'Rp 38.000',
    heat: '★★★★★ — sinyal: keluarga',
    heatTurmeric: true,
    tag: 'Paling Dicari',
    hero: true,
    batik: true,
  },
  {
    id: 'mie-ayam-pangsit-komplit',
    number: '№ 02',
    name: 'Mie Ayam',
    nameItalic: 'Pangsit',
    nameAfter: 'Komplit',
    tagline: '"Komplit beneran."',
    description:
      'Mie ayam spesial + 4 pangsit rebus + 4 pangsit goreng + 3 bakso sapi. Untuk yang lapar, atau yang mau berbagi (tapi biasanya tidak).',
    price: 'Rp 55.000',
    heat: '★★★ pedas — opsional',
  },
  {
    id: 'pangsit-goreng',
    number: '№ 03',
    name: 'Pangsit Goreng',
    nameItalic: 'Renyah',
    tagline: '"Per 6 biji. Jangan diam-diam."',
    description:
      'Kulit pangsit tipis dilipat tangan, diisi ayam cincang & udang, digoreng dadakan. Disajikan dengan saus asam manis racikan rumah.',
    price: 'Rp 22.000',
    heat: '— takeaway favourite',
  },
  {
    id: 'mie-ayam-bakso',
    number: '№ 04',
    name: 'Mie Ayam',
    nameItalic: 'Bakso',
    tagline: '"Klasik. Tidak perlu drama."',
    description:
      'Mie ayam dengan tambahan 4 bakso sapi urat, dibuat sendiri tiap pagi oleh Om Hendra, adik bungsu Eddy.',
    price: 'Rp 42.000',
    heat: '★★ — sambal di meja',
  },
  {
    id: 'pangsit-rebus',
    number: '№ 05',
    name: 'Pangsit',
    nameItalic: 'Rebus',
    nameAfter: 'Kuah',
    tagline: '"Untuk pagi yang dingin."',
    description:
      '6 pangsit rebus dalam kuah kaldu jernih, taburan seledri & bawang goreng. Hangat, ringan, gurih — favorit Tante Mei.',
    price: 'Rp 28.000',
    heat: '— gluten-aware available',
  },
  {
    id: 'bakso-urat',
    number: '№ 06',
    name: 'Bakso',
    nameItalic: 'Urat',
    nameAfter: 'Spesial',
    tagline: '"Resep Om Hendra."',
    description:
      'Bakso sapi urat besar (2 biji) + bakso halus (4 biji), kuah kaldu, mie kuning, tauge, seledri, bawang goreng. Pakai sambal sendiri.',
    price: 'Rp 36.000',
    heat: '★★★ pedas — bisa request',
  },
  {
    id: 'es-jeruk-kunci',
    number: '№ 07',
    name: 'Es Jeruk',
    nameItalic: 'Kunci',
    nameAfter: 'Linda',
    tagline: '"Mama bilang: ini wajib."',
    description:
      'Jeruk peras segar dengan sirup gula aren racikan rumah, sedikit garam. Penyeimbang rasa setelah makan mie ayam panas.',
    price: 'Rp 14.000',
    heat: '— manis-asam-segar',
  },
];
