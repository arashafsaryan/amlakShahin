import { Check } from 'lucide-react';
import SectionHead from '@/components/ui/SectionHead';
import Reveal from '@/components/ui/Reveal';
import { SERVICES } from '@/lib/data';
import { getIcon } from '@/lib/icons';
import styles from './ServiceDetails.module.css';

export default function ServiceDetails() {
  return (
    <section className="section" aria-labelledby="services-details-title">
      <div className="container">
        <Reveal>
          <SectionHead
            eyebrow="خدمات شاهین"
            title="خدمات تخصصی املاک شاهین"
            subtitle="هر آنچه برای یک معامله‌ی ملکی مطمئن لازم دارید، در یک مجموعه‌ی یکپارچه."
            titleId="services-details-title"
          />
        </Reveal>

        <div className={styles.grid}>
          {SERVICES.map((service, index) => {
            const Icon = getIcon(service.icon);
            return (
              <Reveal key={service.id} delay={index * 0.05} className={styles.cell}>
                <article className={styles.card}>
                  <span className={styles.ico}>
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <h3 className={styles.title}>{service.title}</h3>
                  <p className={styles.text}>{service.text}</p>
                  <ul className={styles.list}>
                    {service.bullets.map((bullet) => (
                      <li key={bullet}>
                        <Check size={14} aria-hidden="true" />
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
