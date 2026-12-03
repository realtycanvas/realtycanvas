import type { Metadata } from 'next';
import JsonLd from '@/components/common/JsonLd';
import Breadcrumb from '@/components/ui/breadcrumb';
import AboutHero from '@/components/common/about/about-hero';
import AboutStory from '@/components/common/about/about-story';
import AboutMission from '@/components/common/about/about-mission';
import AboutContact from '@/components/common/about/about-contact';

export const metadata: Metadata = {
  title: 'About Realty Canvas | Gurgaon Real Estate Advisory',
  description:
    'Learn about Realty Canvas, a Gurgaon real estate advisory helping buyers explore residential and commercial property with local insights and clear guidance.',
  keywords: [
    'real estate advisory company in Gurgaon',
    'Gurgaon property consultant',
    'real estate company Gurugram',
    'property advisory services',
    'Realty Canvas Gurgaon',
  ],
  openGraph: {
    title: 'About Realty Canvas | Gurgaon Real Estate Advisory',
    description:
      'Learn about Realty Canvas, a Gurgaon real estate advisory helping buyers explore residential and commercial property with local insights and clear guidance.',
    type: 'website',
    url: (process.env.NEXT_PUBLIC_BASE_URL || 'https://www.realtycanvas.in') + '/about',
    siteName: 'Realty Canvas',
  },
  alternates: { canonical: (process.env.NEXT_PUBLIC_BASE_URL || 'https://www.realtycanvas.in') + '/about' },
  twitter: {
    card: 'summary_large_image',
    title: 'About Realty Canvas | Gurgaon Real Estate Advisory',
    description:
      'Learn about Realty Canvas, a Gurgaon real estate advisory helping buyers explore residential and commercial property with local insights and clear guidance.',
  },
  robots: { index: true, follow: true },
};

export default function AboutPage() {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://www.realtycanvas.in';
  return (
    <main className="min-h-screen bg-white dark:bg-gray-900 pt-20">
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'AboutPage',
          url: `${baseUrl}/about`,
          name: 'About Realty Canvas',
          isPartOf: {
            '@type': 'WebSite',
            url: baseUrl,
          },
        }}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl },
            { '@type': 'ListItem', position: 2, name: 'About', item: `${baseUrl}/about` },
          ],
        }}
      />
      <Breadcrumb items={[{ label: 'About' }]} />
      <AboutHero />
      <AboutStory />
      <AboutMission />
      <AboutContact />
    </main>
  );
}
