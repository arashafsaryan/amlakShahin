import SectionHead from '@/components/ui/SectionHead';
import PropertyGrid from '@/components/ui/PropertyGrid';
import Reveal from '@/components/ui/Reveal';
import Bubbles from '@/components/ui/Bubbles';
import Wave from '@/components/ui/Wave';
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
    <section className={`${styles.featured}`} aria-labelledby="featured-title">
      <Wave position="top" fill="#f4f7fd" accent="rgba(60,131,233,.08)" />
      <Bubbles tone="light" count={4} />

      <div className={`container ${styles.inner}`}>
        <Reveal>
          <SectionHead
            eyebrow="منتخب شاهین"
            title="املاک ویژه و جدید"
            subtitle="منتخبی از بهترین آپارتمان‌ها، ویلاها و زمین‌های فعال؛ هر کدام با کارشناسی دقیق و اطلاعات کامل."
            moreHref="/properties"
            moreLabel="مشاهده همه املاک"
            titleId="featured-title"
          />
        </Reveal>
        <PropertyGrid properties={featured} reveal />
      </div>

      <Wave position="bottom" fill="#f4f7fd" accent="rgba(60,131,233,.08)" />
    </section>
  );
}
