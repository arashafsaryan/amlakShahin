import Link from 'next/link';
import { PhoneCall, Search, Sparkles } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import Bubbles from '@/components/ui/Bubbles';
import { CONTACT } from '@/lib/data';
import { telLink } from '@/lib/format';
import styles from './CtaBand.module.css';

export default function CtaBand() {
  return (
    <section className={`section ${styles.cta}`} aria-labelledby="cta-title">
      <div className="container">
        <Reveal>
          <div className={styles.ctaBand}>
            <Bubbles tone="dark" count={4} />
            <span className={styles.ringOne} aria-hidden="true" />
            <span className={styles.ringTwo} aria-hidden="true" />
            <div className={styles.ctaInner}>
              <span className={styles.tag}>
                <Sparkles size={14} aria-hidden="true" />
                مشاوره‌ی اولیه رایگان است
              </span>
              <h2 id="cta-title">آماده‌ای ملک بعدی‌ات را پیدا کنی؟</h2>
              <p>
                همین حالا جستجو را شروع کن یا مستقیم با شاهین تماس بگیر؛ در کنار تو هستم
                تا بهترین تصمیم ملکی‌ات را با آرامش بگیرد.
              </p>
              <div className={styles.ctaActions}>
                <Link href="/properties" className="btn btn-orange">
                  <Search size={18} aria-hidden="true" />
                  جستجوی املاک
                </Link>
                <a href={telLink(CONTACT.phone)} className="btn btn-glass">
                  <PhoneCall size={18} aria-hidden="true" />
                  {CONTACT.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
