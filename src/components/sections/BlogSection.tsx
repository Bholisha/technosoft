import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SlideIn } from '../ui/SlideIn';
import { X, ArrowRight, Calendar, User } from 'lucide-react';

interface BlogPost {
  id: number;
  title: string;
  category: string;
  date: string;
  author: string;
  summary: string;
  content: string;
  image: string;
}

export function BlogSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activePost, setActivePost] = useState<BlogPost | null>(null);

  const posts: BlogPost[] = [
    {
      id: 1,
      title: "Building Micro-frontends with Next.js & Edge Runtime",
      category: "Engineering",
      date: "Aug 01, 2026",
      author: "Aarav Sharma",
      summary: "How to decouple large web systems into scalable micro-frontends without sacrificing performance.",
      content: "Micro-frontends allow engineering teams to scale independently. By combining Next.js App Router with Vercel Edge networks, response latency drops below 20ms worldwide...",
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 2,
      title: "Mastering Technical SEO for Enterprise Platforms",
      category: "Marketing",
      date: "Jul 28, 2026",
      author: "Riya Kapoor",
      summary: "Key strategies for programmatic SEO, server-side rendering, and crawl budget optimization.",
      content: "Enterprise platforms with millions of pages face unique crawling challenges. Optimizing sitemaps, dynamic canonicals, and Core Web Vitals guarantees fast search indexation...",
      image: "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 3,
      title: "Design Systems in Figma for Scalable SaaS Products",
      category: "UI/UX Design",
      date: "Jul 20, 2026",
      author: "Vikram Patel",
      summary: "Creating dynamic tokens, auto-layout components, and developer handoff processes.",
      content: "A unified design system bridges design and development. Leveraging Figma variable modes speeds up dark mode implementation and brand customization across platforms...",
      image: "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&w=800&q=80"
    }
  ];

  const categories = ["All", "Engineering", "Marketing", "UI/UX Design"];

  const filteredPosts = selectedCategory === "All" 
    ? posts 
    : posts.filter(p => p.category === selectedCategory);

  return (
    <section id="blog" className="py-24 bg-transparent border-y border-purple-100/80 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header Section - Slide Up */}
        <SlideIn direction="up">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-purple-600 font-mono text-xs uppercase tracking-widest px-3.5 py-1.5 bg-purple-50 rounded-full border border-purple-200 font-semibold shadow-sm">
              Insights
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold mt-4 mb-2 text-slate-900">
              Technical Blog & Articles
            </h2>
            <p className="text-slate-600 text-sm">
              Deep dives into software architecture, growth marketing, and UI/UX.
            </p>
          </div>
        </SlideIn>

        {/* Filter Categories - Slide Up */}
        <SlideIn direction="up" delay={0.15}>
          <div className="flex justify-center gap-2 mb-12 flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-1.5 rounded-xl font-mono text-xs transition-all duration-300 ${
                  selectedCategory === cat
                    ? 'bg-purple-600 text-white font-bold shadow-md shadow-purple-500/20'
                    : 'bg-white border border-purple-100/80 text-slate-600 hover:bg-purple-50 hover:text-slate-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </SlideIn>

        {/* Blog Cards Grid - Staggered Slide Up */}
        <div className="grid md:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredPosts.map((post, index) => (
              <SlideIn key={post.id} direction="up" delay={index * 0.12}>
                <motion.div
                  layout
                  className="group rounded-2xl bg-white/80 border border-purple-100/80 hover-glow-purple overflow-hidden flex flex-col justify-between shadow-md transition-all duration-300 h-full"
                >
                  <div>
                    <div className="relative h-44 overflow-hidden">
                      <img 
                        src={post.image} 
                        alt={post.title} 
                        className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out" 
                      />
                    </div>
                    <div className="p-6">
                      <span className="text-[10px] font-mono text-purple-700 bg-purple-50 px-2.5 py-1 rounded-md border border-purple-100 font-semibold">
                        {post.category}
                      </span>
                      <h3 className="text-lg font-bold text-slate-900 mt-3 mb-2 group-hover:text-purple-600 transition-colors duration-300">
                        {post.title}
                      </h3>
                      <p className="text-slate-600 text-xs leading-relaxed mb-4">
                        {post.summary}
                      </p>
                    </div>
                  </div>

                  <div className="p-6 pt-0 flex justify-between items-center border-t border-purple-50/80 mt-4">
                    <span className="text-[11px] font-mono text-slate-500">{post.date}</span>
                    <button
                      onClick={() => setActivePost(post)}
                      className="inline-flex items-center gap-1.5 text-xs font-mono text-purple-600 hover:text-purple-700 font-semibold group/btn"
                    >
                      <span>Read Article</span> 
                      <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform duration-300" />
                    </button>
                  </div>
                </motion.div>
              </SlideIn>
            ))}
          </AnimatePresence>
        </div>

        {/* Post Modal */}
        <AnimatePresence>
          {activePost && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 10 }}
                className="bg-white border border-purple-100 rounded-2xl max-w-2xl w-full p-6 md:p-8 relative max-h-[85vh] overflow-y-auto shadow-2xl"
              >
                <button
                  onClick={() => setActivePost(null)}
                  className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-900 rounded-full hover:bg-slate-100 transition-colors duration-200"
                >
                  <X className="w-5 h-5" />
                </button>

                <span className="text-xs font-mono font-semibold text-purple-600">{activePost.category}</span>
                <h2 className="text-2xl font-bold text-slate-900 mt-2 mb-4">{activePost.title}</h2>
                
                <div className="flex gap-4 text-xs font-mono text-slate-500 mb-6">
                  <span className="flex items-center gap-1"><User className="w-3.5 h-3.5 text-purple-600" /> {activePost.author}</span>
                  <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5 text-purple-600" /> {activePost.date}</span>
                </div>

                <img src={activePost.image} alt={activePost.title} className="w-full h-56 object-cover rounded-xl mb-6 shadow-sm" />
                <p className="text-slate-700 text-sm leading-relaxed">{activePost.content}</p>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}