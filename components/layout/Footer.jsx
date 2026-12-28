import Link from 'next/link';
import { ArrowUp, ChevronLeft, Clock, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import Brand from './Brand';
import Bubbles from '@/components/ui/Bubbles';
import Wave from '@/components/ui/Wave';
import { InstagramIcon, LinkedinIcon } from '@/components/ui/SocialIcons';
import { CONTACT, NAV_ITEMS, PROPERTIES } from '@/lib/data';
import { telLink, waLink } from '@/lib/format';
import styles from './Footer.module.css';

export default function Footer() {
  const popular = PROPERTIES.slice(0, 5);
  const waText = 'سلام، برای مشاوره املاک تماس می‌گیرم.';

  return (
    <footer className={styles.siteFooter}>
      <Wave position="top" fill="#081426" accent="rgba(60,131,233,.18)" />
      <Bubbles tone="dark" count={4} />

      <div className={`container ${styles.inner}`}>
        <div className={styles.footerGrid}>
          <div className={styles.footerBrand}>
            <Brand light />
            <p className={styles.footerDesc}>
              املاک شاهین با بیش از ۱۲ سال تجربه در بازار ملک، در کنار شماست تا خانه‌ی
              مناسب خود را پیدا کنید و با اطمینان معامله کنید.
            </p>
            <div className={styles.socials}>
              <a
                href={CONTACT.social.instagram}
                aria-label="اینستاگرام"
                target="_blank"
                rel="noopener noreferrer"
              >
                <InstagramIcon size={17} />
              </a>
              <a
                href={CONTACT.social.telegram}
                aria-label="تلگرام"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Send size={17} aria-hidden="true" />
              </a>
              <a
                href={CONTACT.social.linkedin}
                aria-label="لینکدین"
                target="_blank"
                rel="noopener noreferrer"
              >
                <LinkedinIcon size={17} />
              </a>
            </div>
          </div>

          <div className={styles.footerCol}>
            <h4>دسترسی سریع</h4>
            <ul>
              {NAV_ITEMS.slice(1).map((item) => (
                <li key={item.key}>
                  <Link href={item.href}>
                    <ChevronLeft size={15} aria-hidden="true" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.footerCol}>
            <h4>املاک محبوب</h4>
            <ul>
              {popular.map((property) => (
                <li key={property.id}>
                  <Link href={`/properties/${property.slug}`}>
                    <ChevronLeft size={15} aria-hidden="true" />
                    {property.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.footerCol}>
            <h4>تماس با شاهین</h4>
            <ul>
              <li>
                <a href={telLink(CONTACT.phone)}>
                  <Phone size={15} aria-hidden="true" />
                  <span>{CONTACT.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a href={waLink(CONTACT.mobile, waText)} target="_blank" rel="noopener noreferrer">
                  <MessageCircle size={15} aria-hidden="true" />
                  <span>{CONTACT.mobileDisplay}</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${CONTACT.email}`}>
                  <Mail size={15} aria-hidden="true" />
                  <span>{CONTACT.email}</span>
                </a>
              </li>
              <li>
                <span>
                  <MapPin size={15} aria-hidden="true" />
                  <span>{CONTACT.address}</span>
                </span>
              </li>
              <li>
                <span>
                  <Clock size={15} aria-hidden="true" />
                  <span>{CONTACT.hours}</span>
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.footerBottom}>
          <span>© ۱۴۰۵ املاک شاهین. تمامی حقوق محفوظ است.</span>
          <span className={styles.footerNote}>
            اطلاعات و قیمت‌های نمایش‌داده‌شده نمونه هستند و ممکن است تغییر کنند.
          </span>
          <a href="#main" className={styles.toTop} aria-label="بازگشت به بالای صفحه">
            <ArrowUp size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
