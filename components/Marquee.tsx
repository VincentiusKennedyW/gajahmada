const items = [
  'Mie Ayam Spesial',
  'Pangsit Goreng',
  'Bakso Sapi',
  'Pangsit Rebus',
  'Es Jeruk Kunci',
  'Kerupuk Pangsit',
  'Sambal Cuk!',
];

function Row() {
  return (
    <span className="inline-flex items-center gap-10">
      {items.map((t) => (
        <span key={t} className="inline-flex items-center gap-10">
          {t} <span className="text-turmeric text-[24px]">✦</span>
        </span>
      ))}
    </span>
  );
}

export default function Marquee() {
  return (
    <div
      aria-hidden="true"
      className="border-t-[1.5px] border-b-[1.5px] border-ink bg-ink text-cream overflow-hidden py-[14px] font-display italic font-light text-[32px] tracking-[-.01em]"
    >
      <div className="flex gap-10 whitespace-nowrap animate-scroll">
        <Row />
        <Row />
      </div>
    </div>
  );
}
