'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { PhoneCall, Sparkles } from 'lucide-react';
import Brand from './Brand';
import { CONTACT, NAV_ITEMS } from '@/lib/data';
import { telLink } from '@/lib/format';
import { useScrolled } from '@/hooks/useScrolled';
import styles from './Header.module.css';

function isActivePath(pathname, href) {
  if (href === '/') return pathname === '/';
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Header() {
  const pathname = usePathname() || '/';
  const scrolled = useScrolled(12);

  return (
    <header className={`${styles.siteHeader} ${scrolled ? styles.scrolled : ''}`}>
      <div className={`container ${styles.headerInner}`}>
        <Brand />

        <nav className={styles.nav} aria-label="ناوبری اصلی">
          {NAV_ITEMS.map((item) => {
            const active = isActivePath(pathname, item.href);
            return (
              <Link
                key={item.key}
                href={item.href}
                className={active ? styles.active : undefined}
                aria-current={active ? 'page' : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className={styles.headerActions}>
          <a href={telLink(CONTACT.phone)} className={styles.phone}>
            <PhoneCall size={18} aria-hidden="true" />
            <span>
              <small>تماس مستقیم</small>
              {CONTACT.phoneDisplay}
            </span>
          </a>
          <Link href="/contact" className={`btn btn-primary btn-sm ${styles.btnCta}`}>
            <Sparkles size={15} aria-hidden="true" />
            مشاوره رایگان
          </Link>
          <a
            href={telLink(CONTACT.phone)}
            className={styles.callBtn}
            aria-label="تماس تلفنی با املاک شاهین"
          >
            <PhoneCall size={19} aria-hidden="true" />
          </a>
        </div>
      </div>
    </header>
  );
}
