import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CustomCursor } from './components/layout/CustomCursor';
import { CursorGlow } from './components/layout/CursorGlow';
import { Header } from './components/layout/Header';
import { Scroll3DRibbon } from './components/layout/Scroll3DRibbon';
import { Hero } from './components/sections/Hero';
import { AboutPreview } from './components/sections/AboutPreview';
import { WhyChooseUs } from './components/sections/WhyChooseUs';
import { Services } from './components/sections/Services';
import { Technologies } from './components/sections/Technologies';
import { Process } from './components/sections/Process';
import { PortfolioPreview } from './components/sections/PortfolioPreview';
import { BlogSection } from './components/sections/BlogSection';
import { CareersSection } from './components/sections/CareersSection';
import { Testimonials } from './components/sections/Testimonials';
import { FAQPreview } from './components/sections/FAQPreview';
import { Contact } from './components/sections/Contact';
import { Footer } from './components/layout/Footer';
import { AboutPage } from './pages/AboutPage';
import { PortfolioPage } from './pages/PortfolioPage';

function HomePage() {
  return (
    <main className="relative z-10">
      <Hero />
      <div id="about"><AboutPreview /></div>
      <div id="why-us"><WhyChooseUs /></div>
      <div id="services"><Services /></div>
      <div id="technologies"><Technologies /></div>
      <div id="process"><Process /></div>
      <div id="portfolio"><PortfolioPreview /></div>
      <div id="blog"><BlogSection /></div>
      <div id="careers"><CareersSection /></div>
      <div id="testimonials"><Testimonials /></div>
      <div id="faq"><FAQPreview /></div>
      <div id="contact"><Contact /></div>
    </main>
  );
}

export default function App() {
  return (
    <Router>
      <div className="bg-white text-slate-900 min-h-screen selection:bg-purple-600 selection:text-white pt-20 relative overflow-hidden">
        
        {/* 1. Behind-the-scenes Smooth Soft Cursor Circular Glow */}
        <CursorGlow />

        {/* 2. Top-to-Bottom 3D Scroll Ribbon */}
        <Scroll3DRibbon />

        {/* 3. Content Above Glow (Cards & Sections) */}
        <div className="relative z-10">
          <CustomCursor />
          <Header />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/portfolio" element={<PortfolioPage />} />
          </Routes>
          <Footer />
        </div>

      </div>
    </Router>
  );
}