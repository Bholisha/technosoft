import { SlideIn } from '../components/ui/SlideIn';
import { 
  ArrowLeft, 
  Target, 
  Eye, 
  ShieldCheck, 
  Zap, 
  Code2 
} from 'lucide-react';

export function AboutPage() {
  const teamMembers = [
    {
      name: 'Sanket Rahangadle',
      role: 'Founder & CEO',
      image: '#',
    },
    {
      name: 'Chandraprakash Bopche',
      role: 'Head of Technology',
      image: '#',
    },
    {
      name: 'Mohit Awasare',
      role: 'Lead UI/UX Architect',
      image: '#',
    },
  ];

  const milestones = [
    { year: '2021', title: 'Company Founded', desc: 'Started with a vision to build high-performance web applications.' },
    { year: '2022', title: '50+ Projects Delivered', desc: 'Expanded team and delivered enterprise solutions globally.' },
    { year: '2023', title: 'Global Expansion', desc: 'Partnered with international tech brands and startups.' },
    { year: '2024+', title: 'AI & Next-Gen Tech', desc: 'Integrating modern AI workflows and high-speed infrastructure.' },
  ];

  return (
    <div className="py-12 bg-transparent text-slate-900 min-h-screen relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Back Button */}
        <SlideIn direction="right">
          <a
            href="/"
            className="group inline-flex items-center gap-2 text-xs font-mono text-purple-600 hover:text-purple-700 mb-10 font-semibold transition-colors duration-200"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform duration-200" /> 
            <span>Back to Home</span>
          </a>
        </SlideIn>

        {/* 1. Company Introduction */}
        <SlideIn direction="up">
          <section className="mb-20 text-center max-w-3xl mx-auto">
            <span className="text-purple-600 font-mono text-xs uppercase tracking-widest px-3.5 py-1.5 bg-purple-50 rounded-full border border-purple-200 font-semibold shadow-sm">
              About TechnoSoft
            </span>
            <h1 className="text-4xl lg:text-5xl font-extrabold mt-4 mb-6 leading-tight text-slate-900 tracking-tight">
              Empowering Businesses Through Advanced Software & Digital Engineering
            </h1>
            <p className="text-slate-600 text-base leading-relaxed">
              TechnoSoft is a full-service tech and digital transformation agency. We combine innovative web architecture, user-centric design, and strategic execution to build digital platforms that scale seamlessly.
            </p>
          </section>
        </SlideIn>

        {/* 2. Mission & Vision */}
        <section className="grid md:grid-cols-2 gap-8 mb-24">
          <SlideIn direction="up" delay={0.1}>
            <div className="group p-8 rounded-2xl bg-white/80 backdrop-blur-md border border-purple-100/80 hover-glow-purple shadow-md transition-all duration-300 h-full">
              <div className="p-3 w-fit rounded-xl bg-purple-50 border border-purple-200 text-purple-600 mb-4 group-hover:bg-purple-100 transition-colors duration-300">
                <Target className="w-6 h-6 group-hover:rotate-12 transition-transform duration-300" />
              </div>
              <h2 className="text-2xl font-bold mb-3 text-slate-900 group-hover:text-purple-600 transition-colors duration-300">
                Our Mission
              </h2>
              <p className="text-slate-600 text-sm leading-relaxed">
                To deliver scalable, secure, and intuitive digital solutions that solve real business challenges, accelerate startup growth, and elevate enterprise performance.
              </p>
            </div>
          </SlideIn>

          <SlideIn direction="up" delay={0.2}>
            <div className="group p-8 rounded-2xl bg-white/80 backdrop-blur-md border border-purple-100/80 hover-glow-purple shadow-md transition-all duration-300 h-full">
              <div className="p-3 w-fit rounded-xl bg-purple-50 border border-purple-200 text-purple-600 mb-4 group-hover:bg-purple-100 transition-colors duration-300">
                <Eye className="w-6 h-6 group-hover:scale-110 transition-transform duration-300" />
              </div>
              <h2 className="text-2xl font-bold mb-3 text-slate-900 group-hover:text-purple-600 transition-colors duration-300">
                Our Vision
              </h2>
              <p className="text-slate-600 text-sm leading-relaxed">
                To become a global leader in software innovation—helping brands build modern, high-speed, and reliable technology ecosystems for the future.
              </p>
            </div>
          </SlideIn>
        </section>

        {/* 3. Our Journey */}
        <section className="mb-24">
          <SlideIn direction="up">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-slate-900">Our Journey</h2>
              <p className="text-slate-500 text-xs font-mono mt-2">How we evolved over the years</p>
            </div>
          </SlideIn>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {milestones.map((item, idx) => (
              <SlideIn key={idx} direction="up" delay={idx * 0.12}>
                <div className="group p-6 rounded-2xl bg-white/80 backdrop-blur-md border border-purple-100/80 hover-glow-purple shadow-md transition-all duration-300 h-full">
                  <span className="text-2xl font-mono font-bold text-purple-600 group-hover:scale-105 inline-block transition-transform duration-300">
                    {item.year}
                  </span>
                  <h3 className="text-base font-bold mt-2 mb-1 text-slate-900 group-hover:text-purple-600 transition-colors duration-300">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              </SlideIn>
            ))}
          </div>
        </section>

        {/* 4. Team Section */}
        <section className="mb-24">
          <SlideIn direction="up">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-slate-900">Meet Our Leadership</h2>
              <p className="text-slate-500 text-xs font-mono mt-2">The minds driving innovation at TechnoSoft</p>
            </div>
          </SlideIn>

          <div className="grid md:grid-cols-3 gap-8">
            {teamMembers.map((member, idx) => (
              <SlideIn key={idx} direction="up" delay={idx * 0.15}>
                <div className="group p-6 rounded-2xl bg-white/80 backdrop-blur-md border border-purple-100/80 hover-glow-purple shadow-md text-center transition-all duration-300 h-full">
                  <div className="relative w-24 h-24 mx-auto mb-4 overflow-hidden rounded-full border-2 border-purple-400 p-0.5">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full rounded-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-purple-600 transition-colors duration-300">
                    {member.name}
                  </h3>
                  <p className="text-xs font-mono text-purple-600 font-semibold mt-1">{member.role}</p>
                </div>
              </SlideIn>
            ))}
          </div>
        </section>

        {/* 5. Why Choose TechnoSoft */}
        <SlideIn direction="up" delay={0.2}>
          <section className="p-8 lg:p-12 rounded-3xl bg-purple-50/70 border border-purple-100/80 shadow-sm backdrop-blur-md">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold text-slate-900">Why Choose TechnoSoft?</h2>
              <p className="text-slate-500 text-xs font-mono mt-2">What sets our software services apart</p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="group p-6 rounded-2xl bg-white/90 border border-purple-100/80 hover-glow-purple shadow-sm transition-all duration-300">
                <ShieldCheck className="w-8 h-8 text-purple-600 mb-3 group-hover:scale-110 transition-transform duration-300" />
                <h3 className="text-base font-bold mb-2 text-slate-900 group-hover:text-purple-600 transition-colors duration-300">
                  99.9% Uptime & Support
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Reliable deployment pipelines and active server maintenance for seamless performance.
                </p>
              </div>

              <div className="group p-6 rounded-2xl bg-white/90 border border-purple-100/80 hover-glow-purple shadow-sm transition-all duration-300">
                <Zap className="w-8 h-8 text-purple-600 mb-3 group-hover:rotate-12 transition-transform duration-300" />
                <h3 className="text-base font-bold mb-2 text-slate-900 group-hover:text-purple-600 transition-colors duration-300">
                  Lightning Fast Architecture
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Engineered with clean code and modern frameworks for high speed and quick load times.
                </p>
              </div>

              <div className="group p-6 rounded-2xl bg-white/90 border border-purple-100/80 hover-glow-purple shadow-sm transition-all duration-300">
                <Code2 className="w-8 h-8 text-purple-600 mb-3 group-hover:-rotate-12 transition-transform duration-300" />
                <h3 className="text-base font-bold mb-2 text-slate-900 group-hover:text-purple-600 transition-colors duration-300">
                  Custom-Built Platforms
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Tailor-made software aligned specifically with your unique business goals.
                </p>
              </div>
            </div>
          </section>
        </SlideIn>

      </div>
    </div>
  );
}