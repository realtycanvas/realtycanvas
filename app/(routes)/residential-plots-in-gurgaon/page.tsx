import { Metadata } from 'next';
import Breadcrumb from '@/components/ui/breadcrumb';
import PlotsGuideClient from './plots-guide-client';

// "Verified listings" removed per the SEO brief: it forbids claiming
// verification without a repeatable verification process and evidence.
export const metadata: Metadata = {
  title: 'Residential Plots in Gurgaon | Sector Maps & Locations | Realty Canvas',
  description:
    'Explore residential plot locations in Gurgaon by sector, including DLF Phases, Sushant Lok, South City, Emaar Emerald Hills and Nirvana Country, with buyer guidance from Realty Canvas.',
  keywords: ['residential plots Gurgaon', 'plots for sale Gurgaon', 'residential plot investment Gurgaon'],
  alternates: {
    canonical: 'https://www.realtycanvas.in/residential-plots-in-gurgaon',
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
