import Link from 'next/link';
import SectionHead from '@/components/ui/SectionHead';
import Reveal from '@/components/ui/Reveal';
import { CATEGORIES } from '@/lib/data';
import { categoryCount } from '@/lib/filters';
import { faNum } from '@/lib/format';
import { getIcon } from '@/lib/icons';
import styles from './Categories.module.css';

export default function Categories() {
  return (
    <section className="section" aria-labelledby="categories-title">
      <div className="container">
        <Reveal>
          <SectionHead
            title="دسته‌بندی املاک"
            subtitle="ملک مورد نظر خود را بر اساس نوع ملک پیدا کنید؛ از آپارتمان‌های شهری تا ویلا و زمین."
            titleId="categories-title"
          />
        </Reveal>

        <div className={styles.catGrid}>
          {CATEGORIES.map((category, index) => {
            const Icon = getIcon(category.icon);
            return (
              <Reveal key={category.type} delay={index * 0.05} className={styles.catCell}>
                <Link
                  href={`/properties?type=${encodeURIComponent(category.type)}`}
                  className={styles.catCard}
                  title={category.desc}
                >
                  <span className={styles.catIco}>
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <span className={styles.catName}>{category.type}</span>
                  <span className={styles.catCount}>
                    {faNum(categoryCount(category.type))} ملک
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
