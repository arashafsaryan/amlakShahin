import Link from 'next/link';
import { Home } from 'lucide-react';
import EmptyState from '@/components/ui/EmptyState';
import styles from './not-found.module.css';

export const metadata = {
  title: 'صفحه پیدا نشد'
};

export default function NotFound() {
  return (
    <div className={`container ${styles.wrap}`}>
      <span className={styles.ghost} aria-hidden="true">
        ۴۰۴
      </span>
      <div className={styles.inner}>
        <EmptyState
          level={1}
          icon={<Home size={30} aria-hidden="true" />}
          title="صفحه‌ای که دنبال آن هستید پیدا نشد"
          text="ممکن است آدرس تغییر کرده باشد یا ملک مورد نظر حذف شده باشد. از طریق دکمه‌های زیر ادامه دهید."
        >
          <Link href="/" className="btn btn-primary">
            بازگشت به صفحه‌ی اصلی
          </Link>
          <Link href="/properties" className="btn btn-ghost">
            مشاهده‌ی املاک
          </Link>
        </EmptyState>
      </div>
    </div>
  );
}
