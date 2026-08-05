import { SlideIn } from '../ui/SlideIn';

export function Technologies() {
  const row1Tools = [
    { name: 'React', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
    { name: 'Next.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg' },
    { name: 'TypeScript', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' },
    { name: 'JavaScript', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
    { name: 'HTML5', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
    { name: 'CSS3', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
    { name: 'Tailwind CSS', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg' },
    { name: 'Flutter', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg' },
    { name: 'WordPress', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/wordpress/wordpress-plain.svg' },
    { name: 'Node.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
    { name: 'Express.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg' },
    { name: 'MongoDB', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
    { name: 'PostgreSQL', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg' },
    { name: 'AWS', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg' },
    { name: 'Docker', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg' },
  ];

  const row2Tools = [
    { name: 'Figma', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg' },
    { name: 'Photoshop', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/photoshop/photoshop-original.svg' },
    { name: 'Illustrator', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/illustrator/illustrator-line.svg' },
    { name: 'Canva', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/canva/canva-original.svg' },
    { name: 'Semrush', logo: 'https://cdn.simpleicons.org/semrush/FF642D' },
    { name: 'Google Analytics', logo: 'https://cdn.simpleicons.org/googleanalytics/E37400' },
    { name: 'Git', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
    { name: 'GitHub', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg' },
    { name: 'Postman', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg' },
    { name: 'VS Code', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg' },
  ];

  const row1Duplicated = [...row1Tools, ...row1Tools];
  const row2Duplicated = [...row2Tools, ...row2Tools];

  return (
    <section id="technologies" className="py-24 bg-transparent text-slate-900 relative overflow-hidden">
      
      {/* GPU Accelerated Smooth Keyframe Animations */}
      <style>{`
        @keyframes marquee-left {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
        @keyframes marquee-right {
          0% { transform: translate3d(-50%, 0, 0); }
          100% { transform: translate3d(0, 0, 0); }
        }
        .animate-marquee-left {
          display: flex;
          width: max-content;
          will-change: transform;
          animation: marquee-left 60s linear infinite;
        }
        .animate-marquee-right {
          display: flex;
          width: max-content;
          will-change: transform;
          animation: marquee-right 50s linear infinite;
        }
        .marquee-container:hover .animate-marquee-left,
        .marquee-container:hover .animate-marquee-right {
          animation-play-state: paused;
        }
      `}</style>

      {/* Header Section - Slide Up */}
      <SlideIn direction="up">
        <div className="max-w-7xl mx-auto px-6 mb-16 text-center relative z-10">
          <span className="text-purple-600 font-mono text-xs uppercase tracking-widest px-3.5 py-1.5 bg-purple-50 rounded-full border border-purple-200 font-semibold shadow-sm">
            Tech Stack & Tools
          </span>
          <h2 className="text-3xl lg:text-5xl font-bold mt-4 mb-4 text-slate-900">
            Powered By Modern Technologies
          </h2>
          <p className="text-slate-600 text-sm leading-relaxed max-w-2xl mx-auto">
            We leverage industry-standard frameworks, cloud infrastructure, design, and marketing software to build high-converting digital products.
          </p>
        </div>
      </SlideIn>

      <div className="relative w-full overflow-hidden space-y-6">
        
        {/* ROW 1: Right to Left */}
        <div className="marquee-container overflow-hidden w-full py-2">
          <div className="animate-marquee-left gap-6 pr-6">
            {row1Duplicated.map((tool, index) => (
              <div
                key={`row1-${index}`}
                className="flex items-center gap-3 px-6 py-3.5 rounded-2xl bg-white/80 backdrop-blur-md border border-purple-100/80 hover-glow-purple shadow-md transition-all duration-300 ease-out group shrink-0 cursor-pointer"
              >
                <img
                  src={tool.logo}
                  alt={tool.name}
                  className="w-7 h-7 object-contain grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-300"
                />
                <span className="text-sm font-semibold text-slate-700 group-hover:text-purple-600 transition-colors duration-300 whitespace-nowrap">
                  {tool.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* ROW 2: Left to Right */}
        <div className="marquee-container overflow-hidden w-full py-2">
          <div className="animate-marquee-right gap-6 pr-6">
            {row2Duplicated.map((tool, index) => (
              <div
                key={`row2-${index}`}
                className="flex items-center gap-3 px-6 py-3.5 rounded-2xl bg-white/80 backdrop-blur-md border border-purple-100/80 hover-glow-purple shadow-md transition-all duration-300 ease-out group shrink-0 cursor-pointer"
              >
                <img
                  src={tool.logo}
                  alt={tool.name}
                  className="w-7 h-7 object-contain grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-300"
                />
                <span className="text-sm font-semibold text-slate-700 group-hover:text-purple-600 transition-colors duration-300 whitespace-nowrap">
                  {tool.name}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}