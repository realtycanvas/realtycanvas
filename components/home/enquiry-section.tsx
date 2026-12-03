'use client';

import React from 'react';
import LeadForm from './lead-form';
import { MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa';
import Link from 'next/link';

const EnquirySection = () => {
  return (
    <section className="py-20 bg-gray-200">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="w-full"
        >
          <h2 className="text-xl sm:text-4xl md:text-5xl font-bold text-[#0B1A3D] dark:text-white mb-8 leading-tight">
            Looking for Property in Gurgaon?{' '}
            <span className="text-[#FDB022]">Let&apos;s Shortlist the Right Options</span>
          </h2>
        </motion.div>
        <div className="flex flex-col lg:flex-row lg:gap-32 gap-10 items-start lg:items-start justify-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full"
          >
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
              Share your property type, preferred city, budget and purchase timeline. A Realty Canvas advisor can help
              you explore relevant residential or commercial opportunities and guide you through the next steps.
            </p>

            <div className="space-y-6">
              <Link
                href="https://wa.me/919555562626"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#16A34A] hover:bg-[#20bd5a] p-6 rounded shadow-md border border-transparent flex items-start gap-4 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group cursor-pointer"
              >
                <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center shrink-0 group-hover:bg-white/30 transition-colors">
                  <FaWhatsapp className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-white text-lg flex items-center gap-2">Direct Contact</h3>
                  <p className="text-white/90 mt-1 font-medium">+91 9555562626</p>
                  <p className="text-white/80 text-sm">sales@realtycanvas.in</p>
                </div>
              </Link>

              <Link
                href="https://www.google.com/maps/search/?api=1&query=Landmark+Cyber+Park+Sector+67+Gurugram"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#112D48] hover:bg-[#0b1e33] p-6 rounded shadow-md border border-transparent flex items-start gap-4 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group cursor-pointer"
              >
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center shrink-0 group-hover:bg-white/20 transition-colors">
                  <MapPin className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-white text-lg">Visit Our Office</h3>
                  <p className="text-white/90 mt-1 text-sm leading-relaxed">
                    1st Floor, Landmark Cyber Park
                    <br />
                    Sector 67, Gurugram - 122102
                    <br />
                    Haryana, India
                  </p>
                </div>
              </Link>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-full lg:w-full bg-white  p-8 rounded shadow "
          >
            <LeadForm showCancelButton={false} submitLabel="Get Property Recommendations" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default EnquirySection;
