import Link from 'next/link';
import { PhoneCall, Search } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import styles from './CtaBand.module.css';

export default function CtaBand() {
  return (
    <section className="section" aria-labelledby="cta-title">
      <div className="container">
        <Reveal>
          <div className={styles.ctaBand}>
            <h2 id="cta-title">آماده‌اید ملک بعدی خود را پیدا کنید؟</h2>
            <p>
              همین حالا جستجو را شروع کنید یا برای دریافت مشاوره‌ی رایگان با کارشناسان
              شاهین تماس بگیرید.
            </p>
            <div className={styles.ctaActions}>
              <Link href="/properties" className="btn btn-orange">
                <Search size={18} aria-hidden="true" />
                جستجوی املاک
              </Link>
              <Link href="/contact" className="btn btn-glass">
                <PhoneCall size={18} aria-hidden="true" />
                تماس با مشاوران
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
