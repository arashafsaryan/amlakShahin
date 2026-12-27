import Hero from '@/components/home/Hero';
import Categories from '@/components/home/Categories';
import FeaturedProperties from '@/components/home/FeaturedProperties';
import ServicesPreview from '@/components/home/ServicesPreview';
import Agents from '@/components/home/Agents';
import StatsBand from '@/components/home/StatsBand';
import Offers from '@/components/home/Offers';
import Testimonials from '@/components/home/Testimonials';
import CtaBand from '@/components/home/CtaBand';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Categories />
      <FeaturedProperties />
      <ServicesPreview />
      <Agents />
      <StatsBand />
      <Offers />
      <Testimonials />
      <CtaBand />
    </>
  );
}
