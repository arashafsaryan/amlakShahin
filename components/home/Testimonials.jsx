import Image from 'next/image';
import { Star } from 'lucide-react';
import SectionHead from '@/components/ui/SectionHead';
import Reveal from '@/components/ui/Reveal';
import { TESTIMONIALS } from '@/lib/data';
import { photo } from '@/lib/presentation';
import styles from './Testimonials.module.css';

export default function Testimonials() {
  return (
    <section className={`section ${styles.testimonials}`} aria-labelledby="testimonials-title">
      <div className="container">
        <Reveal>
          <SectionHead
            title="تجربه‌ی مشتریان ما"
            subtitle="اعتماد شما بزرگ‌ترین سرمایه‌ی ماست؛ چند نمونه از تجربه‌ی کسانی که با شاهین معامله کرده‌اند."
            titleId="testimonials-title"
          />
        </Reveal>

        <div className={styles.testiGrid}>
          {TESTIMONIALS.map((item, index) => (
            <Reveal key={item.name} delay={index * 0.07} className={styles.testiCell}>
              <article className={styles.testi}>
                <div className={styles.stars} aria-label="امتیاز ۵ از ۵">
                  {Array.from({ length: 5 }).map((_, starIndex) => (
                    <Star key={starIndex} size={15} aria-hidden="true" />
                  ))}
                </div>
                <p className={styles.testiText}>«{item.text}»</p>
                <div className={styles.testiWho}>
                  <Image
                    src={photo(item.img)}
                    alt={item.name}
                    width={40}
                    height={40}
                    sizes="40px"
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
    </section>
  );
}
