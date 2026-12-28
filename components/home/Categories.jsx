import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import SectionHead from '@/components/ui/SectionHead';
import Reveal from '@/components/ui/Reveal';
import { CATEGORIES } from '@/lib/data';
import { categoryCount } from '@/lib/filters';
import { faNum } from '@/lib/format';
import { getIcon } from '@/lib/icons';
import styles from './Categories.module.css';

export default function Categories() {
  return (
    <section className={`section ${styles.categories}`} aria-labelledby="categories-title">
      <div className="container">
        <Reveal>
          <SectionHead
            eyebrow="دسته‌بندی املاک"
            title="ملک مورد نظرت را از اینجا شروع کن"
            subtitle="از آپارتمان‌های شهری تا ویلا، زمین و واحد تجاری؛ دسته‌ی دلخواهت را انتخاب کن تا فقط گزینه‌های مرتبط را ببینی."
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
                  <span className={styles.catTop}>
                    <span className={styles.catIco}>
                      <Icon size={24} aria-hidden="true" />
                    </span>
                    <span className={styles.catArrow} aria-hidden="true">
                      <ArrowLeft size={16} />
                    </span>
                  </span>
                  <span className={styles.catName}>{category.type}</span>
                  <span className={styles.catDesc}>{category.desc}</span>
                  <span className={styles.catCount}>{faNum(categoryCount(category.type))} ملک فعال</span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
