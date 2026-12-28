import SectionHead from '@/components/ui/SectionHead';
import Reveal from '@/components/ui/Reveal';
import Bubbles from '@/components/ui/Bubbles';
import Wave from '@/components/ui/Wave';
import { SERVICE_STEPS } from '@/lib/data';
import { toFa } from '@/lib/format';
import styles from './ServiceSteps.module.css';

export default function ServiceSteps() {
  return (
    <section className={styles.stepsSection} aria-labelledby="service-steps-title">
      <Wave position="top" fill="#f4f7fd" accent="rgba(60,131,233,.1)" />
      <Bubbles tone="light" count={4} />

      <div className={`container ${styles.inner}`}>
        <Reveal>
          <SectionHead
            eyebrow="مسیر همراهی"
            title="فرایند خرید، فروش یا اجاره با شاهین"
            subtitle="در چهار گام شفاف، از اولین مشاوره تا تحویل کلید یا سند، در کنار تو هستم."
            titleId="service-steps-title"
          />
        </Reveal>

        <div className={styles.steps}>
          {SERVICE_STEPS.map((step, index) => (
            <Reveal key={step.title} delay={index * 0.07} className={styles.stepCell}>
              <article className={styles.step}>
                <span className={styles.stepNum}>{toFa(index + 1)}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      <Wave position="bottom" fill="#f4f7fd" accent="rgba(60,131,233,.1)" />
    </section>
  );
}
