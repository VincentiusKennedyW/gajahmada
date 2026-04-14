import SectionHead from './SectionHead';
import DishCard from './DishCard';
import { menu } from '@/data/menu';

export default function MenuGrid() {
  return (
    <section id="menu" className="py-20 border-b-[1.5px] border-ink relative">
      <SectionHead number="02 — Menu Andalan">
        Tujuh mangkok yang bikin kami{' '}
        <em className="italic text-broth font-light">masih buka</em>.
      </SectionHead>

      <div className="grid grid-cols-12 gap-7">
        {menu.map((dish) => (
          <DishCard key={dish.id} dish={dish} />
        ))}
      </div>
    </section>
  );
}
