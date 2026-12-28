import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, BadgeCheck, MessageCircle, Phone, Quote, Sparkles } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import Bubbles from '@/components/ui/Bubbles';
import { CONTACT, SHAHIN } from '@/lib/data';
import { telLink, waLink } from '@/lib/format';
import { photo } from '@/lib/presentation';
import styles from './PersonalBrand.module.css';

const HIGHLIGHTS = [
  'بیش از ۱۲ سال تجربه در بازار ملک',
  'تسلط بر تهران، کرج، اصفهان، شیراز، تبریز و کیش',
  'کارشناسی رایگان، قرارداد امن و پشتیبانی پس از معامله'
];

export default function PersonalBrand() {
  const waText = 'سلام شاهین، برای مشاوره‌ی ملکی تماس می‌گیرم.';

  return (
    <section className={`section ${styles.brand}`} aria-labelledby="personal-brand-title">
      <Bubbles tone="light" count={4} />

      <div className={`container ${styles.inner}`}>
        <Reveal className={styles.mediaWrap}>
          <div className={styles.media}>
            <span className={styles.ring} aria-hidden="true" />
            <Image
              src={photo(SHAHIN.img)}
              alt={`${SHAHIN.name}، ${SHAHIN.role}`}
              fill
              sizes="(max-width: 899px) 86vw, 400px"
              className={styles.portrait}
            />
            <div className={styles.expBadge}>
              <span className={styles.expNum}>۱۲+</span>
              <span>
                سال تجربه
                <small>در بازار ملک</small>
              </span>
            </div>
            <span className={styles.verified}>
              <BadgeCheck size={16} aria-hidden="true" />
              مشاور مورد اعتماد
            </span>
          </div>
        </Reveal>

        <Reveal delay={0.1} className={styles.content}>
          <span className="eyebrow">درباره شاهین</span>
          <h2 id="personal-brand-title" className={styles.title}>
            من شاهین هستم؛ <span className="gradient-text">همراه تو در مسیر خانه</span>
          </h2>
          <p className={styles.text}>
            بیش از یک دهه است که در بازار ملک فعالیت می‌کنم. باور دارم هر معامله‌ی ملکی
            باید با اعتماد، شفافیت و آرامش همراه باشد؛ به همین دلیل از اولین تماس تا
            تحویل کلید یا انتقال سند، خودم کنار شما هستم و پاسخگو می‌مانم.
          </p>

          <ul className={styles.points}>
            {HIGHLIGHTS.map((point) => (
              <li key={point}>
                <span className={styles.tick}>
                  <BadgeCheck size={15} aria-hidden="true" />
                </span>
                {point}
              </li>
            ))}
          </ul>

          <blockquote className={styles.quote}>
            <Quote size={20} aria-hidden="true" />
            <p>{SHAHIN.quote}</p>
          </blockquote>

          <div className={styles.actions}>
            <a href={telLink(CONTACT.mobile)} className="btn btn-primary">
              <Phone size={17} aria-hidden="true" />
              تماس مستقیم با شاهین
            </a>
            <a
              href={waLink(CONTACT.mobile, waText)}
              className="btn btn-ghost"
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={17} aria-hidden="true" />
              گفتگو در واتساپ
            </a>
            <Link href="/about" className={styles.more}>
              <Sparkles size={15} aria-hidden="true" />
              داستان من را بخوان
              <ArrowLeft size={15} aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
