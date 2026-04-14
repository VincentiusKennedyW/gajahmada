import BowlIllustration from './BowlIllustration';
import Reveal from './Reveal';

export default function Hero() {
  return (
    <section
      className="relative pt-12 pb-6 border-b-[1.5px] border-dashed border-ink"
    >
      {/* Kicker */}
      <div className="font-mono text-[12px] tracking-[.22em] uppercase text-broth flex gap-3.5 items-center flex-wrap">
        <span>★ Warung Keluarga sejak 1987</span>
        <span className="text-ink-soft">Jakarta · Bandung · Yogyakarta</span>
      </div>

      {/* Headline */}
      <h1
        className="
          font-display-soft font-normal
          text-[clamp(72px,14vw,220px)]
          leading-[.86] tracking-[-.04em]
          mt-[18px] mb-0 text-ink
        "
      >
        Mie Ayam<br />
        <span className="font-display-italic-soft text-broth">Pangsit.</span>
        <span
          className="
            block font-display italic font-light text-ink-soft
            text-[.18em] tracking-[.05em] mt-[.2em]
          "
        >
          — bukan resep rahasia. cuma resep keluarga.
        </span>
      </h1>

      {/* Row: lede + meta block */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-7 lg:gap-12 mt-12 items-end">
        <Reveal immediate delay={180}>
          <p
            className="
              font-body text-[clamp(20px,2.2vw,26px)] leading-[1.4]
              max-w-[38ch] font-[380]
            "
          >
            Tiga puluh sembilan tahun, satu kuali kaldu, dan satu keluarga yang masih ribut soal{' '}
            <em className="italic text-broth">berapa sendok kecap</em> yang pas. Semangkok mie ayam
            Gajahmada adalah hari yang baik — diramu pelan, disajikan panas, dan dimakan sambil
            ngobrol sama yang punya warung.
          </p>
        </Reveal>

        <Reveal
          immediate
          delay={360}
          className="font-mono text-[12px] tracking-[.06em] uppercase border-l-[1.5px] border-ink pl-[18px]"
        >
          <dl className="m-0 grid grid-cols-[auto_1fr] gap-x-[18px] gap-y-1.5">
            <dt className="text-ink-soft">Sejak</dt>
            <dd className="m-0 text-ink">17 · 04 · 1987</dd>

            <dt className="text-ink-soft">Pendiri</dt>
            <dd className="m-0 text-ink">Eddy &amp; Linda Tanjaya</dd>

            <dt className="text-ink-soft">Kaldu</dt>
            <dd className="m-0 text-ink">Direbus 9 jam, tiap pagi</dd>

            <dt className="text-ink-soft">Mie</dt>
            <dd className="m-0 text-ink">Dibuat sendiri, tiap subuh</dd>

            <dt className="text-ink-soft">Cabang</dt>
            <dd className="m-0 text-ink">3 (semua dijaga anak / mantu)</dd>
          </dl>
        </Reveal>
      </div>

      {/* Floating handwritten note (desktop only) */}
      <div
        className="
          hidden lg:block absolute top-[30px] right-[30px]
          font-hand text-broth-deep
          text-[34px] leading-[1.05] max-w-[280px]
          rotate-6
        "
      >
        coba pesan <u>extra pangsit goreng</u> —
        <span
          className="block text-[28px]"
          style={{ transform: 'rotate(-30deg) translate(40px, 4px)' }}
        >
          ↘
        </span>
        itu yang bikin mama nangis pertama kali
      </div>

      {/* Bowl illustration */}
      <BowlIllustration />
    </section>
  );
}
