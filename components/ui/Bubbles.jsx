import styles from './Bubbles.module.css';

export default function Bubbles({ tone = 'light', count = 5, className = '' }) {
  return (
    <div
      className={`${styles.field} ${styles[tone] || ''} ${className}`.trim()}
      aria-hidden="true"
    >
      {Array.from({ length: count }).map((_, index) => (
        <span key={index} className={styles.bubble} />
      ))}
    </div>
  );
}
