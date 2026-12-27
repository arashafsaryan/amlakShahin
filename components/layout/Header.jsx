'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, Phone } from 'lucide-react';
import Brand from './Brand';
import MobileMenu from './MobileMenu';
import { CONTACT, NAV_ITEMS } from '@/lib/data';
import { telLink } from '@/lib/format';
import { useScrolled } from '@/hooks/useScrolled';
import styles from './Header.module.css';

function isActivePath(pathname, href) {
  if (href === '/') return pathname === '/';
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Header() {
  const pathname = usePathname();
  const scrolled = useScrolled(10);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <>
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
            <a href={telLink(CONTACT.phone)} className={`btn btn-ghost ${styles.btnPhone}`}>
              <Phone size={18} aria-hidden="true" />
              <span>{CONTACT.phoneDisplay}</span>
            </a>
            <Link href="/contact" className={`btn btn-primary ${styles.btnCta}`}>
              درخواست مشاوره
            </Link>
            <button
              type="button"
              id="menuToggle"
              className={styles.menuToggle}
              aria-label={menuOpen ? 'بستن منو' : 'باز کردن منو'}
              aria-expanded={menuOpen}
              aria-controls="mobileMenuRoot"
              onClick={() => setMenuOpen((open) => !open)}
            >
              <Menu size={22} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        open={menuOpen}
        pathname={pathname}
        onClose={() => setMenuOpen(false)}
      />
    </>
  );
}
