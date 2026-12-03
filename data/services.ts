import {
  HomeIcon,
  ClipboardDocumentListIcon,
  MagnifyingGlassIcon,
  DocumentTextIcon,
  HandRaisedIcon,
} from '@heroicons/react/24/outline';
import { ComponentType, SVGProps } from 'react';

type IconComponent = ComponentType<SVGProps<SVGSVGElement>>;

export interface Service {
  icon: IconComponent;
  title: string;
  description: string;
}

// Copy source: "Realty Canvas Page-wise SEO Content Replacement & Developer
// Brief" (1 December 2026), homepage section "How We Make Property Purchase
// Simple". Previous copy promised "ROI projections", "End-to-end legal
// support" and "RERA verification" as services performed by Realty Canvas; the
// brief requires these be described as coordination and research, not as
// guarantees or regulated services.
export const services: Service[] = [
  {
    icon: HomeIcon,
    title: 'Understand Your Goals',
    description:
      'Tell us whether you are looking for a home, a commercial space or a property investment. We understand your preferred location, budget, configuration and purchase timeline.',
  },
  {
    icon: ClipboardDocumentListIcon,
    title: 'Curated Recommendations',
    description:
      'Explore relevant residential and commercial projects based on your requirements, with key details such as location, developer, configuration and indicative pricing where available.',
  },
  {
    icon: MagnifyingGlassIcon,
    title: 'Site Visits &\n Analysis',
    description:
      'Arrange site visits where available and compare project features, connectivity, neighbourhood facilities and published project information before shortlisting.',
  },
  {
    icon: DocumentTextIcon,
    title: 'Documentation &\n RERA Checks',
    description:
      "Review the project's available registration details and documentation information. We can help coordinate queries; buyers should obtain independent legal advice before signing.",
  },
  {
    icon: HandRaisedIcon,
    title: 'Possession &\n Beyond',
    description:
      'Get support with relevant follow-up coordination, handover queries and post-purchase requirements, based on the scope agreed with your advisor.',
  },
];
