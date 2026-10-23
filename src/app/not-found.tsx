import Link from 'next/link';
import { Home, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <section className="flex flex-col items-center justify-center py-24 px-4 text-center min-h-[60vh]">
      <p className="text-8xl font-bold text-haniis-200 mb-2">404</p>
      <h1 className="text-2xl sm:text-3xl font-bold text-text-primary mb-3">
        Page Not Found
      </h1>
      <p className="text-base text-text-secondary mb-8 max-w-md">
        The page you&apos;re looking for doesn&apos;t exist. Perhaps you were looking for a specific celebration or service?
      </p>
      <div className="flex flex-col sm:flex-row gap-3">
        <Button asChild>
          <Link href="/">
            <Home className="h-4 w-4" />
            Go Home
          </Link>
        </Button>
        <Button variant="outline" asChild>
          <Link href="/celebrations">
            <Search className="h-4 w-4" />
            Browse Celebrations
          </Link>
        </Button>
      </div>
    </section>
  );
}
