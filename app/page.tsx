import type { Metadata } from 'next';
import Link from 'next/link';
import AnimatedSection from '@/components/AnimatedSection';
import AnimatedCard from '@/components/AnimatedCard';

export const metadata: Metadata = {
  title: 'HexaQuant AI — Automations & analytics that give your time back',
  description: 'Pre-built AI automations and clear analytics for small teams. Less busywork, more outcomes.',
};

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-24 pb-40 px-4 sm:px-6 lg:px-8 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/hero-bg.png')" }}
        >
        <div className="max-w-4xl mx-auto text-center">
          <AnimatedSection>
            <div className="flex items-center justify-center bg-white p-6 rounded-2xl shadow max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight text-center">
              Automate the work that steals your day.
            </h1>
            </div>

          </AnimatedSection>
          
          <AnimatedSection delay={0.2}>
            <p className="mt-6 inline-block px-4 py-2 text-lg font-medium text-gray-800 bg-white rounded-full shadow">
              Pre-built AI automations and simple dashboards for small teams. No complexity. Just outcomes.
            </p>
          </AnimatedSection>
          
          <AnimatedSection delay={0.4}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contact"
                className="bg-sky-500 text-white px-8 py-4 rounded-[1.25rem] text-lg font-medium hover:bg-sky-600 transition-colors shadow-sm hover:shadow-md"
              >
                Get a demo
              </Link>
              <Link
                href="/solutions"
                className="bg-sky-500 text-white px-8 py-4 rounded-[1.25rem] text-lg font-medium hover:bg-sky-600 transition-colors shadow-sm hover:shadow-md"
              >
                Explore solutions
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Trust Row */}
      <AnimatedSection>
        <section className="py-12 px-4 sm:px-6 lg:px-8 border-t border-gray-100">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-gray-600">
              Used by solo founders, studios, and growing teams.
            </p>
          </div>
        </section>
      </AnimatedSection>

      {/* Benefits Grid */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: 'Admin & Ops',
                body: 'Inbox triage, document workflows, meeting notes to tasks, calendar prep.'
              },
              {
                title: 'Marketing & Social',
                body: 'Repurpose content, schedule posts, pull insights that tell you what to make next.'
              },
              {
                title: 'Sales & CRM',
                body: 'Lead research, outreach sequences, reminders, CRM hygiene done for you.'
              },
              {
                title: 'Data & Reporting',
                body: 'Clean dashboards, weekly summaries, alerts when metrics move.'
              }
            ].map((benefit, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <AnimatedCard>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {benefit.body}
                  </p>
                </AnimatedCard>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection>
            <h2 className="text-4xl font-bold text-gray-900 text-center mb-16">
              How HexaQuant works
            </h2>
          </AnimatedSection>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              'Identify a time-sink — one task that drains hours.',
              'Configure a pre-built automation — we tailor inputs to your workflow.',
              'Run and review — get results you can ship today.',
              'Integrate and scale — connect tools, add steps, compound the gains.'
            ].map((step, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <div className="text-center">
                  <div className="w-12 h-12 bg-sky-500 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-6">
                    {index + 1}
                  </div>
                  <p className="text-gray-700 leading-relaxed">
                    {step}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Who we help */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <AnimatedSection>
            <div className="flex flex-wrap items-center justify-center gap-4 text-gray-600">
              {[
                'One-person studios',
                'Freelancers',
                'Local businesses',
                'Small teams',
                'Mid-sized departments'
              ].map((type, index) => (
                <span key={index} className="px-4 py-2 bg-gray-100 rounded-full text-sm">
                  {type}
                </span>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Comparison */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection>
            <h2 className="text-4xl font-bold text-gray-900 text-center mb-16">
              Why teams pick HexaQuant
            </h2>
          </AnimatedSection>
          
          <AnimatedSection delay={0.2}>
            <div className="space-y-6">
              {[
                'Ready in days, not months',
                'Works with your current tools',
                'Clear reporting instead of dashboards you never open',
                'Human support that speaks normal language'
              ].map((point, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-sky-500 rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-lg text-gray-700">{point}</p>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <AnimatedSection>
            <h2 className="text-4xl font-bold text-gray-900 mb-8">
              Start with one problem. We'll automate the rest.
            </h2>
          </AnimatedSection>
          
          <AnimatedSection delay={0.2}>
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