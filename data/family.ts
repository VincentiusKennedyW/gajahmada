export type FamilyPolaroid = {
  id: string;
  caption: string;
  location: string;
  /** rotate (in deg) applied to the polaroid */
  rotate: number;
  /** optional translateY (in px) for stagger */
  translateY?: number;
  /** which illustration to render */
  scene: 'gerobak' | 'bowl-hands' | 'pangsit-folding';
};

export const familyPolaroids: FamilyPolaroid[] = [
  {
    id: 'eddy',
    caption: 'Eddy, gerobak pertama',
    location: 'JL. KETAPANG · 1987',
    rotate: -2.4,
    scene: 'gerobak',
  },
  {
    id: 'linda',
    caption: 'Linda, kuah pagi pertama',
    location: 'DAPUR BELAKANG · 1991',
    rotate: 1.6,
    translateY: 20,
    scene: 'bowl-hands',
  },
  {
    id: 'mei',
    caption: 'Mei, melipat ke-200 hari ini',
    location: 'SETIAP MINGGU · 2026',
    rotate: -1,
    translateY: -6,
    scene: 'pangsit-folding',
  },
];
