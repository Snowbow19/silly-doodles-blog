'use client';
import { useEffect } from 'react';

interface ToastProps {
  message: string;
  type?: 'success' | 'info' | 'error';
  onClose: () => void;
  duration?: number;
}

export default function Toast({ message, type = 'success', onClose, duration = 3000 }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [onClose, duration]);

  const bgClasses = {
    success: 'bg-green-600 text-white',
    info: 'bg-secondary text-on-secondary',
    error: 'bg-error text-on-error',
  };

  const icons = {
    success: 'check_circle',
    info: 'info',
    error: 'error',
  };

  return (
    <div className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-lg brutal-shadow font-body font-semibold flex items-center gap-2 animate-slide-up ${bgClasses[type]}`}>
      <span className="material-symbols-outlined text-xl">{icons[type]}</span>
      {message}
    </div>
  );
}
