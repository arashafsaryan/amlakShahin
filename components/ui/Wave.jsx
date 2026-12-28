import styles from './Wave.module.css';

export default function Wave({
  position = 'bottom',
  fill = '#f4f7fd',
  accent = 'rgba(60,131,233,.12)',
  className = ''
}) {
  return (
    <div
      className={`${styles.wave} ${styles[position] || styles.bottom} ${className}`.trim()}
      aria-hidden="true"
    >
      <svg viewBox="0 0 1440 120" preserveAspectRatio="none" focusable="false">
        <path
          className={styles.back}
          style={{ fill: accent }}
          d="M0,26 C220,96 430,-6 720,40 C980,82 1190,10 1440,52 L1440,120 L0,120 Z"
        />
        <path
          className={styles.front}
          style={{ fill }}
          d="M0,62 C250,112 470,16 760,56 C1040,94 1220,34 1440,70 L1440,120 L0,120 Z"
        />
      </svg>
    </div>
  );
}
