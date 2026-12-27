import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import MapPlaceholder from '@/components/ui/MapPlaceholder';
import { CONTACT } from '@/lib/data';
import { telLink, waLink } from '@/lib/format';
import styles from './ContactInfo.module.css';

export default function ContactInfo() {
  const waText = 'سلام، برای مشاوره‌ی ملکی با املاک شاهین تماس می‌گیرم.';
  const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONTACT.address)}`;

  return (
    <div className={styles.wrap}>
      <div className={styles.infoStack}>
        <article className={styles.infoCard}>
          <span className={styles.infoIco}>
            <Phone size={20} aria-hidden="true" />
          </span>
          <div>
            <h3>تلفن دفتر مرکزی</h3>
            <p>
              <a href={telLink(CONTACT.phone)}>{CONTACT.phoneDisplay}</a>
            </p>
          </div>
        </article>

        <article className={styles.infoCard}>
          <span className={styles.infoIco}>
            <MessageCircle size={20} aria-hidden="true" />
          </span>
          <div>
            <h3>موبایل و واتساپ</h3>
            <p>
              <a href={waLink(CONTACT.mobile, waText)} target="_blank" rel="noopener noreferrer">
                {CONTACT.mobileDisplay}
              </a>
            </p>
            <p>
              <a href={telLink(CONTACT.mobile)}>تماس مستقیم با مشاور</a>
            </p>
          </div>
        </article>

        <article className={styles.infoCard}>
          <span className={styles.infoIco}>
            <Mail size={20} aria-hidden="true" />
          </span>
          <div>
            <h3>ایمیل</h3>
            <p>
              <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            </p>
          </div>
        </article>

        <article className={styles.infoCard}>
          <span className={styles.infoIco}>
            <MapPin size={20} aria-hidden="true" />
          </span>
          <div>
            <h3>نشانی دفتر مرکزی</h3>
            <p>{CONTACT.address}</p>
          </div>
        </article>

        <article className={styles.infoCard}>
          <span className={styles.infoIco}>
            <Clock size={20} aria-hidden="true" />
          </span>
          <div>
            <h3>ساعات کاری</h3>
            <p>{CONTACT.hours}</p>
          </div>
        </article>
      </div>

      <MapPlaceholder
        title="دفتر مرکزی املاک شاهین"
        subtitle={CONTACT.address}
        mapsHref={mapsHref}
        linkLabel="مسیریابی روی نقشه"
      />
    </div>
  );
}
