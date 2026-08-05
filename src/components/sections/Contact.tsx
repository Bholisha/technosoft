import { useState } from 'react';
import { SlideIn } from '../ui/SlideIn';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send
} from 'lucide-react';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: 'Website Development',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for reaching out! We will get back to you shortly.');
    setFormData({ name: '', email: '', service: 'Website Development', message: '' });
  };

  return (
    <section id="contact" className="py-24 bg-transparent text-slate-900 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Header Section - Slide Up */}
        <SlideIn direction="up">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-purple-600 font-mono text-xs uppercase tracking-widest px-3.5 py-1.5 bg-purple-50 rounded-full border border-purple-200 font-semibold shadow-sm">
              Get In Touch
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold mt-4 mb-2 text-slate-900">
              Let’s Build Something Great
            </h2>
            <p className="text-slate-600 text-sm">
              Have a project in mind or need technical consultation? Reach out to us directly.
            </p>
          </div>
        </SlideIn>

        <div className="grid lg:grid-cols-2 gap-12 items-start">

          {/* Form Side - Slide Left */}
          <SlideIn direction="right">
            <div className="bg-white/80 backdrop-blur-md border border-purple-100/80 hover-glow-purple p-8 rounded-2xl shadow-lg transition-all duration-300">
              <h3 className="text-xl font-bold mb-6 text-slate-900">Send Us a Message</h3>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-xs font-mono text-slate-600 mb-2">Your Name</label>
                  <input
                    type="text"
                    required
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-slate-50/80 border border-purple-200/80 rounded-xl px-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-purple-600 focus:bg-white focus:ring-2 focus:ring-purple-500/10 transition-all duration-300"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-600 mb-2">Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-slate-50/80 border border-purple-200/80 rounded-xl px-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-purple-600 focus:bg-white focus:ring-2 focus:ring-purple-500/10 transition-all duration-300"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-600 mb-2">Required Service</label>
                  <select
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full bg-slate-50/80 border border-purple-200/80 rounded-xl px-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-purple-600 focus:bg-white focus:ring-2 focus:ring-purple-500/10 transition-all duration-300"
                  >
                    <option>Website Development</option>
                    <option>Software Development</option>
                    <option>Mobile App Development</option>
                    <option>UI/UX Design</option>
                    <option>Digital Marketing & SEO</option>
                    <option>Branding & Graphic Design</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-600 mb-2">Project Details</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Tell us about your requirements..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-slate-50/80 border border-purple-200/80 rounded-xl px-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-purple-600 focus:bg-white focus:ring-2 focus:ring-purple-500/10 transition-all duration-300 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="group w-full py-3.5 bg-purple-600 hover:bg-purple-700 text-white font-mono font-bold text-xs rounded-xl transition-all duration-300 shadow-lg shadow-purple-500/20 hover-glow-purple flex items-center justify-center gap-2"
                >
                  <span>Send Message</span>
                  <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform duration-300" />
                </button>
              </form>
            </div>
          </SlideIn>

          {/* Details & Map Side - Slide Right */}
          <SlideIn direction="left" delay={0.2}>
            <div className="space-y-8">
              <div className="bg-white/80 backdrop-blur-md border border-purple-100/80 hover-glow-purple p-8 rounded-2xl space-y-6 shadow-lg transition-all duration-300">
                <h3 className="text-xl font-bold text-slate-900">Company Information</h3>

                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-4 group">
                    <div className="p-2.5 rounded-xl bg-purple-50 border border-purple-200 text-purple-600 shrink-0 group-hover:bg-purple-100 transition-colors duration-300">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-mono text-slate-500 uppercase">Headquarters</h4>
                      <p className="text-slate-800 mt-0.5">Tech Hub Tower, Vijay Nagar, Indore, MP 452010</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 group">
                    <div className="p-2.5 rounded-xl bg-purple-50 border border-purple-200 text-purple-600 shrink-0 group-hover:bg-purple-100 transition-colors duration-300">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-mono text-slate-500 uppercase">Email Us</h4>
                      <p className="text-slate-800 mt-0.5">contact@technosoft.com</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 group">
                    <div className="p-2.5 rounded-xl bg-purple-50 border border-purple-200 text-purple-600 shrink-0 group-hover:bg-purple-100 transition-colors duration-300">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-mono text-slate-500 uppercase">Call Us</h4>
                      <p className="text-slate-800 mt-0.5">+91 98765 43210</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 group">
                    <div className="p-2.5 rounded-xl bg-purple-50 border border-purple-200 text-purple-600 shrink-0 group-hover:bg-purple-100 transition-colors duration-300">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-mono text-slate-500 uppercase">Working Hours</h4>
                      <p className="text-slate-800 mt-0.5">Mon - Sat: 9:00 AM - 7:00 PM IST</p>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-purple-100/80">
                  <h4 className="text-xs font-mono text-slate-500 uppercase mb-3">Connect With Us</h4>
                  <div className="flex items-center gap-3">
                    <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="p-3 rounded-xl bg-slate-50/80 border border-purple-100 text-slate-600 hover:text-purple-600 hover:border-purple-300 hover:scale-105 transition-all duration-300 shadow-sm">
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" /></svg>
                    </a>
                    <a href="https://twitter.com" target="_blank" rel="noreferrer" className="p-3 rounded-xl bg-slate-50/80 border border-purple-100 text-slate-600 hover:text-purple-600 hover:border-purple-300 hover:scale-105 transition-all duration-300 shadow-sm">
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
                    </a>
                    <a href="https://github.com" target="_blank" rel="noreferrer" className="p-3 rounded-xl bg-slate-50/80 border border-purple-100 text-slate-600 hover:text-purple-600 hover:border-purple-300 hover:scale-105 transition-all duration-300 shadow-sm">
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" /></svg>
                    </a>
                    <a href="https://instagram.com" target="_blank" rel="noreferrer" className="p-3 rounded-xl bg-slate-50/80 border border-purple-100 text-slate-600 hover:text-purple-600 hover:border-purple-300 hover:scale-105 transition-all duration-300 shadow-sm">
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" /></svg>
                    </a>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-purple-100/80 overflow-hidden h-64 bg-slate-100 shadow-lg hover-glow-purple transition-all duration-300">
                <iframe
                  title="Office Location Map"
                  src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d318.32602253499226!2d80.18564277972769!3d21.812850393636314!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e1!3m2!1sen!2sin!4v1785864599703!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

            </div>
          </SlideIn>

        </div>

      </div>
    </section>
  );
}