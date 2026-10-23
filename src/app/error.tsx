'use client';

import * as React from 'react';
import Link from 'next/link';
import { AlertCircle, RotateCcw, Home, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  React.useEffect(() => {
    // Log sanitized error
    console.error('[Web Error Boundary caught]:', error);
  }, [error]);

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center p-6 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-red-50 text-red-600 mb-4">
        <AlertCircle className="h-8 w-8" aria-hidden="true" />
      </div>

      <h1 className="text-2xl font-bold text-text-primary mb-2">
        Something unexpected happened
      </h1>
      <p className="text-sm text-text-secondary max-w-md mb-6 leading-relaxed">
        We encountered a temporary issue while loading this celebration page. Please try again or reach out to our team directly.
      </p>

      {error.digest && (
        <p className="font-mono text-[10px] text-text-muted bg-surface-muted px-2.5 py-1 rounded mb-6 border border-border">
          Error Reference: {error.digest}
        </p>
      )}

      <div className="flex flex-wrap items-center justify-center gap-3">
        <Button onClick={() => reset()} className="flex items-center gap-2">
          <RotateCcw className="h-4 w-4" />
          Try Again
        </Button>
        <Button variant="outline" asChild>
          <Link href="/">
            <Home className="h-4 w-4" />
            Return Home
          </Link>
        </Button>
      </div>
    </div>
  );
}
