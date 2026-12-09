// Root-layout metadata. This doubles as the homepage metadata (the homepage is
// `/`, whose canonical resolves to the site root) and as the fallback for any
// route that does not export its own `metadata`.
//
// Copy source: "Realty Canvas - SEO, AEO and GEO Implementation Pack"
// (9 December 2026), section A row 1. Supersedes the 1 December 2026 brief.
// Claims such as "RERA-verified", "best prices" and "100% verified" stay out:
// both documents forbid publishing them without a documented process.
const HOME_TITLE = 'Real Estate Consultant in Gurgaon | Realty Canvas';
const HOME_DESCRIPTION =
  'Compare residential and commercial projects in Gurgaon with Realty Canvas. Get project details, RERA information, location guidance and advisor support.';

export const LAYOUT_METADATA = {
  metadataBase: new URL('https://www.realtycanvas.in'),
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  alternates: { canonical: './' },
  openGraph: {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    url: 'https://www.realtycanvas.in',
    siteName: 'Realty Canvas',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: 'https://www.realtycanvas.in/logo.webp',
        width: 1200,
        height: 630,
        alt: 'Realty Canvas - real estate advisory and property discovery in Gurgaon',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: ['https://www.realtycanvas.in/logo.webp'],
  },
};
