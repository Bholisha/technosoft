import { SlideIn } from '../ui/SlideIn';
import { Quote } from 'lucide-react';

export function Testimonials() {
  const reviews = [
    { 
      quote: "TechnoSoft transformed our legacy setup into a cloud-native engine. Our server costs dropped 40%.", 
      author: "Alex Rivera", 
      role: "CTO @ PayPulse" 
    },
    { 
      quote: "Flawless UI execution and rapid delivery speed. They are our go-to engineering partners.", 
      author: "Sarah Jenkins", 
      role: "Head of Product @ CloudScale" 
    }
  ];

  return (
    <section id="testimonials" className="py-20 bg-transparent relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header Section - Slide Up */}
        <SlideIn direction="up">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-purple-600 font-mono text-xs uppercase tracking-widest px-3.5 py-1.5 bg-purple-50 rounded-full border border-purple-200 font-semibold shadow-sm">
              Testimonials
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold mt-4 mb-4 text-slate-900">
              Trusted by Technical Leadership
            </h2>
          </div>
        </SlideIn>

        {/* Testimonial Cards - Staggered Slide Up */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {reviews.map((r, i) => (
            <SlideIn key={i} direction="up" delay={i * 0.15}>
              <div className="group relative p-8 rounded-2xl bg-white/80 backdrop-blur-md border border-purple-100/80 hover-glow-purple shadow-md transition-all duration-300 flex flex-col justify-between h-full">
                
                <div>
                  <Quote className="w-8 h-8 text-purple-200 group-hover:text-purple-400 transition-colors duration-300 mb-4" />
                  <p className="text-slate-700 italic text-sm leading-relaxed mb-6">
                    "{r.quote}"
                  </p>
                </div>

                <div className="pt-4 border-t border-purple-50/80">
                  <div className="font-bold text-slate-900 group-hover:text-purple-600 transition-colors duration-300">
                    {r.author}
                  </div>
                  <div className="text-xs text-purple-600 font-mono font-semibold mt-0.5">
                    {r.role}
                  </div>
                </div>

              </div>
            </SlideIn>
          ))}
        </div>

      </div>
    </section>
  );
}