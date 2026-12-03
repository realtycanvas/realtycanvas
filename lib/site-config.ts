// Canonical site identity, reused by sitemap.ts, robots.ts and the llms.txt routes.
// Mirrors the values in lib/metadata.ts (LAYOUT_METADATA). Allows a NEXT_PUBLIC_SITE_URL
// override for non-production environments, falling back to the production domain.
const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.realtycanvas.in').replace(/\/+$/, '');

export const siteConfig = {
  siteUrl,
  siteName: 'Realty Canvas',
  // Single accurate core description, used sitewide. "Verified" and
  // "RERA-verified" were removed: the SEO brief forbids claiming verification
  // without a repeatable verification process and evidence.
  description:
    'Realty Canvas is a real estate advisory and property discovery service in Gurgaon, helping buyers and investors explore residential and commercial projects with project information, location insights and personalised guidance.',
} as const;
