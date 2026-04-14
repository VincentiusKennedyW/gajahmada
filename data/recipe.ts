export type RecipeLine = {
  label: string;
  value: string;
};

export const recipeHead = 'resep, masih dari buku tulis Papa';

export const recipe: RecipeLine[] = [
  { label: 'Kaldu ayam kampung, direbus',            value: '9 jam' },
  { label: 'Bawang putih goreng (per panci)',        value: '2 ons' },
  { label: 'Kecap manis cap Bango',                  value: '4 sendok' },
  { label: 'Daun bawang segar (pagi itu juga)',      value: '50 gram' },
  { label: 'Pangsit dilipat tangan, isi ayam cincang', value: '± 200/hari' },
  { label: 'Rahasia Mama (jangan ditanya)',          value: '1 sendok' },
  { label: 'Cinta — kata Papa, ini wajib',           value: 'secukupnya' },
];
