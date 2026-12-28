import Hero from '@/components/home/Hero';
import Categories from '@/components/home/Categories';
import FeaturedProperties from '@/components/home/FeaturedProperties';
import Areas from '@/components/home/Areas';
import WhyShahin from '@/components/home/WhyShahin';
import ServicesPreview from '@/components/home/ServicesPreview';
import PersonalBrand from '@/components/home/PersonalBrand';
import StatsBand from '@/components/home/StatsBand';
import Offers from '@/components/home/Offers';
import Testimonials from '@/components/home/Testimonials';
import Faq from '@/components/home/Faq';
import CtaBand from '@/components/home/CtaBand';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Categories />
      <FeaturedProperties />
      <Areas />
      <WhyShahin />
      <ServicesPreview />
      <PersonalBrand />
      <StatsBand />
      <Offers />
      <Testimonials />
      <Faq />
      <CtaBand />
    </>
  );
}
