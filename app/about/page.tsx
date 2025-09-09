import type { Metadata } from 'next';
import Link from 'next/link';
import AnimatedSection from '@/components/AnimatedSection';

export const metadata: Metadata = {
  title: 'About — HexaQuant AI',
  description: 'A small senior team focused on clarity, speed, and measurable outcomes.',
};

export default function About() {
  const principles = [
    'Clarity over cleverness',
    'Ship, measure, improve',
    'Privacy first'
  ];

  return (
    <div className="min-h-screen pt-24 pb-40">
      {/* Header with background image */}
      <section
        className="relative px-4 sm:px-6 lg:px-8 pb-24 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/about-bg.webp')" }}
      >
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <AnimatedSection>
            <div className="bg-white bg-opacity-80 p-6 rounded-2xl shadow">
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-8 leading-tight">
                Give teams their time back.
              </h1>
            </div>
          </AnimatedSection>
          
          <AnimatedSection delay={0.2}>
            <p className="mt-6 text-xl text-gray-700 leading-relaxed bg-white bg-opacity-70 px-6 py-4 rounded-xl shadow inline-block">
              We build automations and analytics that remove busywork. Our bias is toward clarity and shipping fast. 
              You tell us the outcome—then we make the steps disappear.
            </p>
          </AnimatedSection>
        </div>

        {/* Optional overlay to darken/lighten background */}
        <div className="absolute inset-0 bg-white bg-opacity-30"></div>
      </section>

      {/* Principles */}
      <section className="px-4 sm:px-6 lg:px-8 py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {principles.map((principle, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-gray-900">
                    {principle}
                  </h3>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Our approach */}
      <section className="px-4 sm:px-6 lg:px-8 py-24">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection>
            <p className="text-xl text-gray-600 leading-relaxed">
              We start small, automate one painful task, and expand once you see the win. 
              Most teams feel the difference within the first week.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* The team */}
      <section className="px-4 sm:px-6 lg:px-8 py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection>
            <p className="text-xl text-gray-600 leading-relaxed">
              HexaQuant AI is a small, senior group of builders. We've shipped systems for solo founders 
              and mid-sized teams alike. The constant: results that stick.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 sm:px-6 lg:px-8 py-24">
        <div className="max-w-4xl mx-auto text-center">
          <AnimatedSection>
            <Link
              href="/contact"
              className="bg-sky-500 text-white px-8 py-4 rounded-[1.25rem] text-lg font-medium hover:bg-sky-600 transition-colors shadow-sm hover:shadow-md inline-block"
            >
              Tell us what to automate
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
