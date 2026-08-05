import { useEffect, useState } from 'react';

export function Background3D() {
  const [mousePos, setMousePos] = useState({ x: -500, y: -500 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Dynamic Cursor Spotlight Mesh */}
      <div
        className="absolute w-[600px] h-[600px] rounded-full bg-gradient-to-r from-purple-500/20 via-fuchsia-400/15 to-indigo-500/10 blur-[130px] transition-transform duration-100 ease-out"
        style={{
          transform: `translate(${mousePos.x - 300}px, ${mousePos.y - 300}px)`,
        }}
      />

      {/* Floating Ambient Blobs */}
      <div className="absolute top-1/4 -left-20 w-[30rem] h-[30rem] bg-purple-300/20 rounded-full blur-[120px] animate-purple-glow-1" />
      <div className="absolute top-2/3 -right-20 w-[35rem] h-[35rem] bg-fuchsia-300/20 rounded-full blur-[140px] animate-purple-glow-2" />
    </div>
  );
}