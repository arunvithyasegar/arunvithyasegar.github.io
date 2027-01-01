'use client';

import { useEffect, useState } from 'react';
import profile from '@/data/profile.json';

export default function CopyEmail() {
  const [message, setMessage] = useState('');
  useEffect(() => {
    if (!message) return;
    const handle = window.setTimeout(() => setMessage(''), 3500);
    return () => window.clearTimeout(handle);
  }, [message]);
  return (
    <button
      type="button"
      className="copy-email"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(profile.email);
          setMessage('Copied!');
        } catch {
          setMessage('Select the address to copy it');
        }
      }}
    >
      <span aria-live="polite">{message || 'Copy email'}</span>
    </button>
  );
}
