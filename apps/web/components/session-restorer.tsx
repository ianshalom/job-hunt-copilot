'use client';

import { useEffect } from 'react';
import { restoreSession } from '@/lib/auth';

export function SessionRestorer() {
  useEffect(() => {
    void restoreSession();
  }, []);
  return null;
}
