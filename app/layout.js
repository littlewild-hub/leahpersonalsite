import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { Cormorant_Garamond, Manrope } from 'next/font/google';
import { socialImage, twitterImage } from '../lib/site-metadata';
import './globals.css';
import './hero-overrides.css';
import './practice-icons.css';
import './hero-sizing.css';
import './about.css';
import './about-refinements.css';
import './design-refresh.css';
import './folio.css';

const displayFont = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-display',
});

const sansFont = Manrope({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans',
});

const siteUrl = 'https://www.leahbuzek.com';

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Leah Buzek — for the love of our neighbors',
    template: '%s',
  },
  description:
    "Leah Buzek is an Ohio program strategist and founder of IncuBrighter. Explore her research on caregiving, public service projects, essays and talks.",
  authors: [{ name: 'Leah Buzek', url: siteUrl }],
  creator: 'Leah Buzek',
  publisher: 'Leah Buzek',
  keywords: [
    'Leah Buzek',
    'relational ethics',
    'caregiver trauma',
    'TRACEs',
    'Experts by Experience',
    'EPIC framework',
    'civic infrastructure',
    'systems design',
    'public service',
    'public service speaker',
    'advocacy keynote speaker',
    'caregiver trauma speaker',
    'policy design',
  ],
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  openGraph: {
    title: 'Leah Buzek — for the love of our neighbors',
    description:
      'Leah Buzek is an Ohio program strategist and founder of IncuBrighter. Explore her research on caregiving, public service projects, essays and talks.',
    type: 'website',
    url: siteUrl,
    siteName: 'Leah Buzek — Public Portfolio',
    images: [socialImage],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Leah Buzek — for the love of our neighbors',
    description:
      'Leah Buzek is an Ohio program strategist and founder of IncuBrighter. Explore her research on caregiving, public service projects, essays and talks.',
    images: [twitterImage],
  },
};

export const viewport = {
  themeColor: '#061629',
  width: 'device-width',
  initialScale: 1,
};

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${siteUrl}/#person`,
      name: 'Leah Buzek',
      url: siteUrl,
      jobTitle: 'Program strategist and systems designer',
      description:
        'Leah Buzek is an Ohio program strategist and founder of IncuBrighter. Explore her research on caregiving, public service projects, essays and talks.',
      knowsAbout: [
        'Relational ethics',
        'Caregiver trauma',
        'Child-to-parent violence',
        'Experts by Experience',
        'Participatory design',
        'Civic infrastructure',
        'Systems design',
        'Public service',
        'Policy design',
      ],
      sameAs: [
        'https://medium.com/@progresswithpurpose',
        'https://substack.com/@coordinatesmayvary',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      url: siteUrl,
      name: 'Leah Buzek — Public Portfolio',
      description:
        'Leah Buzek is an Ohio program strategist and founder of IncuBrighter. Explore her research on caregiving, public service projects, essays and talks.',
      author: { '@id': `${siteUrl}/#person` },
      publisher: { '@id': `${siteUrl}/#person` },
      inLanguage: 'en-US',
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${displayFont.variable} ${sansFont.variable}`}>
      <body>
        <a className="skip-link" href="#main-content">Skip to main content</a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
