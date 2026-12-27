import Image from 'next/image';
import { Check, ShieldCheck } from 'lucide-react';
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
            <span className="eyebrow">داستان ما</span>
            <h2 id="about-story-title" className={styles.title}>
              بیش از یک دهه تجربه، در کنار خانه‌ی شما
            </h2>
            <p className={styles.text}>
              املاک شاهین فعالیت خود را با یک هدف ساده آغاز کرد: خرید، فروش و اجاره‌ی ملک
              باید آسان، شفاف و قابل اعتماد باشد. امروز با بیش از ۱۲ سال تجربه، در کنار
              هزاران خانواده و سرمایه‌گذار هستیم تا تصمیم‌های مهم ملکی‌شان را با اطمینان
              بگیرند.
            </p>
            <p className={styles.text}>
              از آپارتمان‌های نوساز شهری تا ویلا، خانه‌های حیاط‌دار، زمین و واحدهای
              تجاری؛ تیم ما در شهرهای تهران، کرج، اصفهان، شیراز، تبریز و کیش همراه شماست.
              هر ملک را با دقت بررسی می‌کنیم و فقط گزینه‌هایی را پیشنهاد می‌دهیم که
              خودمان به آن‌ها اعتماد داریم.
            </p>
            <ul className={styles.points}>
              {STORY_POINTS.map((point) => (
                <li key={point}>
                  <Check size={16} aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.12} className={styles.mediaWrap}>
            <div className={styles.media}>
              <Image
                src={photo(PAGE_IMAGES.story)}
                alt="ویلای مدرن با استخر اختصاصی، نمونه‌ای از املاک شاهین"
                fill
                sizes="(max-width: 960px) 100vw, 530px"
                className={styles.mediaImg}
              />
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
