import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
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
            title="پیشنهادهای ویژه‌ی شاهین"
            subtitle="خدماتی فراتر از یک معامله‌ی ساده، برای اینکه تجربه‌ی ملکی بهتری داشته باشید."
            titleId="offers-title"
          />
        </Reveal>

        <div className={styles.offersGrid}>
          {OFFERS.map((offer, index) => (
            <Reveal key={offer.title} delay={index * 0.07} className={styles.offerCell}>
              <article className={`${styles.offer} ${TONE_CLASS[offer.tone] || ''}`}>
                <span className={styles.offerTag}>{offer.tag}</span>
                <h3>{offer.title}</h3>
                <p>{offer.text}</p>
                <Link href={offer.href} className={styles.offerLink}>
                  {offer.linkText}
                  <ArrowLeft size={14} aria-hidden="true" />
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
