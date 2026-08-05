import { SlideIn } from '../ui/SlideIn';
import { Cpu, Zap, Lock, Scaling } from 'lucide-react';

export function WhyChooseUs() {
  const reasons = [
    { 
      icon: <Zap className="w-6 h-6 text-purple-600 group-hover:scale-110 transition-transform duration-300" />, 
      title: "Ultra Low Latency", 
      desc: "Optimized infrastructure ensuring blazing fast global edge delivery." 
    },
    { 
      icon: <Scaling className="w-6 h-6 text-purple-600 group-hover:rotate-12 transition-transform duration-300" />, 
      title: "Elastic Scaling", 
      desc: "Auto-scaling microservices architecture built for heavy concurrent loads." 
    },
    { 
      icon: <Lock className="w-6 h-6 text-purple-600 group-hover:scale-110 transition-transform duration-300" />, 
      title: "Zero-Trust Security", 
      desc: "End-to-end encryption, automated audit logs, and compliance standards." 
    },
    { 
      icon: <Cpu className="w-6 h-6 text-purple-600 group-hover:-rotate-12 transition-transform duration-300" />, 
      title: "Modern Tech Stack", 
      desc: "Engineered using Next.js, Go, Docker, Kubernetes, and AWS Edge." 
    }
  ];

  return (
    <section id="why-us" className="py-20 bg-transparent relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header Section - Slide Up */}
        <SlideIn direction="up">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-purple-600 font-mono text-xs uppercase tracking-widest px-3.5 py-1.5 bg-purple-50 rounded-full border border-purple-200 font-semibold shadow-sm">
              The Advantage
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold mt-4 mb-4 text-slate-900">
              Why Tech Leaders Partner With Us
            </h2>
          </div>
        </SlideIn>

        {/* Advantage Cards - Staggered Slide Up */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((r, i) => (
            <SlideIn key={i} direction="up" delay={i * 0.12}>
              <div className="p-6 rounded-2xl bg-white/80 backdrop-blur-md border border-purple-100/80 hover-glow-purple shadow-md transition-all duration-300 group h-full flex flex-col justify-between">
                <div>
                  <div className="p-3 bg-purple-50 border border-purple-200 rounded-xl w-fit mb-4 group-hover:bg-purple-100 transition-colors duration-300">
                    {r.icon}
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-purple-600 transition-colors duration-300">
                    {r.title}
                  </h3>
                  <p className="text-slate-600 text-xs leading-relaxed">
                    {r.desc}
                  </p>
                </div>
              </div>
            </SlideIn>
          ))}
        </div>

      </div>
    </section>
  );
}