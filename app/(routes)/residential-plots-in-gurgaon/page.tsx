import { Metadata } from 'next';
import Breadcrumb from '@/components/ui/breadcrumb';
import PlotsGuideClient from './plots-guide-client';

// "Verified listings" removed per the SEO brief: it forbids claiming
// verification without a repeatable verification process and evidence.
export const metadata: Metadata = {
  title: 'Residential Plots in Gurgaon | Realty Canvas',
  // The brief supplies no description for this page, so the original wording is
  // kept with only the banned "verified listings" claim removed. The content team
  // is to supply a replacement.
  description:
    'Explore sector maps and premium residential plot locations in Gurgaon 2026. DLF Phases, Sushant Lok, South City, Emaar Emerald Hills, Nirvana Country and more.',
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
