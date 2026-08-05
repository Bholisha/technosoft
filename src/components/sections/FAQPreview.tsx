import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SlideIn } from '../ui/SlideIn';
import { ChevronDown, HelpCircle } from 'lucide-react';

export function FAQPreview() {
  const [openIndex, setOpenIndex] = useState<number | null>(0); // First item open by default

  const faqs = [
    { 
      q: "What is your standard project delivery timeline?", 
      a: "MVP builds take 4-6 weeks, while enterprise platforms typically range from 2-4 months depending on architecture complexity." 
    },
    { 
      q: "Do you provide post-deployment system support?", 
      a: "Yes, we offer 24/7 telemetry monitoring, dedicated SLAs, security patches, and ongoing system maintenance contracts." 
    },
    { 
      q: "Which tech stack do you specialize in?", 
      a: "Our core engineering relies on Next.js, React, Node.js, TypeScript, Tailwind CSS, PostgreSQL, Docker, and AWS Edge infrastructure." 
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 bg-transparent relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Header Section - Slide Up */}
        <SlideIn direction="up">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-flex items-center gap-1.5 text-purple-700 font-mono text-xs font-semibold uppercase tracking-widest px-3.5 py-1.5 bg-purple-50 rounded-full border border-purple-200 shadow-sm">
              <HelpCircle className="w-3.5 h-3.5 text-purple-600" /> FAQ
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold mt-4 mb-3 text-slate-900">
              Frequently Asked Questions
            </h2>
            <p className="text-slate-600 text-sm">
              Everything you need to know about our project timelines, support, and engineering workflows.
            </p>
          </div>
        </SlideIn>

        {/* FAQ Accordion List - Staggered Slide Up */}
        <div className="space-y-4">
          {faqs.map((f, i) => {
            const isOpen = openIndex === i;

            return (
              <SlideIn key={i} direction="up" delay={i * 0.1}>
                <div 
                  className={`group rounded-2xl bg-white/80 backdrop-blur-md border border-purple-100/80 hover-glow-purple shadow-md transition-all duration-300 overflow-hidden cursor-pointer ${
                    isOpen ? 'border-purple-300/80 shadow-purple-500/5' : ''
                  }`}
                  onClick={() => toggleFAQ(i)}
                >
                  <div className="p-6 flex items-center justify-between gap-4">
                    <h3 className="text-base lg:text-lg font-bold text-slate-900 group-hover:text-purple-600 transition-colors duration-300">
                      {f.q}
                    </h3>
                    <div className={`p-2 rounded-xl bg-purple-50 border border-purple-100 text-purple-600 transition-transform duration-300 shrink-0 ${
                      isOpen ? 'rotate-180 bg-purple-600 text-white border-purple-600' : ''
                    }`}>
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Expandable Answer Section */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
                      >
                        <div className="px-6 pb-6 pt-0 text-slate-600 text-xs lg:text-sm leading-relaxed border-t border-purple-50/80 pt-4">
                          {f.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                </div>
              </SlideIn>
            );
          })}
        </div>

      </div>
    </section>
  );
}