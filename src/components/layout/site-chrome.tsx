'use client';

import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
import { CurtainIntro } from '@/components/layout/curtain-intro';

type SiteChromeProps = {
  children: ReactNode;
  header: ReactNode;
  footer: ReactNode;
  whatsapp: ReactNode;
};

export function SiteChrome({
  children,
  header,
  footer,
  whatsapp,
}: SiteChromeProps) {
  const pathname = usePathname();
  const isFullPageLanding = pathname === '/haniss-3d';
  const isRestrictedPage =
    pathname.startsWith('/admin') || pathname.startsWith('/login');

  return (
    <>
      {!isRestrictedPage && <CurtainIntro />}
      {!isFullPageLanding && header}
      <main id="main-content" className="flex-1">
        {children}
      </main>
      {!isFullPageLanding && footer}
      {!isFullPageLanding && whatsapp}
    </>
  );
}
