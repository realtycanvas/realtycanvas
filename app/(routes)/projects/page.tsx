import ProjectsPage from '@/components/projects/projects-page';
import Breadcrumb from '@/components/ui/breadcrumb';
import JsonLd from '@/components/common/JsonLd';
import { prisma } from '@/lib/prisma';
import type { ListingPagination, ListingProject } from '@/components/projects/projects-listing-client';
import { Metadata } from 'next';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'https://www.realtycanvas.in';

// Must match the client listing's own page size so "load more" continues from
// the right offset.
const PAGE_SIZE = 10;

// Filter params the client listing reads off the URL. When any of them is
// present the server skips seeding and the client fetches that variant itself,
// so the seeded list can never disagree with the active filters.
const FILTER_PARAMS = ['search', 'category', 'status', 'city', 'projectTag', 'type', 'minPrice', 'maxPrice'] as const;

// Copy source: "Realty Canvas Page-wise SEO Content Replacement & Developer
// Brief" (1 December 2026), section 4 - Projects listing. "Verified listings"
// was removed: the brief forbids claiming verification without a repeatable
// verification process and evidence.
export const metadata: Metadata = {
  title: 'Gurgaon Property Projects | Realty Canvas',
  description:
    'Browse residential and commercial projects in Gurgaon by sector, developer and type. Compare configurations, locations and RERA details with Realty Canvas.',
  keywords: [
    'real estate projects in Gurgaon',
    'residential projects Gurgaon',
    'commercial projects Gurgaon',
    'luxury projects Gurugram',
    'new launch projects Gurgaon',
  ],
  alternates: {
    canonical: `${BASE_URL}/projects`,
  },
  openGraph: {
    title: 'Gurgaon Property Projects | Realty Canvas',
    description:
      'Browse residential and commercial projects in Gurgaon by sector, developer and type. Compare configurations, locations and RERA details with Realty Canvas.',
    url: `${BASE_URL}/projects`,
    siteName: 'Realty Canvas',
    locale: 'en_IN',
    type: 'website',
  },
};

const breadcrumbLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: BASE_URL },
    { '@type': 'ListItem', position: 2, name: 'Projects', item: `${BASE_URL}/projects` },
  ],
};

// First page of the unfiltered listing, fetched on the server so the project
// cards - and the links to every project detail URL - are present in the
// rendered HTML. Previously the listing was gated behind a client-side auth
// check, so crawlers received a loading spinner and no project links at all.
async function getInitialProjects(): Promise<{
  projects: ListingProject[];
  pagination: ListingPagination;
} | null> {
  try {
    const [rows, totalCount] = await Promise.all([
      prisma.project.findMany({
        where: { isActive: true },
        take: PAGE_SIZE,
        orderBy: { updatedAt: 'desc' },
        select: {
          id: true,
          slug: true,
          title: true,
          subtitle: true,
          category: true,
          status: true,
          address: true,
          city: true,
          state: true,
          featuredImage: true,
          basePrice: true,
          minRatePsf: true,
          maxRatePsf: true,
          developerName: true,
          locality: true,
          createdAt: true,
        },
      }),
      prisma.project.count({ where: { isActive: true } }),
    ]);

    const totalPages = Math.ceil(totalCount / PAGE_SIZE);

    return {
      projects: rows.map((p) => ({
        id: p.id,
        slug: p.slug,
        title: p.title,
        subtitle: p.subtitle ?? null,
        category: p.category,
        status: p.status,
        address: p.address,
        city: p.city ?? null,
        state: p.state ?? null,
        featuredImage: p.featuredImage,
        basePrice: p.basePrice ?? null,
        minRatePsf: p.minRatePsf ?? null,
        maxRatePsf: p.maxRatePsf ?? null,
        developerName: p.developerName ?? null,
        locality: p.locality ?? null,
        createdAt: p.createdAt.toISOString(),
      })),
      pagination: {
        page: 1,
        limit: PAGE_SIZE,
        totalCount,
        totalPages,
        hasMore: 1 < totalPages,
        hasPrevious: false,
      },
    };
  } catch (error) {
    // The listing still works client-side if the DB is unreachable here.
    console.error('[projects] failed to seed the listing on the server:', error);
    return null;
  }
}

export default async function Page({
  searchParams,
}: {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = (await searchParams) ?? {};
  const isFiltered = FILTER_PARAMS.some((key) => {
    const value = params[key];
    return typeof value === 'string' ? value.trim().length > 0 : Array.isArray(value) && value.length > 0;
  });

  const initial = isFiltered ? null : await getInitialProjects();

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 pt-20">
      <JsonLd data={breadcrumbLd} />
      <Breadcrumb items={[{ label: 'Projects' }]} />

      {/* Single main H1 plus the page intro, rendered on the server. */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 md:pt-10">
        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#0B1A3D] dark:text-white leading-tight">
          Explore Residential &amp; Commercial Projects in <span className="text-[#FDB022]">Gurgaon</span>
        </h1>
        <p className="mt-4 max-w-4xl text-base sm:text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
          Explore residential and commercial real estate projects across Gurgaon and Gurugram. Compare developments by
          location, property type, configuration, developer and project status. Whether you are searching for a luxury
          apartment, a family home, a residential plot or a commercial opportunity, use the project details to build a
          shortlist that matches your requirements.
        </p>
      </div>

      <ProjectsPage initialProjects={initial?.projects ?? null} initialPagination={initial?.pagination ?? null} />
    </div>
  );
}
