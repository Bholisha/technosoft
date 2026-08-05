import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Lightbulb, Code2, Rocket, CheckCircle2 } from 'lucide-react';

export function Process() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  const steps = [
    {
      number: '01',
      title: 'Discovery & Planning',
      description: 'Understanding project scope, goals, and architecting the digital strategy.',
      icon: <Lightbulb className="w-5 h-5 text-purple-600" />,
    },
    {
      number: '02',
      title: 'Design & Architecture',
      description: 'Creating high-fidelity UI/UX wireframes and robust system architecture.',
      icon: <Code2 className="w-5 h-5 text-purple-600" />,
    },
    {
      number: '03',
      title: 'Development & Testing',
      description: 'Clean coding using modern stack followed by rigorous QA testing.',
      icon: <CheckCircle2 className="w-5 h-5 text-purple-600" />,
    },
    {
      number: '04',
      title: 'Deployment & Scaling',
      description: 'Seamless product release on cloud infrastructure with 24/7 maintenance.',
      icon: <Rocket className="w-5 h-5 text-purple-600" />,
    },
  ];

  return (
    <section id="process" className="py-24 bg-transparent relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-6">
        
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-purple-600 font-mono text-xs uppercase tracking-widest px-3.5 py-1.5 bg-purple-50 rounded-full border border-purple-200 font-semibold shadow-sm">
            Our Process
          </span>
          <h2 className="text-3xl lg:text-4xl font-bold mt-4 mb-4 text-slate-900">
            How We Bring Ideas To Life
          </h2>
          <p className="text-slate-600 text-sm leading-relaxed">
            A structured, step-by-step development process designed for quality and speed.
          </p>
        </div>

        <div ref={containerRef} className="relative max-w-3xl mx-auto">
          
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 -translate-x-1/2 w-0.5 border-r-2 border-dashed border-purple-200" />

          <motion.div
            style={{ height: lineHeight }}
            className="absolute left-6 md:left-1/2 top-0 -translate-x-1/2 w-0.5 bg-gradient-to-b from-purple-600 via-purple-400 to-indigo-500 shadow-md origin-top"
          />

          <div className="space-y-16">
            {steps.map((step, idx) => {
              const isEven = idx % 2 === 0;

              return (
                <div
                  key={idx}
                  className={`relative flex items-center gap-8 ${
                    isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  <div className="flex-1 ml-16 md:ml-0 md:w-1/2">
                    <motion.div
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: '-50px' }}
                      transition={{ duration: 0.5, delay: idx * 0.1 }}
                      className={`p-6 rounded-2xl bg-white border border-purple-100 shadow-md hover:shadow-xl hover:border-purple-300 transition group ${
                        isEven ? 'md:text-right' : 'md:text-left'
                      }`}
                    >
                      <span className="text-xs font-mono font-bold text-purple-600 uppercase tracking-widest">
                        Step {step.number}
                      </span>
                      <h3 className="text-lg font-bold text-slate-900 mt-1 mb-2">
                        {step.title}
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {step.description}
                      </p>
                    </motion.div>
                  </div>

                  <div className="absolute left-6 md:left-1/2 -translate-x-1/2 flex items-center justify-center z-10">
                    <motion.div
                      initial={{ scale: 0.5, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: idx * 0.15 }}
                      className="w-10 h-10 rounded-full bg-white border-2 border-purple-600 flex items-center justify-center shadow-lg shadow-purple-500/20 group-hover:scale-110 transition"
                    >
                      {step.icon}
                    </motion.div>
                  </div>

                  <div className="hidden md:block flex-1 md:w-1/2" />
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}