import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SlideIn } from '../ui/SlideIn';
import { Briefcase, GraduationCap, ArrowUpRight } from 'lucide-react';

export function CareersSection() {
  const [activeTab, setActiveTab] = useState<'jobs' | 'internships'>('jobs');

  const jobOpenings = [
    { title: "Senior Full Stack Engineer", type: "Full Time", location: "Remote / Hybrid", exp: "3-5 Yrs" },
    { title: "DevOps & Cloud Specialist", type: "Full Time", location: "Remote", exp: "2-4 Yrs" },
    { title: "UI/UX Product Designer", type: "Full Time", location: "Indore HQ", exp: "2+ Yrs" },
  ];

  const internships = [
    { title: "Frontend Developer Intern (React/Next.js)", type: "Stipend Provided", duration: "6 Months" },
    { title: "Digital Marketing & SEO Intern", type: "Stipend Provided", duration: "3 Months" },
    { title: "Graphic & UI Design Intern", type: "Stipend Provided", duration: "6 Months" },
  ];

  return (
    <section id="careers" className="py-24 bg-transparent text-slate-900 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header Section - Slide Up */}
        <SlideIn direction="up">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-purple-600 font-mono text-xs uppercase tracking-widest px-3.5 py-1.5 bg-purple-50 rounded-full border border-purple-200 font-semibold shadow-sm">
              Careers
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold mt-4 mb-2 text-slate-900">
              Build The Future With Us
            </h2>
            <p className="text-slate-600 text-sm">
              Join our engineering and creative team. Scale your career with high-impact projects.
            </p>
          </div>
        </SlideIn>

        {/* Tab Buttons - Slide Up */}
        <SlideIn direction="up" delay={0.15}>
          <div className="flex justify-center gap-3 mb-12">
            <button
              onClick={() => setActiveTab('jobs')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-mono text-xs font-bold transition-all duration-300 ${
                activeTab === 'jobs'
                  ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/20'
                  : 'bg-white/80 border border-purple-100/80 text-slate-600 hover:bg-purple-50 hover:text-slate-900'
              }`}
            >
              <Briefcase className="w-4 h-4" /> Job Openings
            </button>
            <button
              onClick={() => setActiveTab('internships')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-mono text-xs font-bold transition-all duration-300 ${
                activeTab === 'internships'
                  ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/20'
                  : 'bg-white/80 border border-purple-100/80 text-slate-600 hover:bg-purple-50 hover:text-slate-900'
              }`}
            >
              <GraduationCap className="w-4 h-4" /> Internship Section
            </button>
          </div>
        </SlideIn>

        {/* Listings - Staggered Slide Up & Tab Animation */}
        <div className="max-w-4xl mx-auto space-y-4">
          <AnimatePresence mode="wait">
            {activeTab === 'jobs' ? (
              <motion.div
                key="jobs-list"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="space-y-4"
              >
                {jobOpenings.map((job, idx) => (
                  <SlideIn key={idx} direction="up" delay={idx * 0.1}>
                    <div className="group p-6 rounded-2xl bg-white/80 border border-purple-100/80 hover-glow-purple shadow-md transition-all duration-300 flex flex-col md:flex-row justify-between md:items-center gap-4">
                      <div>
                        <h3 className="text-lg font-bold text-slate-900 group-hover:text-purple-600 transition-colors duration-300">
                          {job.title}
                        </h3>
                        <div className="flex flex-wrap gap-3 text-xs font-mono text-slate-500 mt-2">
                          <span>{job.type}</span> • <span>{job.location}</span> • <span className="text-purple-600 font-semibold">{job.exp}</span>
                        </div>
                      </div>
                      <a
                        href="#contact"
                        className="px-5 py-2.5 rounded-xl bg-purple-50 hover:bg-purple-600 text-purple-700 hover:text-white border border-purple-200 text-xs font-mono font-bold transition-all duration-300 flex items-center justify-center gap-1.5 shrink-0 shadow-sm"
                      >
                        <span>Apply Now</span> 
                        <ArrowUpRight className="w-4 h-4 group-hover:rotate-45 transition-transform duration-300" />
                      </a>
                    </div>
                  </SlideIn>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="internships-list"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="space-y-4"
              >
                {internships.map((intern, idx) => (
                  <SlideIn key={idx} direction="up" delay={idx * 0.1}>
                    <div className="group p-6 rounded-2xl bg-white/80 border border-purple-100/80 hover-glow-purple shadow-md transition-all duration-300 flex flex-col md:flex-row justify-between md:items-center gap-4">
                      <div>
                        <h3 className="text-lg font-bold text-slate-900 group-hover:text-purple-600 transition-colors duration-300">
                          {intern.title}
                        </h3>
                        <div className="flex flex-wrap gap-3 text-xs font-mono text-slate-500 mt-2">
                          <span>{intern.type}</span> • <span className="text-purple-600 font-semibold">{intern.duration}</span>
                        </div>
                      </div>
                      <a
                        href="#contact"
                        className="px-5 py-2.5 rounded-xl bg-purple-50 hover:bg-purple-600 text-purple-700 hover:text-white border border-purple-200 text-xs font-mono font-bold transition-all duration-300 flex items-center justify-center gap-1.5 shrink-0 shadow-sm"
                      >
                        <span>Apply For Internship</span> 
                        <ArrowUpRight className="w-4 h-4 group-hover:rotate-45 transition-transform duration-300" />
                      </a>
                    </div>
                  </SlideIn>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}