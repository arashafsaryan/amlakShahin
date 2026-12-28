import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import styles from './SectionHead.module.css';

export default function SectionHead({
  eyebrow,
  title,
  subtitle,
  moreHref,
  moreLabel = 'مشاهده همه',
  titleId,
  light = false
}) {
  return (
    <div className={`${styles.head} ${light ? styles.light : ''}`.trim()}>
      <div className={styles.copy}>
        {eyebrow && <span className={`eyebrow ${styles.eyebrow}`}>{eyebrow}</span>}
        <h2 id={titleId} className={styles.title}>
          {title}
        </h2>
        {subtitle && <p className={styles.sub}>{subtitle}</p>}
      </div>
      {moreHref && (
        <Link href={moreHref} className={styles.linkMore}>
          <span>{moreLabel}</span>
          <span className={styles.moreArrow} aria-hidden="true">
            <ArrowLeft size={15} />
          </span>
        </Link>
      )}
    </div>
  );
}
