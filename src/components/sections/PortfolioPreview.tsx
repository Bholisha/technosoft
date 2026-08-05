import { SlideIn } from '../ui/SlideIn';
import { ArrowRight, ExternalLink, Sparkles } from 'lucide-react';
import { Link } from "react-router-dom";

export function PortfolioPreview() {
  const featuredProjects = [
    {
      title: 'E-Commerce Platform',
      category: 'Web Development',
      image: 'https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&q=80&w=800',
      description: 'A modern, high-speed e-commerce solution built with custom checkout experience.',
      tags: ['React', 'Node.js', 'Tailwind CSS'],
      link: '#'
    },
    {
      title: 'SaaS Dashboard',
      category: 'UI/UX Design',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800',
      description: 'Interactive analytics dashboard designed for real-time monitoring and reporting.',
      tags: ['Figma', 'React', 'Tailwind CSS'],
      link: '#'
    },
    {
      title: 'AI Content Generator',
      category: 'Software Engineering',
      image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800',
      description: 'Automated AI platform assisting teams with fast content and graphics generation.',
      tags: ['Next.js', 'OpenAI API', 'TypeScript'],
      link: '#'
    }
  ];

  return (
    <section id="portfolio" className="py-24 bg-transparent relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Header Slide */}
        <SlideIn direction="up">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-flex items-center gap-1.5 text-purple-700 font-mono text-xs font-semibold uppercase tracking-widest px-3.5 py-1.5 bg-purple-50 rounded-full border border-purple-200 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-purple-600 animate-pulse" /> Portfolio
            </span>
            <h2 className="text-3xl lg:text-5xl font-extrabold mt-4 mb-4 text-slate-900 tracking-tight">
              Featured <span className="text-purple-600">Projects</span>
            </h2>
            <p className="text-slate-600 text-sm lg:text-base leading-relaxed">
              A quick glimpse of high-performance digital products and scalable web solutions engineered for our clients.
            </p>
          </div>
        </SlideIn>

        {/* Projects Cards Staggered Slide */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {featuredProjects.map((project, index) => (
            <SlideIn key={index} direction="up" delay={index * 0.15}>
              <div className="group relative rounded-2xl bg-white/80 border border-purple-100/80 hover-glow-purple shadow-md transition-all duration-300 flex flex-col justify-between overflow-hidden h-full">
                <div>
                  <div className="relative h-52 overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    <span className="absolute top-3 left-3 text-[10px] font-mono font-semibold uppercase tracking-wider bg-white/90 backdrop-blur-md text-purple-700 px-3 py-1 rounded-full border border-purple-100 shadow-sm">
                      {project.category}
                    </span>

                    <a
                      href={project.link}
                      className="absolute top-3 right-3 p-2.5 rounded-full bg-white text-purple-700 hover:bg-purple-600 hover:text-white transition-all duration-300 shadow-md opacity-0 group-hover:opacity-100 group-hover:scale-105"
                      title="View Project"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-bold text-slate-900 group-hover:text-purple-600 transition-colors duration-300 mb-2">
                      {project.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed mb-6">
                      {project.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-0">
                  <div className="flex flex-wrap gap-2 pt-4 border-t border-purple-50">
                    {project.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-[11px] font-mono font-medium text-purple-700 bg-purple-50 hover:bg-purple-100 px-2.5 py-1 rounded-md border border-purple-100 transition-colors duration-200"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </SlideIn>
          ))}
        </div>

        {/* CTA Button Slide */}
        <SlideIn direction="up" delay={0.3}>
          <div className="text-center">
            <Link
              to="/portfolio"
              className="group inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-mono text-xs font-bold transition-all duration-300 shadow-lg shadow-purple-500/25 hover-glow-purple"
            >
              <span>View All Works</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
            </Link>
          </div>
        </SlideIn>

      </div>
    </section>
  );
}