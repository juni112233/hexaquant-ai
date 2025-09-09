import type { Metadata } from 'next';
import Link from 'next/link';
import AnimatedSection from '@/components/AnimatedSection';
import AnimatedCard from '@/components/AnimatedCard';

export const metadata: Metadata = {
  title: 'Solutions — HexaQuant AI',
  description: 'Practical AI for small teams. Pick a starting point and expand as you grow.',
};

export default function Solutions() {
  const solutions = [
    {
      title: 'Admin & Ops Automation',
      description: 'Daily triage, document routing, meeting notes to tasks, calendar prep.'
    },
    {
      title: 'Social Content System',
      description: 'Repurpose long-form into weeks of posts. Schedule and track performance.'
    },
    {
      title: 'Outbound & Lead Research',
      description: 'Build targeted lists, craft first-touch emails, follow up without dropping threads.'
    },
    {
      title: 'CRM Upkeep',
      description: 'Clean, enrich, and tag records. Keep pipelines accurate automatically.'
    },
    {
      title: 'Support Assist',
      description: 'Draft helpful replies, escalate the right tickets, log insights to your knowledge base.'
    },
    {
      title: 'Reporting & Alerts',
      description: 'Executive snapshots, weekly digests, and alerts when KPIs cross thresholds.'
    }
  ];

  return (
    <div className="min-h-screen pt-24 pb-40">
      {/* Header with background */}
      <section
  className="relative pt-24 pb-40 px-4 sm:px-6 lg:px-8 bg-cover bg-center"
  style={{ backgroundImage: "url('/images/solutions-bg.png')" }}
>
  <div className="max-w-4xl mx-auto text-center">
    <AnimatedSection>
      <div className="flex items-center justify-center bg-white p-6 rounded-2xl shadow max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight text-center">
          Practical AI, right where you need it.
        </h1>
      </div>
    </AnimatedSection>

    <AnimatedSection delay={0.2}>
      <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed mt-6">
        Choose a starting point. We'll plug into your tools and remove the busywork.
      </p>
    </AnimatedSection>
  </div>
</section>


      {/* Solutions Grid */}
      <section className="px-4 sm:px-6 lg:px-8 pb-24">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {solutions.map((solution, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <AnimatedCard className="h-full">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">
                    {solution.title}
                  </h3>
                  <p className="text-gray-800 leading-relaxed">
                    {solution.description}
                  </p>
                </AnimatedCard>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* How we deliver */}
      <section className="px-4 sm:px-6 lg:px-8 py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <AnimatedSection>
            <h2 className="text-4xl font-bold text-gray-900 mb-8">
              No new platform to learn.
            </h2>
          </AnimatedSection>
          
          <AnimatedSection delay={0.2}>
            <p className="text-xl text-gray-800 leading-relaxed">
              We connect to your stack, configure an automation, and show you the results in plain English.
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
              Get a demo
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
