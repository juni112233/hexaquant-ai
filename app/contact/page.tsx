'use client';

import type { Metadata } from 'next';
import { useState } from 'react';
import AnimatedSection from '@/components/AnimatedSection';

export default function Contact() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    company: '',
    role: '',
    task: '',
    tools: '',
    outcome: '',
    timeline: 'This month'
  });
  
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would normally send the data to your backend
    setIsSubmitted(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen pt-24 pb-40">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center">
            <AnimatedSection>
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-8 leading-tight">
                Thanks — we'll be in touch.
              </h1>
            </AnimatedSection>
            
            <AnimatedSection delay={0.2}>
              <p className="text-xl text-gray-600 leading-relaxed">
                You'll hear from us within one business day. If it's urgent, reply to the confirmation email and add "URGENT" to the subject.
              </p>
            </AnimatedSection>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-40">
      {/* Header */}
<section
  className="relative px-4 sm:px-6 lg:px-8 pb-12 pt-24 bg-cover bg-center"
  style={{ backgroundImage: "url('/images/contact-bg.webp')" }} // 👈 change path to your image
>
  {/* Overlay (optional, makes text more readable) */}
  <div className="absolute inset-0 bg-white/70"></div>

  <div className="relative max-w-2xl mx-auto text-center">
    <AnimatedSection>
      <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
        Tell us what to automate.
      </h1>
    </AnimatedSection>
    
    <AnimatedSection delay={0.2}>
      <p className="inline-block px-6 py-4 rounded-2xl text-xl text-gray-800 leading-relaxed bg-white/50">
        A few questions so we can prep something useful before we talk.
      </p>
    </AnimatedSection>
  </div>
</section>

      {/* Form */}
      <section className="px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          <AnimatedSection delay={0.3}>
            <form onSubmit={handleSubmit} className="space-y-8">
              <div>
                <label htmlFor="fullName" className="block text-sm font-medium text-gray-900 mb-2">
                  Full name *
                </label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  required
                  value={formData.fullName}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-[1.25rem] focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-colors"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-900 mb-2">
                  Work email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-[1.25rem] focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-colors"
                />
              </div>

              <div>
                <label htmlFor="company" className="block text-sm font-medium text-gray-900 mb-2">
                  Company
                </label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-[1.25rem] focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-colors"
                />
              </div>

              <div>
                <label htmlFor="role" className="block text-sm font-medium text-gray-900 mb-2">
                  Role
                </label>
                <input
                  type="text"
                  id="role"
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-[1.25rem] focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-colors"
                />
              </div>

              <div>
                <label htmlFor="task" className="block text-sm font-medium text-gray-900 mb-2">
                  What's the task you want to automate first? *
                </label>
                <textarea
                  id="task"
                  name="task"
                  rows={4}
                  required
                  value={formData.task}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-[1.25rem] focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-colors resize-none"
                />
              </div>

              <div>
                <label htmlFor="tools" className="block text-sm font-medium text-gray-900 mb-2">
                  Current tools
                </label>
                <textarea
                  id="tools"
                  name="tools"
                  rows={3}
                  placeholder="e.g., Google Workspace, Slack, Notion, HubSpot"
                  value={formData.tools}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-[1.25rem] focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-colors resize-none"
                />
              </div>

              <div>
                <label htmlFor="outcome" className="block text-sm font-medium text-gray-900 mb-2">
                  Ideal outcome *
                </label>
                <textarea
                  id="outcome"
                  name="outcome"
                  rows={3}
                  required
                  value={formData.outcome}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-[1.25rem] focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-colors resize-none"
                />
              </div>

              <div>
                <label htmlFor="timeline" className="block text-sm font-medium text-gray-900 mb-2">
                  Timeline *
                </label>
                <select
                  id="timeline"
                  name="timeline"
                  required
                  value={formData.timeline}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-[1.25rem] focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-colors"
                >
                  <option value="ASAP">ASAP</option>
                  <option value="This month">This month</option>
                  <option value="This quarter">This quarter</option>
                </select>
              </div>

              <div className="pt-8">
                <button
                  type="submit"
                  className="w-full bg-sky-500 text-white px-8 py-4 rounded-[1.25rem] text-lg font-medium hover:bg-sky-600 transition-colors shadow-sm hover:shadow-md"
                >
                  Send
                </button>
              </div>
            </form>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}