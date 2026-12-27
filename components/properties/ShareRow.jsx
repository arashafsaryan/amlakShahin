'use client';

import { useEffect, useState } from 'react';
import { Copy, MessageCircle, Send } from 'lucide-react';
import { useToast } from '@/hooks/useToast';
import styles from './ShareRow.module.css';

export default function ShareRow({ title }) {
  const [url, setUrl] = useState('');
  const showToast = useToast();

  useEffect(() => {
    setUrl(window.location.href);
  }, []);

  function currentUrl() {
    return url || window.location.href;
  }

  async function copyLink() {
    const link = currentUrl();
    try {
      if (!navigator.clipboard || !navigator.clipboard.writeText) {
        throw new Error('Clipboard API is not available');
      }
      await navigator.clipboard.writeText(link);
      showToast('لینک ملک کپی شد.');
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = link;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        showToast('لینک ملک کپی شد.');
      } catch {
        showToast('کپی لینک انجام نشد. لطفاً آدرس صفحه را از نوار مرورگر کپی کنید.');
      }
      document.body.removeChild(textarea);
    }
  }

  function openShare(network) {
    const link = currentUrl();
    const text = `${title} | املاک شاهین`;
    const shareUrl =
      network === 'whatsapp'
        ? `https://wa.me/?text=${encodeURIComponent(`${text}\n${link}`)}`
        : `https://t.me/share/url?url=${encodeURIComponent(link)}&text=${encodeURIComponent(text)}`;
    window.open(shareUrl, '_blank', 'noopener,noreferrer');
  }

  return (
    <div className={styles.shareRow}>
      <button type="button" className="btn btn-ghost btn-sm" onClick={copyLink}>
        <Copy size={15} aria-hidden="true" />
        کپی لینک
      </button>
      <button
        type="button"
        className="btn btn-ghost btn-sm"
        onClick={() => openShare('whatsapp')}
      >
        <MessageCircle size={15} aria-hidden="true" />
        واتساپ
      </button>
      <button
        type="button"
        className="btn btn-ghost btn-sm"
        onClick={() => openShare('telegram')}
      >
        <Send size={15} aria-hidden="true" />
        تلگرام
      </button>
    </div>
  );
}
