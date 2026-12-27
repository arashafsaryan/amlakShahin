import Link from 'next/link';
import { Building2 } from 'lucide-react';
import styles from './Brand.module.css';

export default function Brand({ light = false }) {
  return (
    <Link
      href="/"
      className={`${styles.brand} ${light ? styles.light : ''}`}
      aria-label="املاک شاهین، صفحه اصلی"
    >
      <span className={styles.brandMark}>
        <Building2 size={22} aria-hidden="true" />
      </span>
      <span className={styles.brandText}>
        <span className={styles.brandEn}>SHAHIN REAL ESTATE</span>
        <span className={styles.brandFa}>املاک شاهین</span>
      </span>
    </Link>
  );
}
