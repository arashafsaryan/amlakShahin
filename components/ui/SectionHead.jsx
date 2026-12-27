import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import styles from './SectionHead.module.css';

export default function SectionHead({
  eyebrow,
  title,
  subtitle,
  moreHref,
  moreLabel = 'مشاهده همه',
  titleId
}) {
  return (
    <div className={styles.head}>
      <div>
        {eyebrow && <span className={`eyebrow ${styles.eyebrow}`}>{eyebrow}</span>}
        <h2 id={titleId} className={styles.title}>
          {title}
        </h2>
        {subtitle && <p className={styles.sub}>{subtitle}</p>}
      </div>
      {moreHref && (
        <Link href={moreHref} className={styles.linkMore}>
          {moreLabel}
          <ArrowLeft size={15} aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}
