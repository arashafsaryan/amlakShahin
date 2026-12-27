'use client';

import { useEffect } from 'react';

export function useLockBodyScroll(locked) {
  useEffect(() => {
    if (!locked) return undefined;
    const body = document.body;
    const wasLocked = body.classList.contains('no-scroll');
    if (!wasLocked) body.classList.add('no-scroll');
    return () => {
      if (!wasLocked) body.classList.remove('no-scroll');
    };
  }, [locked]);
}
