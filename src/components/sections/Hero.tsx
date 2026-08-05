import { motion } from 'framer-motion';
import { ArrowRight, Code2, ShieldCheck, Zap } from 'lucide-react';
import { COMPANY_DETAILS } from '../data/companyData';

export const Hero = () => {
  return (
    <section className="relative min-h-[90vh] pt-28 pb-20 flex items-center overflow-hidden bg-transparent text-slate-900">
      
      {/* Dynamic Floating Purple Light Glow Gradients */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-60">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-purple-400/30 via-fuchsia-300/20 to-purple-100/10 rounded-full blur-[130px] animate-purple-glow-1" />
        
        {/* Subtle Grid Pattern Overlay */}
        <svg className="w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#7e22ce" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Column */}
          <motion.div 
            className="lg:col-span-7 flex flex-col gap-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-50 border border-purple-200 shadow-sm w-fit">
              <span className="w-2 h-2 rounded-full bg-purple-600 animate-ping" />
              <span className="text-xs font-semibold text-purple-700 tracking-wide uppercase font-mono">
                Next-Gen Enterprise Engineering
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.1]">
              Architecting Digital <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-purple-700 to-indigo-800">
                Infrastructure Beyond
              </span>{' '}
              Limits.
            </h1>

            <p className="text-lg text-slate-600 max-w-xl font-normal leading-relaxed">
              We empower industry leaders with custom cloud platforms, high-concurrency web systems, and data-driven marketing funnels designed for measurable scale.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#contact"
                className="px-8 py-4 rounded-full bg-purple-600 hover:bg-purple-700 text-white font-semibold text-base shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 hover:scale-[1.02] transition-all flex items-center gap-3 group"
              >
                <span>Initiate Project</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#portfolio"
                className="px-8 py-4 rounded-full bg-white border border-purple-200 text-purple-700 font-semibold text-base hover:bg-purple-50 hover:border-purple-300 transition-all shadow-sm"
              >
                View Case Studies
              </a>
            </div>

            {/* Quick Metrics Bar */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-purple-100 mt-4">
              {COMPANY_DETAILS.stats.slice(0, 3).map((stat, idx) => (
                <div key={idx} className="flex flex-col">
                  <span className="text-2xl sm:text-3xl font-bold text-purple-600 font-mono">
                    {stat.value}{stat.suffix}
                  </span>
                  <span className="text-xs text-slate-500 uppercase tracking-wider font-medium mt-1">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Floating Dashboard Visual */}
          <motion.div 
            className="lg:col-span-5 relative"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Primary White & Purple Glass Panel Card */}
              <div className="p-6 rounded-3xl bg-white/80 border border-purple-200/80 backdrop-blur-xl shadow-xl shadow-purple-500/10 relative overflow-hidden">
                <div className="flex items-center justify-between pb-4 border-b border-purple-100">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-rose-500" />
                    <div className="w-3 h-3 rounded-full bg-amber-500" />
                    <div className="w-3 h-3 rounded-full bg-emerald-500" />
                  </div>
                  <span className="text-xs font-mono text-purple-600 font-semibold">technosoft-core-v4.1.0</span>
                </div>

                <div className="mt-6 space-y-4">
                  <div className="p-4 rounded-xl bg-purple-50/60 border border-purple-100 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-lg bg-purple-600/10 text-purple-600">
                        <Code2 className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-900">Application Pipeline</p>
                        <p className="text-xs text-slate-500">Next.js Edge Deployment</p>
                      </div>
                    </div>
                    <span className="text-xs px-2.5 py-1 rounded-full bg-purple-100 text-purple-700 font-mono font-bold">
                      ACTIVE
                    </span>
                  </div>

                  <div className="p-4 rounded-xl bg-purple-50/60 border border-purple-100 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-lg bg-purple-600/10 text-purple-600">
                        <Zap className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-900">System Throughput</p>
                        <p className="text-xs text-slate-500">42,000 req/sec peak</p>
                      </div>
                    </div>
                    <span className="text-xs font-mono font-bold text-purple-700">99.98%</span>
                  </div>
                </div>
              </div>

              {/* Floating Accent Widget */}
              <motion.div 
                className="absolute -bottom-6 -left-6 p-4 rounded-2xl bg-white border border-purple-200 shadow-xl backdrop-blur-xl flex items-center gap-3 hidden sm:flex"
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              >
                <div className="p-2.5 rounded-xl bg-purple-50 text-purple-600 border border-purple-100">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-medium">Security Audit</p>
                  <p className="text-sm font-bold text-slate-900">ISO 27001 Certified</p>
                </div>
              </motion.div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};