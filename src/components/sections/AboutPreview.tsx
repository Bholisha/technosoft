import { SlideIn } from '../ui/SlideIn';
import { ShieldCheck, Award, Users, Rocket, ArrowRight } from 'lucide-react';
import { Link } from "react-router-dom";

export function AboutPreview() {
  const highlights = [
    {
      icon: <ShieldCheck className="w-6 h-6 text-purple-600 group-hover:scale-110 transition-transform duration-300" />,
      title: "99.9% Uptime Support",
      description: "Continuous server monitoring, maintenance, and technical backup."
    },
    {
      icon: <Award className="w-6 h-6 text-purple-600 group-hover:rotate-12 transition-transform duration-300" />,
      title: "Enterprise Quality",
      description: "Clean, scalable, and secure codebase built using modern technologies."
    },
    {
      icon: <Users className="w-6 h-6 text-purple-600 group-hover:scale-110 transition-transform duration-300" />,
      title: "Dedicated Team",
      description: "Experienced engineers and UI designers focused on business growth."
    },
    {
      icon: <Rocket className="w-6 h-6 text-purple-600 group-hover:-rotate-12 transition-transform duration-300" />,
      title: "Fast Delivery",
      description: "Agile development workflow ensuring on-time project launches."
    }
  ];

  return (
    <section id="about" className="py-24 bg-transparent border-y border-purple-100/80 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Header Section - Slide Up */}
        <SlideIn direction="up">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-purple-600 font-mono text-xs uppercase tracking-widest px-3.5 py-1.5 bg-purple-50 rounded-full border border-purple-200 font-semibold shadow-sm">
              About TechnoSoft
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold mt-4 mb-4 text-slate-900">
              Building High-Impact Digital Platforms
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              TechnoSoft is a modern software and web development agency. We craft custom web applications, enterprise software solutions, and high-converting digital experiences tailored for growing businesses.
            </p>
          </div>
        </SlideIn>

        {/* Highlights Cards - Staggered Slide Up */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {highlights.map((item, index) => (
            <SlideIn key={index} direction="up" delay={index * 0.12}>
              <div className="p-6 rounded-2xl bg-white/80 border border-purple-100/80 hover-glow-purple shadow-md transition-all duration-300 group h-full flex flex-col justify-between">
                <div>
                  <div className="p-3 w-fit rounded-xl bg-purple-50 border border-purple-200 mb-4 group-hover:bg-purple-100 transition-colors duration-300">
                    {item.icon}
                  </div>
                  <h3 className="text-base font-bold text-slate-900 mb-2 group-hover:text-purple-600 transition-colors duration-300">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </SlideIn>
          ))}
        </div>

        {/* Metrics Bar - Slide Up */}
        <SlideIn direction="up" delay={0.3}>
          <div className="bg-purple-50/70 border border-purple-100 rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-8 shadow-sm backdrop-blur-md">

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 text-center sm:text-left w-full md:w-auto">
              <div>
                <h4 className="text-2xl lg:text-3xl font-bold text-purple-600 font-mono">50+</h4>
                <p className="text-xs text-slate-600 mt-1">Projects Delivered</p>
              </div>
              <div>
                <h4 className="text-2xl lg:text-3xl font-bold text-purple-600 font-mono">99.9%</h4>
                <p className="text-xs text-slate-600 mt-1">Client Satisfaction</p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <h4 className="text-2xl lg:text-3xl font-bold text-purple-600 font-mono">24/7</h4>
                <p className="text-xs text-slate-600 mt-1">Technical Support</p>
              </div>
            </div>

            <div>
              <Link
                to="/about"
                className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-mono text-xs font-bold transition-all duration-300 shadow-lg shadow-purple-500/20 hover-glow-purple shrink-0"
              >
                <span>Read Full Story</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
            </div>

          </div>
        </SlideIn>

      </div>
    </section>
  );
}