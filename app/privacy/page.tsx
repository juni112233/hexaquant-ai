import type { Metadata } from 'next';
import AnimatedSection from '@/components/AnimatedSection';

export const metadata: Metadata = {
  title: 'Privacy — HexaQuant AI',
  description: 'Privacy policy for HexaQuant AI.',
};

export default function Privacy() {
  return (
    <div className="min-h-screen pt-24 pb-40">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-8 leading-tight">
              Privacy Policy
            </h1>
          </AnimatedSection>
          
          <AnimatedSection delay={0.2}>
            <p className="text-xl text-gray-600 leading-relaxed">
              Content coming soon.
            </p>
          </AnimatedSection>
        </div>
      </div>
    </div>
  );
}