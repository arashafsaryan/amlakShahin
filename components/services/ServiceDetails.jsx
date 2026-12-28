import { Check } from 'lucide-react';
import SectionHead from '@/components/ui/SectionHead';
import Reveal from '@/components/ui/Reveal';
import { SERVICES } from '@/lib/data';
import { getIcon } from '@/lib/icons';
import { toFa } from '@/lib/format';
import styles from './ServiceDetails.module.css';

export default function ServiceDetails() {
  return (
    <section className={`section ${styles.services}`} aria-labelledby="services-details-title">
      <div className="container">
        <Reveal>
          <SectionHead
            eyebrow="خدمات شاهین"
            title="هر آنچه برای یک معامله‌ی مطمئن لازم داری"
            subtitle="از خرید و فروش و اجاره تا کارشناسی، مدیریت ملک و مشاوره‌ی حقوقی؛ همه‌ی خدمات در یک مجموعه‌ی یکپارچه و با یک مشاور پاسخگو."
            titleId="services-details-title"
          />
        </Reveal>

        <div className={styles.grid}>
          {SERVICES.map((service, index) => {
            const Icon = getIcon(service.icon);
            return (
              <Reveal key={service.id} delay={index * 0.05} className={styles.cell}>
                <article className={styles.card}>
                  <span className={styles.num} aria-hidden="true">
                    {toFa(index + 1)}
                  </span>
                  <span className={styles.ico}>
                    <Icon size={24} aria-hidden="true" />
                  </span>
                  <h3 className={styles.title}>{service.title}</h3>
                  <p className={styles.text}>{service.text}</p>
                  <ul className={styles.list}>
                    {service.bullets.map((bullet) => (
                      <li key={bullet}>
                        <span className={styles.tick}>
                          <Check size={13} aria-hidden="true" />
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
