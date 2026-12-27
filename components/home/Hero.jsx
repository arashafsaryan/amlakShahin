import Image from 'next/image';
import Link from 'next/link';
import { PhoneCall, Search, Sparkles } from 'lucide-react';
import SearchBar from './SearchBar';
import { HERO_IMAGE } from '@/lib/data';
import { photo } from '@/lib/presentation';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={`container ${styles.heroWrap}`} aria-labelledby="hero-title">
      <div className={styles.hero}>
        <Image
          src={photo(HERO_IMAGE)}
          alt="ویلای مدرن با استخر اختصاصی"
          fill
          priority
          sizes="(max-width: 1180px) 100vw, 1180px"
          className={styles.heroBg}
        />
        <div className={styles.heroContent}>
          <span className={styles.heroEyebrow}>
            <Sparkles size={15} aria-hidden="true" />
            مشاور املاک هوشمند در سراسر ایران
          </span>
          <h1 id="hero-title">
            خانه‌ی مناسب خود را با <em>املاک شاهین</em> پیدا کنید
          </h1>
          <p className={styles.heroSub}>
            خرید، فروش و اجاره‌ی آپارتمان، ویلا، خانه‌ی مستقل، زمین و واحد تجاری؛ با
            جستجوی هوشمند، اطلاعات شفاف و مشاوره‌ی تخصصی در کنار شما هستیم.
          </p>
          <div className={styles.heroActions}>
            <Link href="/properties" className="btn btn-orange">
              <Search size={18} aria-hidden="true" />
              جستجوی املاک
            </Link>
            <Link href="/contact" className="btn btn-glass">
              <PhoneCall size={18} aria-hidden="true" />
              مشاوره‌ی تخصصی
            </Link>
          </div>
        </div>
      </div>

      <div className={styles.searchFloat}>
        <SearchBar />
      </div>
    </section>
  );
}
