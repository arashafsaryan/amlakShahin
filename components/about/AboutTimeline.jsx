import SectionHead from '@/components/ui/SectionHead';
import Reveal from '@/components/ui/Reveal';
import Bubbles from '@/components/ui/Bubbles';
import Wave from '@/components/ui/Wave';
import { ABOUT_TIMELINE } from '@/lib/data';
import styles from './AboutTimeline.module.css';

export default function AboutTimeline() {
  return (
    <section className={styles.timelineSection} aria-labelledby="about-timeline-title">
      <Wave position="top" fill="#f4f7fd" accent="rgba(60,131,233,.22)" />
      <Bubbles tone="dark" count={5} />

      <div className={`container ${styles.inner}`}>
        <Reveal>
          <SectionHead
            light
            eyebrow="مسیر رشد"
            title="داستان شاهین در یک نگاه"
            subtitle="از یک شروع کوچک در تهران تا همراهی با مشتریان در شش شهر ایران؛ هر سال، یک قدم نزدیک‌تر به اعتماد شما."
            titleId="about-timeline-title"
          />
        </Reveal>

        <div className={styles.timeline}>
          {ABOUT_TIMELINE.map((item, index) => (
            <Reveal key={item.year} delay={index * 0.07} className={styles.tlItem}>
              <article className={styles.tlCard}>
                <span className={styles.tlYear}>{item.year}</span>
                <div className={styles.tlBody}>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      <Wave position="bottom" fill="#f4f7fd" accent="rgba(60,131,233,.22)" />
    </section>
  );
}
