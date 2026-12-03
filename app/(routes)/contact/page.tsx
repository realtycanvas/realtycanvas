import type { Metadata } from 'next';
import JsonLd from '@/components/common/JsonLd';
import Breadcrumb from '@/components/ui/breadcrumb';
import ContactPageClient from '@/components/common/contact/contact-page-client';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'https://www.realtycanvas.in';

// This page used to be a client component whose metadata lived in a sibling
// `head.tsx`. App Router dropped support for `head.tsx`, so /contact was
// serving the root layout's homepage title. Metadata now lives here, on a
// server component, and the interactive parts moved into ContactPageClient.
//
// Copy source: "Realty Canvas Page-wise SEO Content Replacement & Developer
// Brief" (1 December 2026), section 5 - Contact page.
export const metadata: Metadata = {
  title: 'Contact Realty Canvas | Property Consultant in Gurugram',
  description:
    'Contact Realty Canvas for residential and commercial property guidance in Gurugram. Call, email or visit our Sector 67 office.',
  keywords: [
    'property consultant in Gurugram',
    'real estate consultation Gurgaon',
    'property advisor near Sector 67 Gurgaon',
    'Realty Canvas contact',
  ],
  alternates: { canonical: `${BASE_URL}/contact` },
  openGraph: {
    title: 'Contact Realty Canvas | Property Consultant in Gurugram',
    description:
      'Contact Realty Canvas for residential and commercial property guidance in Gurugram. Call, email or visit our Sector 67 office.',
    type: 'website',
    url: `${BASE_URL}/contact`,
    siteName: 'Realty Canvas',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact Realty Canvas | Property Consultant in Gurugram',
    description:
      'Contact Realty Canvas for residential and commercial property guidance in Gurugram. Call, email or visit our Sector 67 office.',
  },
  robots: { index: true, follow: true },
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 pt-20">
      <Breadcrumb items={[{ label: 'Contact' }]} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'ContactPage',
          url: `${BASE_URL}/contact`,
          name: 'Contact Realty Canvas',
          isPartOf: { '@type': 'WebSite', url: BASE_URL },
        }}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'RealEstateAgent',
          '@id': `${BASE_URL}/#organization`,
          name: 'Realty Canvas',
          url: BASE_URL,
          telephone: '+919555562626',
          email: 'sales@realtycanvas.in',
          address: {
            '@type': 'PostalAddress',
            streetAddress: '1st Floor, Landmark Cyber Park, Sector 67',
            addressLocality: 'Gurugram',
            postalCode: '122102',
            addressRegion: 'Haryana',
            addressCountry: 'IN',
          },
          // These hours mirror the ones shown on the page. Confirm with the
          // business before relying on them; the SEO brief flags opening hours
          // as a fact that must be verified before markup.
          openingHoursSpecification: [
            {
              '@type': 'OpeningHoursSpecification',
              dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
              opens: '09:00',
              closes: '19:00',
            },
            { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Saturday'], opens: '10:00', closes: '18:00' },
            { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Sunday'], opens: '11:00', closes: '18:00' },
          ],
        }}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: BASE_URL },
            { '@type': 'ListItem', position: 2, name: 'Contact', item: `${BASE_URL}/contact` },
          ],
        }}
      />
      <ContactPageClient />
    </div>
  );
}
