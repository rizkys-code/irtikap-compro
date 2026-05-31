import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { navLinks } from '../data/mockData';
import Button from './ui/Button';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      const offset = 80; // navbar height
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-slate-950/70 border-b border-slate-800/80 backdrop-blur-xl py-4 shadow-lg shadow-black/20'
            : 'bg-transparent py-6 border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-8 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, '#home')}
            className="flex items-center gap-2 group focus:outline-none"
          >
            <div className="relative w-12 h-12 transition-transform duration-300 group-hover:scale-105">
              <img
                src="/Gemini_Generated_Image_3at1fv3at1fv3at1-removebg-preview.png"
                alt="Logo IRTIKAP"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-white tracking-wider text-sm font-sora leading-tight">
                IKATAN REMAJA RT.03 KAMPUNG KAPUK
              </span>
              <span className="text-[10px] text-emerald-400 font-medium tracking-widest font-poppins leading-none">
                RT.003/RW.004 Lebak Bulus
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-1 bg-slate-900/40 border border-slate-800/40 rounded-full px-2 py-1.5 backdrop-blur-sm">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="px-4 py-1.5 text-sm font-medium text-slate-300 hover:text-white rounded-full transition-colors relative hover:bg-slate-800/40 font-poppins"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Join CTA Desktop */}
          <div className="hidden lg:block">
            <Button
              href="#kontak"
              onClick={(e) => handleLinkClick(e, '#kontak')}
              variant="primary"
              size="sm"
              icon={<ArrowUpRight size={15} />}
            >
              Hubungi Kami
            </Button>
          </div>

          {/* Hamburger Mobile Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-slate-400 hover:text-white hover:bg-slate-800/50 rounded-xl transition-colors focus:outline-none"
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed top-[73px] left-0 right-0 z-40 bg-slate-950/95 border-b border-slate-900 backdrop-blur-2xl py-6 px-6 shadow-xl lg:hidden flex flex-col gap-5"
          >
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="px-4 py-3 text-base font-semibold text-slate-300 hover:text-white hover:bg-slate-900 rounded-xl transition-all font-poppins"
                >
                  {link.name}
                </a>
              ))}
            </div>
            <div className="h-[1px] bg-slate-900 w-full" />
            <Button
              href="#kontak"
              onClick={(e) => handleLinkClick(e, '#kontak')}
              variant="primary"
              size="md"
              className="w-full"
              icon={<ArrowUpRight size={18} />}
            >
              Hubungi Kami
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
