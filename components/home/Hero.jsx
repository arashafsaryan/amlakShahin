import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowLeft,
  BadgeCheck,
  MapPin,
  PhoneCall,
  Search,
  ShieldCheck,
  Sparkles,
  Star
} from 'lucide-react';
import SearchBar from './SearchBar';
import Bubbles from '@/components/ui/Bubbles';
import Wave from '@/components/ui/Wave';
import { HERO_IMAGE, PROPERTIES } from '@/lib/data';
import { formatPrice, toFa } from '@/lib/format';
import { badgeClass, getPropertyBadges, photo } from '@/lib/presentation';
import styles from './Hero.module.css';

const TRUST = [
  { label: 'بازدید و کارشناسی رایگان', Icon: BadgeCheck },
  { label: 'قرارداد امن و شفاف', Icon: ShieldCheck },
  { label: 'پاسخگویی مستقیم شاهین', Icon: Sparkles }
];

export default function Hero() {
  const highlight = PROPERTIES[0];
  const badges = getPropertyBadges(highlight);

  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <Image
        src={photo(HERO_IMAGE)}
        alt="ویلای مدرن با استخر اختصاصی"
        fill
        priority
        sizes="100vw"
        className={styles.heroBg}
      />
      <div className={styles.veil} aria-hidden="true" />
      <div className={styles.aurora} aria-hidden="true" />
      <Bubbles tone="dark" count={5} className={styles.bubbles} />

      <div className={`container ${styles.inner}`}>
        <div className={styles.content}>
          <span className={styles.eyebrow}>
            <span className={styles.pulseDot} aria-hidden="true" />
            مشاور املاک هوشمند در سراسر ایران
          </span>
          <h1 id="hero-title">
            ملک رویایی‌ات را با <em>شاهین</em> پیدا کن
          </h1>
          <p className={styles.heroSub}>
            خرید، فروش و اجاره‌ی آپارتمان، ویلا، خانه‌ی مستقل، زمین و واحد تجاری؛ با جستجوی
            هوشمند، اطلاعات شفاف و مشاوره‌ی مستقیم خودم، بدون واسطه.
          </p>

          <div className={styles.heroActions}>
            <Link href="/properties" className="btn btn-orange">
              <Search size={18} aria-hidden="true" />
              مشاهده‌ی املاک
            </Link>
            <Link href="/contact" className="btn btn-glass">
              <PhoneCall size={18} aria-hidden="true" />
              مشاوره‌ی رایگان
            </Link>
          </div>

          <ul className={styles.trust}>
            {TRUST.map(({ label, Icon }) => (
              <li key={label}>
                <Icon size={15} aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>
        </div>

        <aside className={styles.side} aria-label="ملک پیشنهادی شاهین">
          <article className={styles.floatCard}>
            <Link href={`/properties/${highlight.slug}`} className={styles.floatMedia}>
              <Image
                src={photo(highlight.images[0])}
                alt={highlight.title}
                fill
                priority
                sizes="320px"
                className={styles.floatImg}
              />
              <span className={styles.floatBadges}>
                {badges.map((badge) => (
                  <span key={badge.label} className={badgeClass(badge.tone)}>
                    {badge.label}
                  </span>
                ))}
              </span>
            </Link>
            <div className={styles.floatBody}>
              <span className={styles.floatLabel}>پیشنهاد ویژه‌ی این هفته</span>
              <h2>{highlight.title}</h2>
              <p className={styles.floatLoc}>
                <MapPin size={13} aria-hidden="true" />
                {highlight.hood}، {highlight.city}
              </p>
              <div className={styles.floatFoot}>
                <div>
                  <strong>{formatPrice(highlight.price)}</strong>
                  <small>{toFa(highlight.area)} متر • {toFa(highlight.rooms)} خواب</small>
                </div>
                <Link
                  href={`/properties/${highlight.slug}`}
                  className={styles.floatGo}
                  aria-label={`مشاهده‌ی ${highlight.title}`}
                >
                  <ArrowLeft size={17} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </article>

          <div className={styles.rateChip}>
            <span className={styles.stars}>
              {Array.from({ length: 5 }).map((_, index) => (
                <Star key={index} size={12} aria-hidden="true" />
              ))}
            </span>
            <span>
              <strong>۴.۹ از ۵</strong>
              رضایت مشتریان
            </span>
          </div>
        </aside>
      </div>

      <div className={`container ${styles.searchWrap}`}>
        <SearchBar />
      </div>

      <Wave position="bottom" fill="#f4f7fd" accent="rgba(60,131,233,.35)" />
    </section>
  );
}
