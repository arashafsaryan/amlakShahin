'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { ChevronLeft, MessageCircle, Phone, X } from 'lucide-react';
import { CONTACT, NAV_ITEMS } from '@/lib/data';
import { telLink, waLink } from '@/lib/format';
import { useLockBodyScroll } from '@/hooks/useLockBodyScroll';
import styles from './MobileMenu.module.css';

function isActivePath(pathname, href) {
  if (href === '/') return pathname === '/';
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function MobileMenu({ open, pathname, onClose }) {
  const closeButtonRef = useRef(null);
  const wasOpenRef = useRef(false);

  useLockBodyScroll(open);

  useEffect(() => {
    if (open) {
      wasOpenRef.current = true;
      const focusTimer = window.setTimeout(() => closeButtonRef.current?.focus(), 120);
      return () => window.clearTimeout(focusTimer);
    }
    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      document.getElementById('menuToggle')?.focus({ preventScroll: true });
    }
    return undefined;
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  return (
    <div
      id="mobileMenuRoot"
      className={`${styles.mmRoot} ${open ? styles.open : ''}`}
      aria-hidden={!open}
    >
      <div className={styles.mmBackdrop} onClick={onClose} aria-hidden="true" />
      <div
        className={styles.mmPanel}
        role="dialog"
        aria-modal="true"
        aria-label="منوی موبایل"
      >
        <div className={styles.mmHead}>
          <strong>منوی املاک شاهین</strong>
          <button
            type="button"
            ref={closeButtonRef}
            className={styles.mmClose}
            onClick={onClose}
            aria-label="بستن منو"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <nav className={styles.mmNav} aria-label="ناوبری موبایل">
          {NAV_ITEMS.map((item) => {
            const active = isActivePath(pathname, item.href);
            return (
              <Link
                key={item.key}
                href={item.href}
                className={active ? styles.active : undefined}
                aria-current={active ? 'page' : undefined}
                onClick={onClose}
                tabIndex={open ? 0 : -1}
              >
                <span>{item.label}</span>
                <ChevronLeft size={16} aria-hidden="true" />
              </Link>
            );
          })}
        </nav>

        <div className={styles.mmFoot}>
          <a
            className="btn btn-primary btn-block"
            href={telLink(CONTACT.phone)}
            tabIndex={open ? 0 : -1}
          >
            <Phone size={18} aria-hidden="true" />
            {CONTACT.phoneDisplay}
          </a>
          <a
            className="btn btn-ghost btn-block"
            href={waLink(CONTACT.mobile, 'سلام، برای مشاوره املاک تماس می‌گیرم.')}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={open ? 0 : -1}
          >
            <MessageCircle size={18} aria-hidden="true" />
            واتساپ
          </a>
          <Link
            className="btn btn-ghost btn-block"
            href="/contact"
            onClick={onClose}
            tabIndex={open ? 0 : -1}
          >
            تماس با ما
          </Link>
        </div>
      </div>
    </div>
  );
}
