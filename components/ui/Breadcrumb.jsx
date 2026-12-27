import { Fragment } from 'react';
import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';
import styles from './Breadcrumb.module.css';

export default function Breadcrumb({ items, light = false }) {
  return (
    <nav
      aria-label="مسیر صفحه"
      className={`${styles.breadcrumb} ${light ? styles.light : ''}`}
    >
      {items.map((item, index) => (
        <Fragment key={`${item.label}-${index}`}>
          {index > 0 && <ChevronLeft size={13} aria-hidden="true" />}
          {item.href ? (
            <Link href={item.href}>{item.label}</Link>
          ) : (
            <span className={styles.current} aria-current="page">
              {item.label}
            </span>
          )}
        </Fragment>
      ))}
    </nav>
  );
}
