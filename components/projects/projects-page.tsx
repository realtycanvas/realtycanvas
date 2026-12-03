'use client';

import { useAuth } from '@/hooks/use-auth';
import ProjectsListingClient, { type ListingProject, type ListingPagination } from './projects-listing-client';

type ProjectsPageProps = {
  /** First page of projects fetched on the server, so the cards and their
   *  links exist in the HTML. Null when the URL carries filter params - those
   *  variants are fetched client-side as before. */
  initialProjects?: ListingProject[] | null;
  initialPagination?: ListingPagination | null;
};

export default function ProjectsPage({ initialProjects = null, initialPagination = null }: ProjectsPageProps) {
  // `useAuth().loading` only resolves after a client fetch of /api/auth/me, so
  // gating the whole listing on it meant the server rendered a spinner and
  // crawlers never saw a single project link. `user` is needed solely for the
  // admin "Create Project" button, which can appear once auth resolves.
  const { user } = useAuth();

  return <ProjectsListingClient user={user} initialProjects={initialProjects} initialPagination={initialPagination} />;
}
