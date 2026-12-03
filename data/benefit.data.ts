import {
  HandRaisedIcon,
  ChartBarIcon,
  CheckCircleIcon,
  BoltIcon,
  CurrencyDollarIcon,
} from '@heroicons/react/24/outline';

// Copy source: "Realty Canvas Page-wise SEO Content Replacement & Developer
// Brief" (1 December 2026), homepage section "Benefits of Choosing Us".
// The previous titles ("Verified Properties", "Best Prices", "Maximum ROI
// Focus") and their copy made absolute claims - guaranteed verification, best
// price, highest appreciation - that the brief forbids publishing without a
// documented, repeatable verification process and evidence.
export const benefits = [
  {
    icon: CheckCircleIcon,
    title: 'Project Due Diligence',
    description:
      'We help you review available project information, developer details and relevant RERA registration records. Buyers should independently verify documents before making a decision.',
  },
  {
    icon: BoltIcon,
    title: 'Guided Property Search',
    description:
      'Share your location, budget and property requirements. We shortlist relevant options and coordinate the next steps, including site visits where available.',
  },
  {
    icon: CurrencyDollarIcon,
    title: 'Transparent Price Discussions',
    description:
      'Understand the quoted price, payment schedule and applicable additional charges. Final pricing and offers must be confirmed with the developer or seller.',
  },
  {
    icon: HandRaisedIcon,
    title: 'Support Beyond Shortlisting',
    description:
      'Get assistance with coordination, documentation queries and handover-related next steps, according to the services agreed for your transaction.',
  },
  {
    icon: ChartBarIcon,
    title: 'Location and Market Research',
    description:
      'Compare project locations, connectivity, supply and demand factors. Property values and rental returns are not guaranteed.',
  },
];
