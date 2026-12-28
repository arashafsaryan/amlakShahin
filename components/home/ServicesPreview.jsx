import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import SectionHead from '@/components/ui/SectionHead';
import Reveal from '@/components/ui/Reveal';
import Bubbles from '@/components/ui/Bubbles';
import Wave from '@/components/ui/Wave';
import { SERVICES } from '@/lib/data';
import { getIcon } from '@/lib/icons';
import styles from './ServicesPreview.module.css';

export default function ServicesPreview() {
  return (
    <section className={styles.services} aria-labelledby="services-preview-title">
      <Wave position="top" fill="#f4f7fd" accent="rgba(60,131,233,.22)" />
      <Bubbles tone="dark" count={5} />

      <div className={`container ${styles.inner}`}>
        <Reveal>
          <SectionHead
            light
            eyebrow="خدمات شاهین"
            title="از جستجو تا امضای قرارداد، کنار تو هستم"
            subtitle="خرید، فروش، اجاره، کارشناسی و مشاوره‌ی سرمایه‌گذاری؛ همه‌ی مسیر معامله با یک مشاور همراه و پاسخگو."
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
                    <Icon size={24} aria-hidden="true" />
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

      <Wave position="bottom" fill="#f4f7fd" accent="rgba(60,131,233,.22)" />
    </section>
  );
}
