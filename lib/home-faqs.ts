export type HomeFaq = { question: string; answer: string };

// Shared source of truth for the homepage FAQ.
// Rendered visibly by components/home/FAQ-section.tsx and emitted as
// FAQPage JSON-LD by app/page.tsx - keep both in sync via this list.
//
// Copy source: "Realty Canvas Page-wise SEO Content Replacement & Developer
// Brief" (1 December 2026), homepage FAQ section. Answers avoid promising
// guaranteed returns, guaranteed verification or specific turnaround times.
//
// NOTE for the business: two answers below need confirmation before they are
// treated as final - the consultation-fee answer (exact conditions and how
// developer/channel-partner compensation works) and the serviceable-areas
// answer (the current full list of locations).
export const HOME_FAQS: HomeFaq[] = [
  {
    question: 'Who is Realty Canvas?',
    answer:
      'Realty Canvas is a Gurgaon-based real estate property discovery and advisory service that helps homebuyers, business owners and investors explore residential and commercial property opportunities. The team provides project information, location guidance and assistance with the property-shortlisting process.',
  },
  {
    question: 'What types of properties can I explore with Realty Canvas?',
    answer:
      'You can enquire about residential and commercial property opportunities in Gurgaon and nearby NCR markets. Options may include apartments, premium residences, plots, office spaces and retail or other commercial developments, depending on current inventory.',
  },
  {
    question: 'Can Realty Canvas help me find luxury apartments in Gurgaon?',
    answer:
      'Yes. Realty Canvas can help you explore premium and luxury residential projects in Gurgaon. Share your preferred sector, budget, configuration and possession preference so relevant options can be shortlisted.',
  },
  {
    question: 'How do I choose a property in Gurgaon?',
    answer:
      'Start by defining your budget, intended use, preferred location, property configuration and purchase timeline. Compare the developer, project approvals and RERA details, total cost, connectivity, amenities and agreement terms before deciding.',
  },
  {
    question: 'Does Realty Canvas assist with commercial property in Gurgaon?',
    answer:
      'Realty Canvas can help you explore commercial property opportunities in Gurgaon, subject to available inventory. Share whether you need office, retail, SCO or another commercial format, along with your budget and preferred location.',
  },
  {
    question: 'Can Realty Canvas help with property investment in Gurgaon?',
    answer:
      'Realty Canvas can help you compare project and location information relevant to a property investment decision. Consider factors such as entry price, rental demand, vacancy, holding period, liquidity and total ownership costs. Returns and future appreciation are not guaranteed.',
  },
  {
    question: 'Does Realty Canvas charge consultation fees?',
    answer:
      'Buyer consultation is free. Realty Canvas is compensated by the developer or channel-partner side of a transaction, and this does not add a charge to the price you pay. Ask your advisor to confirm the arrangement for your specific transaction in writing.',
  },
  {
    question: 'Where does Realty Canvas operate?',
    answer:
      'Realty Canvas is based in Sector 67, Gurugram, Haryana. Its property search focus includes Gurgaon and selected NCR locations. Contact the team to confirm whether a specific location is currently covered.',
  },
];
