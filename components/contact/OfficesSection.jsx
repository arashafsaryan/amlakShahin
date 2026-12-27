import { Clock, MapPin, Phone } from 'lucide-react';
import SectionHead from '@/components/ui/SectionHead';
import Reveal from '@/components/ui/Reveal';
import { OFFICES } from '@/lib/data';
import { telLink } from '@/lib/format';
import styles from './OfficesSection.module.css';

export default function OfficesSection() {
  return (
    <section className="section" aria-labelledby="offices-title">
      <div className="container">
        <Reveal>
          <SectionHead
            eyebrow="حضور در تهران"
            title="دفاتر ما"
            subtitle="برای مشاوره‌ی حضوری یا بازدید از دفاتر، به یکی از آدرس‌های زیر مراجعه کنید."
            titleId="offices-title"
          />
        </Reveal>

        <div className={styles.officeGrid}>
          {OFFICES.map((office, index) => (
            <Reveal key={office.name} delay={index * 0.08} className={styles.officeCell}>
              <article className={styles.office}>
                <h3>{office.name}</h3>
                <p>{office.text}</p>
                <ul className={styles.officeMeta}>
                  <li>
                    <MapPin size={15} aria-hidden="true" />
                    <span>{office.address}</span>
                  </li>
                  <li>
                    <Phone size={15} aria-hidden="true" />
                    <span>
                      {office.phoneLink ? (
                        <a href={telLink(office.phoneLink)}>{office.phone}</a>
                      ) : (
                        office.phone
                      )}
                    </span>
                  </li>
                  <li>
                    <Clock size={15} aria-hidden="true" />
                    <span>{office.hours}</span>
                  </li>
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
