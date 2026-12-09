import { Metadata } from 'next';
import Breadcrumb from '@/components/ui/breadcrumb';
import PlotsGuideClient from './plots-guide-client';

// Copy source: "Realty Canvas - SEO, AEO and GEO Implementation Pack"
// (9 December 2026), section A row 3.
const PLOTS_URL = 'https://www.realtycanvas.in/residential-plots-in-gurgaon';
const PLOTS_TITLE = 'Residential Plots in Gurgaon | Sector Maps & Locations';
const PLOTS_DESCRIPTION =
  'Explore residential plots in Gurgaon with sector maps for DLF Phases, Sushant Lok, South City, Emaar Emerald Hills and more. Compare locations and enquire.';

export const metadata: Metadata = {
  title: PLOTS_TITLE,
  description: PLOTS_DESCRIPTION,
  keywords: ['residential plots Gurgaon', 'plots for sale Gurgaon', 'residential plot investment Gurgaon'],
  alternates: {
    canonical: PLOTS_URL,
  },
  // Without its own openGraph block this page inherited the root layout's,
  // so og:url pointed at the homepage and og:title carried the homepage copy.
  openGraph: {
    title: PLOTS_TITLE,
    description: PLOTS_DESCRIPTION,
    url: PLOTS_URL,
    siteName: 'Realty Canvas',
    locale: 'en_IN',
    type: 'website',
  },
};

export default function ResidentialPlotsGurgaon() {
  return (
    <div className="min-h-screen bg-white pt-20">
      <Breadcrumb items={[{ label: 'Residential Plots in Gurgaon' }]} />
      <PlotsGuideClient />
    </div>
  );
}
