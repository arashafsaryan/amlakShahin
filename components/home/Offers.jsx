import Link from 'next/link';
import { ArrowLeft, Sparkles } from 'lucide-react';
import SectionHead from '@/components/ui/SectionHead';
import Reveal from '@/components/ui/Reveal';
import { OFFERS } from '@/lib/data';
import styles from './Offers.module.css';

const TONE_CLASS = {
  orange: styles.offerOrange,
  blue: styles.offerBlue,
  dark: styles.offerDark
};

export default function Offers() {
  return (
    <section className={`section ${styles.offers}`} aria-labelledby="offers-title">
      <div className="container">
        <Reveal>
          <SectionHead
            eyebrow="پیشنهادهای شاهین"
            title="خدماتی فراتر از یک معامله‌ی ساده"
            subtitle="برای اینکه تجربه‌ی ملکی بهتری داشته باشی، سه مسیر ویژه با مزایای واقعی و بدون هزینه‌ی پنهان آماده کرده‌ام."
            titleId="offers-title"
          />
        </Reveal>

        <div className={styles.offersGrid}>
          {OFFERS.map((offer, index) => (
            <Reveal key={offer.title} delay={index * 0.07} className={styles.offerCell}>
              <article className={`${styles.offer} ${TONE_CLASS[offer.tone] || ''}`}>
                <span className={styles.offerGlow} aria-hidden="true" />
                <span className={styles.offerTag}>
                  <Sparkles size={13} aria-hidden="true" />
                  {offer.tag}
                </span>
                <h3>{offer.title}</h3>
                <p>{offer.text}</p>
                <Link href={offer.href} className={styles.offerLink}>
                  {offer.linkText}
                  <ArrowLeft size={15} aria-hidden="true" />
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
