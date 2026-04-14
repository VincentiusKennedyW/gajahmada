import TopBar from '@/components/TopBar';
import Hero from '@/components/Hero';
import Marquee from '@/components/Marquee';
import Story from '@/components/Story';
import MenuGrid from '@/components/MenuGrid';
import FamilySection from '@/components/FamilySection';
import VisitSection from '@/components/VisitSection';
import Footer from '@/components/Footer';

export default function HomePage() {
  return (
    <>
      <div className="max-w-[1280px] mx-auto px-[18px] py-5 md:px-10 md:py-7">
        <TopBar />
        <Hero />
      </div>

      <Marquee />

      <div className="max-w-[1280px] mx-auto px-[18px] py-5 md:px-10 md:py-7">
        <Story />
        <MenuGrid />
        <FamilySection />
        <VisitSection />
        <Footer />
      </div>
    </>
  );
}
