import SectionHead from '@/components/ui/SectionHead';
import PropertyGrid from '@/components/ui/PropertyGrid';
import Reveal from '@/components/ui/Reveal';
import { PROPERTIES } from '@/lib/data';
import styles from './FeaturedProperties.module.css';

export default function FeaturedProperties() {
  const featured = [...PROPERTIES]
    .sort(
      (a, b) =>
        Number(b.featured) - Number(a.featured) ||
        Number(b.isNew) - Number(a.isNew) ||
        a.id - b.id
    )
    .slice(0, 6);

  return (
    <section className={`section ${styles.featured}`} aria-labelledby="featured-title">
      <div className="container">
        <Reveal>
          <SectionHead
            title="املاک ویژه و جدید"
            subtitle="منتخبی از بهترین آپارتمان‌ها، ویلاها و زمین‌های فعال در املاک شاهین."
            moreHref="/properties"
            moreLabel="مشاهده همه املاک"
            titleId="featured-title"
          />
        </Reveal>
        <PropertyGrid properties={featured} reveal />
      </div>
    </section>
  );
}
