import SectionHead from './SectionHead';
import Polaroid from './Polaroid';
import PullQuote from './PullQuote';
import { familyPolaroids } from '@/data/family';

export default function FamilySection() {
  return (
    <section id="family" className="py-20 border-b-[1.5px] border-ink relative">
      <SectionHead number="03 — Keluarga">
        Tiga generasi{' '}
        <em className="italic text-broth font-light">menjaga satu kuali</em>.
      </SectionHead>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-9 items-start">
        {familyPolaroids.map((p) => (
          <Polaroid key={p.id} data={p} />
        ))}
      </div>

      <PullQuote />
    </section>
  );
}
