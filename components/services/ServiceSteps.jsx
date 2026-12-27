import SectionHead from '@/components/ui/SectionHead';
import Reveal from '@/components/ui/Reveal';
import { SERVICE_STEPS } from '@/lib/data';
import { toFa } from '@/lib/format';
import styles from './ServiceSteps.module.css';

export default function ServiceSteps() {
  return (
    <section className="section" aria-labelledby="service-steps-title">
      <div className="container">
        <Reveal>
          <SectionHead
            eyebrow="مسیر همراهی"
            title="فرایند خرید، فروش یا اجاره با شاهین"
            subtitle="در چهار گام شفاف، از اولین مشاوره تا تحویل کلید یا سند، در کنار شما هستیم."
            titleId="service-steps-title"
          />
        </Reveal>

        <div className={styles.steps}>
          {SERVICE_STEPS.map((step, index) => (
            <Reveal key={step.title} delay={index * 0.06} className={styles.stepCell}>
              <article className={styles.step}>
                <span className={styles.stepNum}>{toFa(index + 1)}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
