import Image from 'next/image';
import { BadgeCheck, ShieldCheck, Sparkles } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import { PAGE_IMAGES } from '@/lib/data';
import { photo } from '@/lib/presentation';
import styles from './AboutStory.module.css';

const STORY_POINTS = [
  'کارشناسی و ارزش‌گذاری تخصصی ملک',
  'شبکه‌ی گسترده‌ی خریداران و مستأجران',
  'پیگیری کامل تا انتقال سند و تحویل کلید'
];

export default function AboutStory() {
  return (
    <section className={`section ${styles.story}`} aria-labelledby="about-story-title">
      <div className="container">
        <div className={styles.grid}>
          <Reveal className={styles.content}>
            <span className="eyebrow">داستان من</span>
            <h2 id="about-story-title" className={styles.title}>
              بیش از یک دهه تجربه، <span className="gradient-text">در کنار خانه‌ی شما</span>
            </h2>
            <p className={styles.text}>
              فعالیت من با یک هدف ساده شروع شد: خرید، فروش و اجاره‌ی ملک باید آسان، شفاف و
              قابل اعتماد باشد. امروز با بیش از ۱۲ سال تجربه، در کنار هزاران خانواده و
              سرمایه‌گذار هستم تا تصمیم‌های مهم ملکی خود را با اطمینان بگیرند.
            </p>
            <p className={styles.text}>
              از آپارتمان‌های نوساز شهری تا ویلا، خانه‌های حیاط‌دار، زمین و واحدهای تجاری؛
              در تهران، کرج، اصفهان، شیراز، تبریز و کیش همراه شما هستم. هر ملک را با دقت
              بررسی می‌کنم و فقط گزینه‌هایی را پیشنهاد می‌دهم که خودم به آن‌ها اعتماد دارم.
            </p>
            <ul className={styles.points}>
              {STORY_POINTS.map((point) => (
                <li key={point}>
                  <span className={styles.tick}>
                    <BadgeCheck size={15} aria-hidden="true" />
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <div className={styles.sign}>
              <span className={styles.signName}>شاهین</span>
              <span className={styles.signRole}>مشاور و کارشناس املاک</span>
            </div>
          </Reveal>

          <Reveal delay={0.1} className={styles.mediaWrap}>
            <div className={styles.media}>
              <span className={styles.blob} aria-hidden="true" />
              <Image
                src={photo(PAGE_IMAGES.story)}
                alt="ویلای مدرن با استخر اختصاصی، نمونه‌ای از املاک شاهین"
                fill
                sizes="(max-width: 960px) 100vw, 500px"
                className={styles.mediaImg}
              />
              <span className={styles.quotePill}>
                <Sparkles size={14} aria-hidden="true" />
                یک مشاور، تمام مسیر
              </span>
              <div className={styles.experienceBadge}>
                <span className={styles.expIcon}>
                  <ShieldCheck size={20} aria-hidden="true" />
                </span>
                <div className={styles.expText}>
                  <strong>۱۲+</strong>
                  <span>سال تجربه‌ی قابل اعتماد</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
