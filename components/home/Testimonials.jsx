import Image from 'next/image';
import { Star } from 'lucide-react';
import SectionHead from '@/components/ui/SectionHead';
import Reveal from '@/components/ui/Reveal';
import Bubbles from '@/components/ui/Bubbles';
import Wave from '@/components/ui/Wave';
import { TESTIMONIALS } from '@/lib/data';
import { photo } from '@/lib/presentation';
import styles from './Testimonials.module.css';

export default function Testimonials() {
  return (
    <section className={styles.testimonials} aria-labelledby="testimonials-title">
      <Wave position="top" fill="#f4f7fd" accent="rgba(60,131,233,.1)" />
      <Bubbles tone="light" count={4} />

      <div className={`container ${styles.inner}`}>
        <Reveal>
          <SectionHead
            eyebrow="نظر مشتریان"
            title="تجربه‌ی کسانی که با شاهین معامله کردند"
            subtitle="اعتماد شما بزرگ‌ترین سرمایه‌ی من است؛ چند نمونه از تجربه‌ی مشتریان واقعی املاک شاهین."
            titleId="testimonials-title"
          />
        </Reveal>

        <div className={styles.testiGrid}>
          {TESTIMONIALS.map((item, index) => (
            <Reveal key={item.name} delay={index * 0.07} className={styles.testiCell}>
              <article className={styles.testi}>
                <span className={styles.quoteMark} aria-hidden="true">
                  ”
                </span>
                <div className={styles.stars} aria-label="امتیاز ۵ از ۵">
                  {Array.from({ length: 5 }).map((_, starIndex) => (
                    <Star key={starIndex} size={15} aria-hidden="true" />
                  ))}
                </div>
                <p className={styles.testiText}>{item.text}</p>
                <div className={styles.testiWho}>
                  <Image
                    src={photo(item.img)}
                    alt={item.name}
                    width={48}
                    height={48}
                    sizes="48px"
                    className={styles.avatar}
                  />
                  <div>
                    <strong>{item.name}</strong>
                    <span>{item.role}</span>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      <Wave position="bottom" fill="#f4f7fd" accent="rgba(60,131,233,.1)" />
    </section>
  );
}
