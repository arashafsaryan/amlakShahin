import SectionHead from '@/components/ui/SectionHead';
import Reveal from '@/components/ui/Reveal';
import { ABOUT_VALUES } from '@/lib/data';
import { getIcon } from '@/lib/icons';
import { toFa } from '@/lib/format';
import styles from './AboutValues.module.css';

export default function AboutValues() {
  return (
    <section className={`section ${styles.values}`} aria-labelledby="about-values-title">
      <div className="container">
        <Reveal>
          <SectionHead
            eyebrow="ارزش‌های من"
            title="چرا املاک شاهین؟"
            subtitle="اصولی که در هر معامله، از اولین تماس تا پس از تحویل ملک، به آن‌ها پایبند هستم."
            titleId="about-values-title"
          />
        </Reveal>

        <div className={styles.grid}>
          {ABOUT_VALUES.map((value, index) => {
            const Icon = getIcon(value.icon);
            return (
              <Reveal key={value.title} delay={index * 0.06} className={styles.cell}>
                <article className={styles.card}>
                  <span className={styles.num} aria-hidden="true">
                    {toFa(index + 1)}
                  </span>
                  <span className={styles.ico}>
                    <Icon size={24} aria-hidden="true" />
                  </span>
                  <h3>{value.title}</h3>
                  <p>{value.text}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
