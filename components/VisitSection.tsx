import SectionHead from './SectionHead';
import HoursTable from './HoursTable';
import ReservationTicket from './ReservationTicket';
import Reveal from './Reveal';
import { mainBranch } from '@/data/branches';

export default function VisitSection() {
  return (
    <section id="visit" className="py-20 border-b-[1.5px] border-ink relative">
      <SectionHead number="04 — Mampir">
        Datang lapar. Pulang{' '}
        <em className="italic text-broth font-light">kenyang &amp; ngantuk.</em>
      </SectionHead>

      <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_.9fr] gap-10 lg:gap-[60px] items-start">
        <Reveal>
          <h3 className="font-display font-[340] text-[46px] leading-none m-0 mb-3.5 tracking-[-.02em]">
            Cabang <em className="italic text-broth">{mainBranch.title}</em>
            <br />— {mainBranch.street}
          </h3>
          <p className="text-[18px] leading-[1.5] max-w-[36ch]">
            {mainBranch.area} ·{' '}
            <a
              href={mainBranch.mapUrl}
              className="text-broth no-underline border-b border-current"
            >
              lihat di peta ↗
            </a>
            <br />
            Telepon ·{' '}
            <a
              href={`tel:${mainBranch.phone.replace(/[^\d+]/g, '')}`}
              className="text-broth no-underline border-b border-current"
            >
              {mainBranch.phone}
            </a>
            <br />
            WhatsApp pesan antar ·{' '}
            <a
              href={`https://wa.me/${mainBranch.whatsapp.replace(/[^\d]/g, '')}`}
              className="text-broth no-underline border-b border-current"
            >
              {mainBranch.whatsapp}
            </a>
          </p>

          <ReservationTicket />

          <p className="mt-6 text-[14px] text-ink-soft max-w-[42ch]">
            Kami juga ada di <b>Bandung</b> (Jl. Riau, dekat lapangan Gasibu) dan{' '}
            <b>Yogyakarta</b> (Jl. Kaliurang KM 5.6). Cabang dijaga sama anak
            &amp; mantu — resepnya sama, kuahnya sama, kecapnya sama.
          </p>
        </Reveal>

        <Reveal>
          <HoursTable />
        </Reveal>
      </div>
    </section>
  );
}
