'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import ProjectSearchBar from './project-search';
import { banners } from '@/data/banners';

type HeroSectionProps = {
  className?: string;
};

const HeroSection = ({ className = '' }: HeroSectionProps) => {
  const slides = [...banners].sort((a, b) => a.sortOrder - b.sortOrder);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [slides.length]);

  return (
    <section className={`relative pb-6 sm:pb-6 md:pb-12 ${className}`}>
      <div className="relative w-full">
        {slides.length > 0 && (
          <div className="relative h-[62vh] sm:h-[64vh] md:h-125 lg:h-130 w-full overflow-hidden">
            {slides.map((slide, idx) => (
              <div
                key={slide.id || idx}
                className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                  idx === activeIndex ? 'opacity-100' : 'opacity-0 pointer-events-none'
                }`}
              >
                <Link href={slide.link} className="absolute inset-0 z-10" aria-label={slide.alt} />
                <picture className="absolute inset-0 block">
                  <source media="(min-width: 1920px)" srcSet={slide.tvImage || slide.desktopImage} />
                  <source media="(min-width: 1280px)" srcSet={slide.desktopImage} />
                  <source media="(min-width: 768px)" srcSet={slide.tabletImage || slide.mobileImage} />
                  <img
                    src={slide.mobileImage || slide.tabletImage || slide.desktopImage}
                    alt={slide.alt}
                    className="h-full w-full object-cover object-center"
                    loading={idx === activeIndex ? 'eager' : 'lazy'}
                  />
                </picture>
              </div>
            ))}

            <div className="absolute inset-0 z-10 bg-linear-to-r from-black/20 via-transparent to-black/20 pointer-events-none" />

            <div className="pointer-events-none absolute inset-y-0 left-0 right-0 z-20 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setActiveIndex((i) => (i - 1 + slides.length) % slides.length)}
                className="pointer-events-auto inline-flex items-center justify-center px-3 py-4 text-white/90 hover:text-white transition drop-shadow-sm"
                aria-label="Previous banner"
              >
                <svg width="34" height="34" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M14.5 5L7.5 12L14.5 19"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => setActiveIndex((i) => (i + 1) % slides.length)}
                className="pointer-events-auto inline-flex items-center justify-center px-3 py-4 text-white/90 hover:text-white transition drop-shadow-sm"
                aria-label="Next banner"
              >
                <svg width="34" height="34" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M9.5 5L16.5 12L9.5 19"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
          </div>
        )}

        <div className="hidden md:block absolute left-1/2 bottom-0 z-30 -translate-x-1/2 translate-y-1/2 w-full max-w-sm sm:max-w-xl md:max-w-3xl lg:max-w-4xl px-2 sm:px-0">
          <div className="rounded-2xl shadow-xl bg-white">
            <ProjectSearchBar />
          </div>
        </div>

        <div className="md:hidden pt-10 pb-2 px-4 bg-white">
          <div className="rounded-2xl shadow-xl bg-white">
            <ProjectSearchBar />
          </div>
        </div>
      </div>

      {/* Single main H1 for the homepage plus its supporting intro. The hero is
          an image carousel with no text of its own, so without this block the
          homepage shipped with no H1 at all. Top padding on md+ clears the
          search bar, which is absolutely positioned half outside the carousel. */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 md:pt-24 lg:pt-28 text-center">
        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#0B1A3D] leading-tight">
          Find the Right Residential or Commercial Property in <span className="text-[#FDB022]">Gurgaon</span>
        </h1>
        <p className="mt-4 text-base sm:text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Explore residential homes, premium apartments and commercial property opportunities across Gurgaon and
          Gurugram. Realty Canvas helps buyers and investors compare projects, understand locations and take informed
          next steps with personalised property guidance.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/projects"
            className="inline-flex items-center justify-center rounded bg-[#FDB022] px-6 py-3 font-semibold text-[#0B1A3D] transition hover:brightness-95"
          >
            Explore Properties
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded border border-[#0B1A3D] px-6 py-3 font-semibold text-[#0B1A3D] transition hover:bg-[#0B1A3D] hover:text-white"
          >
            Speak to a Property Advisor
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
