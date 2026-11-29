'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { getApiDocsCatalog } from '@/api/api-docs';
import type { ApiDocsCatalog } from '@/api/api-docs';
import { ApiDocsContent } from '../api-docs-content';

/**
 * API reference page — fetches catalog from Express directly.
 */
export const ApiDocsPage = () => {
  const [catalog, setCatalog] = useState<ApiDocsCatalog | null>(null);
  const [status, setStatus] = useState<'loading' | 'error' | 'ready'>('loading');

  useEffect(() => {
    void getApiDocsCatalog().then((data) => {
      if (data) {
        setCatalog(data);
        setStatus('ready');
      } else {
        setStatus('error');
      }
    });
  }, []);

  return (
    <div className={styles.wrap}>
      <header className={styles.header}>
        <Link href="/" className={styles.homeLink}>
          ← My Fundraise
        </Link>
      </header>
      <main className={styles.main}>
        {status === 'loading' ? <p className={styles.muted}>Loading API reference…</p> : null}
        {status === 'error' ? (
          <p className={styles.error}>
            Could not load API catalog. Start Express on port 3019 and set
            NEXT_PUBLIC_SERVER_URL in .env.local.
          </p>
        ) : null}
        {catalog ? <ApiDocsContent catalog={catalog} /> : null}
      </main>
    </div>
  );
};

const styles = {
  wrap: `min-h-screen bg-background text-foreground`,
  header: `border-b border-border px-5 sm:px-8 py-4`,
  homeLink: `text-sm text-muted-foreground hover:text-foreground`,
  main: `mx-auto max-w-7xl px-5 sm:px-8 py-10`,
  muted: `text-sm text-muted-foreground`,
  error: `text-sm text-red-600`,
};
