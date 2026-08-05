import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Terminal } from 'lucide-react';

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/#about' },
    { name: 'Services', href: '/#services' },
    { name: 'Portfolio', href: '/#portfolio' },
    { name: 'Blog', href: '/#blog' },
    { name: 'Careers', href: '/#careers' },
    { name: 'Contact', href: '/#contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-purple-100">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 font-mono font-bold text-xl text-slate-900">
          <Terminal className="w-6 h-6 text-purple-600" />
          <span>Techno<span className="text-purple-600">Soft</span></span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-xs font-mono text-slate-600 hover:text-purple-600 transition-colors"
            >
              {link.name}
            </a>
          ))}

          {/* Get Quote Button */}
          <a
            href="/#contact"
            className="px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-700 text-white text-xs font-mono font-bold transition shadow-md shadow-purple-500/20 hover:shadow-purple-500/30"
          >
            Get Quote
          </a>
        </nav>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden p-2 text-slate-700 hover:text-purple-600"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="lg:hidden bg-white/95 border-b border-purple-100 px-6 py-6 flex flex-col gap-4 shadow-xl">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-sm font-mono text-slate-700 hover:text-purple-600 transition"
            >
              {link.name}
            </a>
          ))}

          <a
            href="/#contact"
            onClick={() => setIsOpen(false)}
            className="mt-2 text-center py-2.5 rounded-lg bg-purple-600 text-white font-mono font-bold text-xs shadow-md shadow-purple-500/20"
          >
            Get Quote
          </a>
        </div>
      )}
    </header>
  );
}