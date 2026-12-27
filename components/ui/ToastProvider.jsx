'use client';

import { createContext, useCallback, useEffect, useRef, useState } from 'react';
import styles from './ToastProvider.module.css';

export const ToastContext = createContext(null);

export default function ToastProvider({ children }) {
  const [message, setMessage] = useState('');
  const [visible, setVisible] = useState(false);
  const timerRef = useRef(null);

  const showToast = useCallback((nextMessage) => {
    if (!nextMessage) return;
    setMessage(nextMessage);
    setVisible(true);
    window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setVisible(false), 3400);
  }, []);

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div
        className={`${styles.toast} ${visible ? styles.show : ''}`}
        role="status"
        aria-live="polite"
      >
        {message}
      </div>
    </ToastContext.Provider>
  );
}
