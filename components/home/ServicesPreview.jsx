import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import SectionHead from '@/components/ui/SectionHead';
import Reveal from '@/components/ui/Reveal';
import { SERVICES } from '@/lib/data';
import { getIcon } from '@/lib/icons';
import styles from './ServicesPreview.module.css';

export default function ServicesPreview() {
  return (
    <section className={`section ${styles.services}`} aria-labelledby="services-preview-title">
      <div className="container">
        <Reveal>
          <SectionHead
            title="خدمات تخصصی شاهین"
            subtitle="از پیدا کردن ملک تا امضای قرارداد، در تمام مراحل کنار شما هستیم."
            moreHref="/services"
            moreLabel="همه‌ی خدمات"
            titleId="services-preview-title"
          />
        </Reveal>

        <div className={styles.svcGrid}>
          {SERVICES.slice(0, 4).map((service, index) => {
            const Icon = getIcon(service.icon);
            return (
              <Reveal key={service.id} delay={index * 0.06} className={styles.svcCell}>
                <Link href="/services" className={styles.svcCard}>
                  <span className={styles.svcIco}>
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <h3 className={styles.svcTitle}>{service.title}</h3>
                  <p className={styles.svcText}>{service.text}</p>
                  <span className={styles.svcLink}>
                    جزئیات خدمت
                    <ArrowLeft size={14} aria-hidden="true" />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
