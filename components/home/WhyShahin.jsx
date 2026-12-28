import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import Bubbles from '@/components/ui/Bubbles';
import { WHY_POINTS } from '@/lib/data';
import { getIcon } from '@/lib/icons';
import { toFa } from '@/lib/format';
import styles from './WhyShahin.module.css';

export default function WhyShahin() {
  return (
    <section className={`section ${styles.why}`} aria-labelledby="why-title">
      <Bubbles tone="warm" count={4} />

      <div className={`container ${styles.inner}`}>
        <Reveal className={styles.intro}>
          <span className="eyebrow">چرا شاهین؟</span>
          <h2 id="why-title" className={styles.title}>
            یک مشاور، <span className="gradient-text">تمام مسیر معامله</span>
          </h2>
          <p className={styles.text}>
            وقتی با شاهین معامله می‌کنید، از اولین تماس تا تحویل کلید یا سند، یک نفر
            پاسخگوی شماست. تصمیم‌ها بر پایه‌ی داده‌های واقعی بازار گرفته می‌شوند و هیچ
            هزینه‌ی پنهانی در کار نیست.
          </p>
          <Link href="/about" className="btn btn-primary">
            آشنایی بیشتر با شاهین
            <ArrowLeft size={17} aria-hidden="true" />
          </Link>
        </Reveal>

        <div className={styles.grid}>
          {WHY_POINTS.map((point, index) => {
            const Icon = getIcon(point.icon);
            return (
              <Reveal key={point.title} delay={index * 0.06} className={styles.cell}>
                <article className={styles.card}>
                  <span className={styles.num}>{toFa(index + 1)}</span>
                  <span className={styles.ico}>
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <h3>{point.title}</h3>
                  <p>{point.text}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
