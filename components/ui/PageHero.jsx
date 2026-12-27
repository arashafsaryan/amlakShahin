import Image from 'next/image';
import Breadcrumb from './Breadcrumb';
import { photo } from '@/lib/presentation';
import styles from './PageHero.module.css';

export default function PageHero({ image, title, description, breadcrumb, children }) {
  return (
    <div className="container">
      <section className={styles.pageHero}>
        <Image
          src={photo(image)}
          alt=""
          fill
          sizes="(max-width: 1180px) 100vw, 1180px"
          className={styles.bg}
        />
        <div className={styles.content}>
          {breadcrumb && <Breadcrumb items={breadcrumb} light />}
          <h1>{title}</h1>
          {description && <p>{description}</p>}
          {children}
        </div>
      </section>
    </div>
  );
}
