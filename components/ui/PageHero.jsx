import Image from 'next/image';
import Breadcrumb from './Breadcrumb';
import Bubbles from './Bubbles';
import Wave from './Wave';
import { photo } from '@/lib/presentation';
import styles from './PageHero.module.css';

export default function PageHero({
  image,
  eyebrow,
  title,
  description,
  breadcrumb,
  children
}) {
  return (
    <section className={styles.pageHero}>
      <Image
        src={photo(image)}
        alt=""
        fill
        priority
        sizes="100vw"
        className={styles.bg}
      />
      <div className={styles.veil} aria-hidden="true" />
      <div className={styles.aurora} aria-hidden="true" />
      <Bubbles tone="dark" count={4} />

      <div className={`container ${styles.inner}`}>
        {breadcrumb && <Breadcrumb items={breadcrumb} light />}
        {eyebrow && <span className={styles.eyebrow}>{eyebrow}</span>}
        <h1>{title}</h1>
        {description && <p className={styles.desc}>{description}</p>}
        {children}
      </div>

      <Wave position="bottom" fill="#f4f7fd" accent="rgba(60,131,233,.25)" />
    </section>
  );
}
