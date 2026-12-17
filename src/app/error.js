'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import ErrorScreen from '@/app/components/ui/ErrorScreen';

// Shown when something crashes while loading or rendering a page.
// Next.js passes `reset`, which retries rendering the page.
export default function Error({ error, reset }) {
  const headingRef = useRef(null);

  useEffect(() => {
    console.error(error);
    // This page replaces the content without a navigation, so screen readers
    // wouldn't otherwise notice. Moving focus to the heading reads it out.
    headingRef.current?.focus();
  }, [error]);

  return (
    <ErrorScreen
      eyebrow="Something Went Wrong"
      headingRef={headingRef}
      title={
        <>
          <span className="outline">Hit the</span>
          <br />
          <em>First Tree</em>
        </>
      }
      message="Something broke on our end while loading this page. Give it another throw, and if it keeps happening, let us know."
    >
      <button type="button" className="btn-primary" onClick={() => reset()}>
        Try Again
      </button>
      <Link href="/" className="btn-secondary">
        Back to Home
      </Link>
      <Link href="/contact" className="btn-secondary">
        Contact Us
      </Link>
    </ErrorScreen>
  );
}
