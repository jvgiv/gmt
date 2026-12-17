import Link from 'next/link';
import ErrorScreen from '@/app/components/ui/ErrorScreen';

// Shown for any URL that doesn't match a page (404).
export const metadata = {
  title: 'Page Not Found',
};

export default function NotFound() {
  return (
    <ErrorScreen
      code="404"
      eyebrow="Error 404 · Out of Bounds"
      title={
        <>
          <span className="outline">Out of</span>
          <br />
          <em>Bounds</em>
        </>
      }
      message="This page landed OB. It may have moved, or the link may be off the fairway. Take your stroke and re-tee from one of these instead."
    >
      <Link href="/" className="btn-primary">
        Back to Home
      </Link>
      <Link href="/events" className="btn-secondary">
        View Events
      </Link>
      <Link href="/videos" className="btn-secondary">
        Watch Videos
      </Link>
    </ErrorScreen>
  );
}
