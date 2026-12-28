'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Building2, Handshake, Home, Lightbulb, PhoneCall } from 'lucide-react';
import styles from './BottomNav.module.css';

const ITEMS = [
  { href: '/', label: 'خانه', Icon: Home },
  { href: '/properties', label: 'املاک', Icon: Building2 },
  { href: '/services', label: 'خدمات', Icon: Handshake },
  { href: '/about', label: 'درباره', Icon: Lightbulb },
  { href: '/contact', label: 'تماس', Icon: PhoneCall }
];

function isActivePath(pathname, href) {
  if (href === '/') return pathname === '/';
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function BottomNav() {
  const pathname = usePathname() || '/';

  return (
    <nav className={styles.dock} aria-label="ناوبری شناور">
      <div className={styles.dockInner}>
        {ITEMS.map(({ href, label, Icon }) => {
          const active = isActivePath(pathname, href);
          return (
            <Link
              key={href}
              href={href}
              className={`${styles.item} ${active ? styles.active : ''}`}
              aria-current={active ? 'page' : undefined}
            >
              <span className={styles.iconWrap}>
                <Icon size={19} aria-hidden="true" />
              </span>
              <span className={styles.label}>{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
