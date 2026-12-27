'use client';

import { useContext } from 'react';
import { ToastContext } from '@/components/ui/ToastProvider';

export function useToast() {
  const context = useContext(ToastContext);
  return context ? context.showToast : () => {};
}
