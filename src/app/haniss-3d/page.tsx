import type { Metadata } from 'next';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { Haniss3DExperience } from '@/components/threeui/haniss-3d-experience';
import { COMPANY_INFO } from '@/lib/config/company';
import { HANISS_3D_ASSETS } from '@/lib/config/haniss-3d-assets';

export const metadata: Metadata = {
  title: 'Haniis Creations — Your Dream Celebration, Our Creation',
  description:
    'Plan your celebration with Haniis Creations. Explore designer fashion, beauty, event management, venues, catering and entertainment in Hyderabad.',
  alternates: { canonical: '/haniss-3d' },
  icons: { icon: '/logo-square.png', shortcut: '/logo-square.png' },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: '/haniss-3d',
    siteName: COMPANY_INFO.name,
    title: 'Haniis Creations — Your Dream Celebration, Our Creation',
    description:
      'A thoughtful, one-stop celebration experience from Haniis Creations, Hyderabad.',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: COMPANY_INFO.name }],
  },
};

function escapeHtml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function renderImage(src: string | null, alt: string) {
  if (!src) {
    return '<div class="haniss-photo-placeholder" role="img" aria-label="Celebration image placeholder"></div>';
  }
  return `<img src="${escapeHtml(src)}" alt="${escapeHtml(alt)}" width="1200" height="900" loading="lazy" decoding="async">`;
}

function buildDocument() {
  const sourcePath = path.join(
    process.cwd(),
    'public',
    'landing-pages',
    'haniss-3d',
    'index.html'
  );
  const source = readFileSync(sourcePath, 'utf8');
  const phoneLink = (phone: string) => phone.replace(/[^\d+]/g, '');
  const replacements: Record<string, string> = {
    '@@COMPANY_NAME@@': escapeHtml(COMPANY_INFO.name),
    '@@TAGLINE@@': escapeHtml('One Stop Solutions for Every Celebration'),
    '@@PRIMARY_PHONE@@': escapeHtml(COMPANY_INFO.contact.primaryPhone),
    '@@PRIMARY_PHONE_LINK@@': escapeHtml(phoneLink(COMPANY_INFO.contact.primaryPhone)),
    '@@SECONDARY_PHONE@@': escapeHtml(COMPANY_INFO.contact.secondaryPhone),
    '@@SECONDARY_PHONE_LINK@@': escapeHtml(phoneLink(COMPANY_INFO.contact.secondaryPhone)),
    '@@COMPANY_EMAIL@@': escapeHtml(COMPANY_INFO.contact.email),
    '@@COMPANY_ADDRESS@@': escapeHtml(COMPANY_INFO.address.formatted),
    '@@INSTAGRAM_URL@@': escapeHtml(COMPANY_INFO.socialLinks.instagram),
    '@@FACEBOOK_URL@@': escapeHtml(COMPANY_INFO.socialLinks.facebook),
    '@@YOUTUBE_URL@@': escapeHtml(COMPANY_INFO.socialLinks.youtube),
    '@@HERO_IMAGE@@': escapeHtml(HANISS_3D_ASSETS.hero),
    '@@ABOUT_IMAGE@@': renderImage(HANISS_3D_ASSETS.about, 'Illustrative celebration styling'),
    '@@DESIGNER_IMAGE@@': renderImage(HANISS_3D_ASSETS.services.designerStudio, 'Illustrative designer studio'),
    '@@MAKEUP_IMAGE@@': renderImage(HANISS_3D_ASSETS.services.makeupBeauty, 'Illustrative bridal beauty styling'),
    '@@EVENTS_IMAGE@@': renderImage(HANISS_3D_ASSETS.services.eventManagement, 'Illustrative event coordination'),
    '@@VENUES_IMAGE@@': renderImage(HANISS_3D_ASSETS.services.venuesDecor, 'Illustrative celebration decor'),
    '@@CATERING_IMAGE@@': renderImage(HANISS_3D_ASSETS.services.catering, 'Illustrative event venue setup'),
    '@@PHOTO_IMAGE@@': renderImage(HANISS_3D_ASSETS.services.photography, 'Illustrative event photography'),
    '@@ENTERTAINMENT_IMAGE@@': renderImage(HANISS_3D_ASSETS.services.entertainment, 'Illustrative event entertainment'),
    '@@GAMES_IMAGE@@': renderImage(HANISS_3D_ASSETS.services.gamesActivities, 'Illustrative children’s activity'),
  };
  return Object.entries(replacements).reduce(
    (document, [token, replacement]) => document.replaceAll(token, replacement),
    source
  );
}

export default function Haniss3DPage() {
  return <Haniss3DExperience srcDoc={buildDocument()} />;
}
