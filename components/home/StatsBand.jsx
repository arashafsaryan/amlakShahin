import Reveal from '@/components/ui/Reveal';
import Bubbles from '@/components/ui/Bubbles';
import { HOME_STATS } from '@/lib/data';
import styles from './StatsBand.module.css';

export default function StatsBand() {
  return (
    <section className={styles.stats} aria-label="آمار املاک شاهین">
      <div className="container">
        <Reveal>
          <div className={styles.band}>
            <Bubbles tone="dark" count={4} className={styles.bubbles} />
            <span className={styles.kicker}>اعتماد شما، سرمایه‌ی من</span>
            <div className={styles.statsGrid}>
              {HOME_STATS.map((stat) => (
                <div key={stat.label} className={styles.stat}>
                  <span className={styles.statNum}>{stat.value}</span>
                  <span className={styles.statLabel}>{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
