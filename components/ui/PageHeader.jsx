import Breadcrumb from './Breadcrumb';
import styles from './PageHeader.module.css';

export default function PageHeader({ breadcrumb, eyebrow, title, subtitle, children }) {
  return (
    <div className={`container ${styles.wrap}`}>
      {breadcrumb && <Breadcrumb items={breadcrumb} />}
      <div className={styles.head}>
        <div>
          {eyebrow && <span className={`eyebrow ${styles.eyebrow}`}>{eyebrow}</span>}
          <h1 className={styles.title}>{title}</h1>
          {subtitle && <p className={styles.sub}>{subtitle}</p>}
        </div>
        {children}
      </div>
    </div>
  );
}
