import SectionHead from '@/components/ui/SectionHead';
import Reveal from '@/components/ui/Reveal';
import { ABOUT_TIMELINE } from '@/lib/data';
import styles from './AboutTimeline.module.css';

export default function AboutTimeline() {
  return (
    <section className="section" aria-labelledby="about-timeline-title">
      <div className="container">
        <Reveal>
          <SectionHead
            eyebrow="مسیر رشد"
            title="داستان شاهین در یک نگاه"
            subtitle="از یک دفتر کوچک در تهران تا همراهی با مشتریان در شش شهر ایران."
            titleId="about-timeline-title"
          />
        </Reveal>

        <div className={styles.timeline}>
          {ABOUT_TIMELINE.map((item, index) => (
            <Reveal key={item.year} delay={index * 0.06} className={styles.tlItem}>
              <span className={styles.tlYear}>{item.year}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
