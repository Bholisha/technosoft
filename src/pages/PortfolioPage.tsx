import { SlideIn } from '../components/ui/SlideIn';
import { ArrowLeft, ExternalLink, Sparkles } from 'lucide-react';

export function PortfolioPage() {
  const allProjects = [
    {
      title: 'E-Commerce Platform',
      category: 'Web Development',
      image: 'https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&q=80&w=800',
      description: 'A modern, high-speed e-commerce solution with custom checkout and dashboard analytics.',
      tags: ['React', 'Node.js', 'Tailwind CSS', 'Stripe'],
      link: '#'
    },
    {
      title: 'SaaS Dashboard Design',
      category: 'UI/UX Design',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800',
      description: 'Interactive analytics dashboard designed for real-time monitoring and team collaboration.',
      tags: ['Figma', 'React', 'Tailwind CSS'],
      link: '#'
    },
    {
      title: 'AI Content Generator',
      category: 'Software Engineering',
      image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800',
      description: 'AI-driven application helping creators auto-generate marketing materials.',
      tags: ['Next.js', 'OpenAI API', 'TypeScript'],
      link: '#'
    },
    {
      title: 'Mobile Banking App',
      category: 'Mobile & Web',
      image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=800',
      description: 'Secure, clean mobile-responsive digital banking experience for enterprise clients.',
      tags: ['React Native', 'Node.js', 'PostgreSQL'],
      link: '#'
    },
    {
      title: 'Real Estate Portal',
      category: 'Web Development',
      image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=800',
      description: 'Property search portal with interactive map filtering and instant booking.',
      tags: ['React', 'Tailwind CSS', 'Google Maps API'],
      link: '#'
    },
    {
      title: 'Healthcare CRM',
      category: 'Custom Software',
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800',
      description: 'Custom CRM platform for patient management and medical record tracking.',
      tags: ['TypeScript', 'Express', 'MongoDB'],
      link: '#'
    }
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

        {/* Header */}
        <SlideIn direction="up">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-flex items-center gap-1.5 text-purple-700 font-mono text-xs font-semibold uppercase tracking-widest px-3.5 py-1.5 bg-purple-50 rounded-full border border-purple-200 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-purple-600 animate-pulse" /> Our Portfolio
            </span>
            <h1 className="text-4xl lg:text-5xl font-extrabold mt-4 mb-4 text-slate-900 tracking-tight">
              Our Featured Work & Case Studies
            </h1>
            <p className="text-slate-600 text-sm leading-relaxed">
              Explore our end-to-end digital projects, custom software platforms, and modern web applications built for scale.
            </p>
          </div>
        </SlideIn>

        {/* All Projects Grid with Staggered Scroll Slide */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {allProjects.map((project, index) => (
            <SlideIn key={index} direction="up" delay={(index % 3) * 0.12}>
              <div
                className="group relative rounded-2xl bg-white/80 backdrop-blur-md border border-purple-100/80 hover-glow-purple shadow-md transition-all duration-300 overflow-hidden flex flex-col justify-between h-full"
              >
                <div>
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    <span className="absolute top-3 left-3 text-[10px] font-mono font-semibold uppercase tracking-wider bg-white/90 backdrop-blur-md text-purple-700 px-3 py-1 rounded-full border border-purple-100 shadow-sm">
                      {project.category}
                    </span>
                  </div>

                  <div className="p-6">
                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-purple-600 transition-colors duration-300 mb-2">
                      {project.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed mb-4">
                      {project.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-0">
                  <div className="flex flex-wrap gap-1.5 mb-6 pt-4 border-t border-purple-50/80">
                    {project.tags.map((tag, tIdx) => (
                      <span key={tIdx} className="text-[11px] font-mono font-medium text-purple-700 bg-purple-50 hover:bg-purple-100 px-2.5 py-1 rounded-md border border-purple-100 transition-colors duration-200">
                        #{tag}
                      </span>
                    ))}
                  </div>

                  <a
                    href={project.link}
                    className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-purple-600 hover:text-purple-700 transition-all duration-200 group/link"
                  >
                    <span>View Project</span> 
                    <ExternalLink className="w-3.5 h-3.5 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform duration-200" />
                  </a>
                </div>
              </div>
            </SlideIn>
          ))}
        </div>

      </div>
    </div>
  );
}