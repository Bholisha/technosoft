import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SlideIn } from '../ui/SlideIn';
import { 
  Globe, 
  Code2, 
  Smartphone, 
  Palette, 
  Megaphone, 
  Search, 
  Target, 
  Share2, 
  Sparkles, 
  Paintbrush, 
  ArrowRight 
} from 'lucide-react';

export function Services() {
  const [activeCategory, setActiveCategory] = useState<'all' | 'tech' | 'marketing' | 'design'>('all');

  const services = [
    {
      id: 'website-dev',
      title: 'Website Development',
      category: 'tech',
      icon: <Globe className="w-6 h-6 text-purple-600 group-hover:rotate-12 transition-transform duration-300" />,
      desc: 'High-performance, modern websites built with Next.js, React, and responsive architectures engineered for scale.',
      tag: 'Core Engineering'
    },
    {
      id: 'software-dev',
      title: 'Software Development',
      category: 'tech',
      icon: <Code2 className="w-6 h-6 text-purple-600 group-hover:scale-110 transition-transform duration-300" />,
      desc: 'Custom enterprise software, API integrations, microservices, and backend architecture built for low latency.',
      tag: 'Enterprise'
    },
    {
      id: 'mobile-dev',
      title: 'Mobile App Development',
      category: 'tech',
      icon: <Smartphone className="w-6 h-6 text-purple-600 group-hover:-rotate-12 transition-transform duration-300" />,
      desc: 'Cross-platform iOS and Android mobile applications built using React Native & Flutter with smooth UI/UX.',
      tag: 'iOS / Android'
    },
    {
      id: 'ui-ux',
      title: 'UI/UX Design',
      category: 'design',
      icon: <Palette className="w-6 h-6 text-purple-600 group-hover:scale-110 transition-transform duration-300" />,
      desc: 'User-centric product designs, interactive wireframes, and scalable design systems tailored for maximum conversion.',
      tag: 'Design Systems'
    },
    {
      id: 'digital-marketing',
      title: 'Digital Marketing',
      category: 'marketing',
      icon: <Megaphone className="w-6 h-6 text-purple-600 group-hover:rotate-12 transition-transform duration-300" />,
      desc: 'Data-driven growth strategies, programmatic customer acquisition funnels, and performance marketing campaigns.',
      tag: 'Growth Engine'
    },
    {
      id: 'seo',
      title: 'SEO (Search Engine Optimization)',
      category: 'marketing',
      icon: <Search className="w-6 h-6 text-purple-600 group-hover:scale-110 transition-transform duration-300" />,
      desc: 'Technical SEO, programmatic content strategies, and link building to rank your brand on top of search engines.',
      tag: 'Organic Traffic'
    },
    {
      id: 'google-ads',
      title: 'Google Ads',
      category: 'marketing',
      icon: <Target className="w-6 h-6 text-purple-600 group-hover:rotate-45 transition-transform duration-300" />,
      desc: 'High-ROI PPC campaigns, search & display ads optimization targeting high-intent commercial keywords.',
      tag: 'PPC / Performance'
    },
    {
      id: 'social-media',
      title: 'Social Media Marketing',
      category: 'marketing',
      icon: <Share2 className="w-6 h-6 text-purple-600 group-hover:scale-110 transition-transform duration-300" />,
      desc: 'Targeted social media strategies across Meta, LinkedIn, and YouTube to build high-converting audience engagement.',
      tag: 'Brand Reach'
    },
    {
      id: 'branding',
      title: 'Branding',
      category: 'design',
      icon: <Sparkles className="w-6 h-6 text-purple-600 group-hover:rotate-12 transition-transform duration-300" />,
      desc: 'Complete corporate brand identity, brand guidelines, typography, tone of voice, and visual positioning.',
      tag: 'Brand Identity'
    },
    {
      id: 'graphic-designing',
      title: 'Graphic Designing',
      category: 'design',
      icon: <Paintbrush className="w-6 h-6 text-purple-600 group-hover:-rotate-12 transition-transform duration-300" />,
      desc: 'High-fidelity marketing collateral, social media assets, banners, pitch decks, and custom vector illustrations.',
      tag: 'Visual Assets'
    }
  ];

  const filteredServices = activeCategory === 'all' 
    ? services 
    : services.filter(s => s.category === activeCategory);

  const tabs = [
    { id: 'all', label: 'All Capabilities' },
    { id: 'tech', label: 'Development & Software' },
    { id: 'marketing', label: 'Digital Marketing & Growth' },
    { id: 'design', label: 'Design & Branding' },
  ];

  return (
    <section id="services" className="py-24 bg-transparent text-slate-900 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Heading Slide In */}
        <SlideIn direction="up">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-purple-600 font-mono text-xs uppercase tracking-widest px-3.5 py-1.5 bg-purple-50 rounded-full border border-purple-200 font-semibold shadow-sm">
              Capabilities
            </span>
            <h2 className="text-3xl lg:text-5xl font-bold mt-4 mb-4 text-slate-900">
              End-to-End Digital Solutions
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              From enterprise software engineering to high-converting digital marketing and visual design.
            </p>
          </div>
        </SlideIn>

        {/* Filter Tabs Slide In */}
        <SlideIn direction="up" delay={0.15}>
          <div className="flex justify-center items-center gap-2 mb-14 flex-wrap">
            {tabs.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveCategory(tab.id as any)}
                  className={`relative px-4 py-2 rounded-xl font-mono text-xs transition duration-300 z-10 ${
                    isActive
                      ? 'text-white font-bold'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-purple-50'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeFilterTab"
                      className="absolute inset-0 bg-purple-600 rounded-xl shadow-md shadow-purple-500/20 -z-10"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  {tab.label}
                </button>
              );
            })}
          </div>
        </SlideIn>

        {/* Cards Grid with Staggered Sliding */}
        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service, index) => (
              <SlideIn 
                key={service.id} 
                direction="up" 
                delay={(index % 3) * 0.1} // Row basis staggered delay
              >
                <div className="group relative p-7 rounded-2xl bg-white/80 border border-purple-100/80 hover-glow-purple backdrop-blur-xl flex flex-col justify-between shadow-md h-full">
                  <div>
                    <div className="flex justify-between items-start mb-6">
                      <div className="p-3.5 rounded-xl bg-purple-50 border border-purple-200 shadow-inner group-hover:bg-purple-100 transition-colors duration-300">
                        {service.icon}
                      </div>
                      <span className="text-[10px] font-mono font-semibold text-purple-700 bg-purple-50 px-3 py-1 rounded-full border border-purple-100 shadow-sm">
                        {service.tag}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-slate-900 mb-2.5 group-hover:text-purple-600 transition duration-300">
                      {service.title}
                    </h3>
                    <p className="text-slate-600 text-xs leading-relaxed mb-6">
                      {service.desc}
                    </p>
                  </div>

                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 text-xs font-mono text-slate-700 group-hover:text-purple-600 transition-colors duration-300 pt-2 border-t border-purple-50"
                  >
                    <span>Inquire Service</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform duration-300 text-purple-600" />
                  </a>
                </div>
              </SlideIn>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}