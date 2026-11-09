import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Staff Login | Haniis Creations',
  description: 'Internal operations and management login.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function LoginLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
