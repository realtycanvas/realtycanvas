'use client';

import { PhoneIcon, EnvelopeIcon, MapPinIcon, BuildingOfficeIcon } from '@heroicons/react/24/outline';
import LeadForm from '@/components/home/lead-form';
import Link from 'next/link';
import { motion } from 'framer-motion';

// Copy source: "Realty Canvas Page-wise SEO Content Replacement & Developer
// Brief" (1 December 2026), section 5 - Contact page. The brief replaced the
// "online real estate marketplace" description with a single accurate core
// description used sitewide, and asked for a visible description under each
// service rather than a bare label.
const SERVICES = [
  {
    title: 'Residential Properties',
    description:
      'Explore apartments, premium residences, plots and other residential opportunities in Gurgaon, subject to current inventory.',
  },
  {
    title: 'Commercial Properties',
    description:
      'Discuss office, retail, SCO and other commercial property requirements across relevant Gurgaon locations.',
  },
  {
    title: 'Investment Consulting',
    description:
      'Compare project and locality information, costs and buyer considerations. This is property guidance, not a guarantee of investment returns.',
  },
  {
    title: 'Channel Partners',
    description:
      'For developers, brokers and channel partners, contact our team to discuss relevant collaboration and inventory requirements.',
  },
];

export default function ContactPageClient() {
  return (
    <>
      <section className="relative overflow-hidden bg-linear-to-br from-brand-secondary via-brand-secondary/95 to-brand-secondary/90 py-20">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23feb711' fill-opacity='0.05'%3E%3Ccircle cx='30' cy='30' r='2'%3E%3C/circle%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-50"></div>

        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-linear-to-r from-brand-primary/20 to-brand-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-32 right-16 w-40 h-40 bg-linear-to-r from-brand-primary/15 to-brand-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute top-1/3 right-1/4 w-24 h-24 bg-linear-to-r from-brand-primary/10 to-brand-primary/5 rounded-full blur-2xl"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              {/* Badge */}
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-brand-primary/10 border border-brand-primary/20">
                <span className="text-brand-primary font-medium text-sm">Contact Realty Canvas</span>
              </div>

              {/* Main Heading */}
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
                Contact Realty Canvas for Property Guidance in Gurugram
              </h1>

              {/* Description */}
              <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
                Looking for a home, commercial space or property investment opportunity in Gurgaon? Connect with Realty
                Canvas to discuss your preferred location, budget and requirements. Our team can help you explore
                relevant options and understand the next steps.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1  gap-8">
          {/* Contact Information */}
          <div className="space-y-8">
            {/* Company Info */}
            <div className="bg-linear-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 rounded p-8 shadow border border-gray-200 dark:border-gray-700 overflow-hidden">
              <div className="flex items-center mb-6">
                <BuildingOfficeIcon className="w-8 h-8 text-brand-primary mr-3" />
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Realty Canvas</h2>
              </div>
              <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                Realty Canvas is a real estate property discovery and advisory service based in Sector 67, Gurugram. We
                assist homebuyers, business owners and investors in exploring residential and commercial property
                opportunities through project information, location insights and personalised guidance.
              </p>
              {/* The brief supplies this call to action as a label for an enquiry form.
                  There is no form on this page, so it sits as a line of text until the
                  content team confirms where it belongs. */}
              <p className="mb-6 font-semibold leading-relaxed text-gray-900 dark:text-white">
                Tell us what property you are looking for.
              </p>

              {/* Contact Details */}
              <div className="space-y-4 md:space-y-0 grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                <div className="flex items-start space-x-3">
                  <EnvelopeIcon className="w-5 h-5 text-brand-primary shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">Email</h3>
                    <Link
                      href="mailto:sales@realtycanvas.in"
                      className="text-gray-600 dark:text-gray-300 hover:brightness-110 transition-colors"
                    >
                      sales@realtycanvas.in
                    </Link>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <PhoneIcon className="w-5 h-5 text-brand-primary shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">Phone</h3>
                    <Link
                      href="tel:+919555562626"
                      className="text-gray-600 dark:text-gray-300 hover:brightness-110 transition-colors"
                    >
                      +91 9555562626
                    </Link>
                  </div>
                </div>

                {/* Business hours are withheld until the client confirms them in
                    writing. Pack section B, item 10. Restore this block, and the
                    openingHoursSpecification in app/(routes)/contact/page.tsx,
                    once the real hours are supplied. */}
                <div className="flex items-start space-x-3">
                  <MapPinIcon className="w-6 h-6 text-brand-primary shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">Office Address</h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      1st Floor, Landmark Cyber Park
                      <br />
                      Sector 67, Gurugram - 122102
                      <br />
                      Haryana, India
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Enquiry form. The pack (section B, item 8) asks for the form that
                already serves the homepage and every project page to be reused
                here, under the phone / email / address block, so the Contact page
                captures leads and gives crawlers a clear action. */}
            <div className="bg-white dark:bg-gray-800 rounded p-8 shadow border border-gray-200 dark:border-gray-700">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                Speak to a Realty Canvas advisor
              </h2>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                Share your property type, preferred location, budget and purchase timeline, and an advisor will get back
                to you with relevant options.
              </p>
              <LeadForm
                showCancelButton={false}
                submitLabel="Request a Call Back"
                defaultValues={{ sourcePath: '/contact' }}
              />
            </div>

            {/* Services */}
            <div className="bg-white dark:bg-gray-800 rounded p-8 shadow border border-gray-200 dark:border-gray-700">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Our Services</h2>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                Speak with our team about the type of property you are looking for and the locations you want to
                consider.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {SERVICES.map((service) => (
                  <div key={service.title} className="flex items-start space-x-3 p-4 bg-brand-primary/10 rounded">
                    <div className="w-2 h-2 bg-brand-primary rounded-full mt-2 shrink-0"></div>
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white">{service.title}</h3>
                      <p className="mt-1 text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16">
          <div className="bg-linear-to-br from-brand-secondary/5 to-brand-secondary/10 dark:from-brand-secondary/20 dark:to-brand-secondary/30 rounded p-8 shadow border border-gray-200 dark:border-gray-700">
            <div className="flex items-center mb-6">
              <MapPinIcon className="w-8 h-8 text-brand-primary mr-3" />
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Find Us</h2>
            </div>
            <p className="text-gray-700 dark:text-gray-300 mb-6">
              Visit our office in Gurugram for personalized consultation and property viewing assistance.
            </p>

            {/* Google Maps Embed */}
            <div className="relative w-full h-96 rounded overflow-hidden shadow-lg">
              <iframe
                src="https://maps.google.com/maps?q=Landmark+Cyber+Park,+Sector+67,+Gurugram,+Haryana+122102&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Realty Canvas office location, Sector 67, Gurugram"
              ></iframe>

              <div className="absolute top-[45%] left-[50%] z-10 pointer-events-none"></div>
            </div>

            {/* Directions */}
            <div className="mt-6 flex flex-wrap gap-4">
              <Link
                href="https://maps.google.com/?q=Landmark+Cyber+Park+Sector+67+Gurugram"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-4 py-2 bg-[#112D48] hover:bg-[#091a30] text-white rounded transition-colors shadow-md hover:shadow-lg"
              >
                <MapPinIcon className="w-4 h-4 mr-2" />
                Get Directions
              </Link>
              <Link
                href="tel:+919555562626"
                className="inline-flex items-center px-4 py-2 bg-yellow-500 hover:bg-yellow-600 text-white rounded transition-colors shadow-md hover:shadow-lg"
              >
                <PhoneIcon className="w-4 h-4 mr-2" />
                Call Now
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
