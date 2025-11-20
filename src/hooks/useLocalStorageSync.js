import { useEffect } from 'react';

/**
 * Simple hook that triggers a storage event to notify other tabs/components.
 * Use when you update localStorage manually and want to sync.
 */
export default function useLocalStorageSync() {
  useEffect(() => {
    const handler = () => window.dispatchEvent(new Event('storage'));
    window.addEventListener('storage', handler);
    return () => window.removeEventListener('storage', handler);
  }, []);
}
