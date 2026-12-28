import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, MapPin } from 'lucide-react';
import SectionHead from '@/components/ui/SectionHead';
import Reveal from '@/components/ui/Reveal';
import { AREAS, PROPERTIES } from '@/lib/data';
import { faNum } from '@/lib/format';
import { photo } from '@/lib/presentation';
import styles from './Areas.module.css';

export default function Areas() {
  return (
    <section className={`section ${styles.areas}`} aria-labelledby="areas-title">
      <div className="container">
        <Reveal>
          <SectionHead
            eyebrow="محله‌های محبوب"
            title="کجا دنبال خانه‌ی بعدی‌ات باشی؟"
            subtitle="محله‌های پرتقاضا را انتخاب کن و ملک‌های فعال همان منطقه را ببین؛ از الهیه و لواسان تا ساحل کیش."
            titleId="areas-title"
          />
        </Reveal>

        <div className={styles.grid}>
          {AREAS.map((area, index) => {
            const count = PROPERTIES.filter(
              (p) => p.city === area.city && p.hood === area.hood
            ).length;
            const href = `/properties?${new URLSearchParams({
              city: area.city,
              hood: area.hood
            }).toString()}`;

            return (
              <Reveal key={area.name} delay={index * 0.06} className={styles.cell}>
                <Link href={href} className={styles.card}>
                  <Image
                    src={photo(area.img)}
                    alt={`${area.name}، ${area.city}`}
                    fill
                    sizes="(max-width: 559px) 100vw, (max-width: 1023px) 50vw, 25vw"
                    className={styles.img}
                  />
                  <span className={styles.shade} aria-hidden="true" />
                  <span className={styles.count}>{faNum(count)} ملک</span>
                  <span className={styles.info}>
                    <span className={styles.loc}>
                      <MapPin size={13} aria-hidden="true" />
                      {area.city}
                    </span>
                    <strong>{area.name}</strong>
                    <span className={styles.desc}>{area.desc}</span>
                    <span className={styles.go}>
                      مشاهده املاک
                      <ArrowLeft size={14} aria-hidden="true" />
                    </span>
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
