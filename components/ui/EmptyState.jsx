import { SearchX } from 'lucide-react';
import styles from './EmptyState.module.css';

export default function EmptyState({ icon, title, text, children, level = 3 }) {
  const Heading = `h${[1, 2, 3].includes(level) ? level : 3}`;

  return (
    <div className={styles.empty}>
      <div className={styles.emptyIco}>{icon || <SearchX size={30} aria-hidden="true" />}</div>
      <Heading className={styles.emptyTitle}>{title}</Heading>
      {text && <p>{text}</p>}
      {children && <div className={styles.actions}>{children}</div>}
    </div>
  );
}
