import Reveal from '@/components/ui/Reveal';
import { HOME_STATS } from '@/lib/data';
import styles from './StatsBand.module.css';

export default function StatsBand() {
  return (
    <section className="section" aria-label="آمار املاک شاهین">
      <div className="container">
        <Reveal>
          <div className={styles.statsBand}>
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
