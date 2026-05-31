import { Heart, ArrowUp } from 'lucide-react';
import { Instagram, Youtube, Linkedin } from './ui/BrandIcons';
import { navLinks, contactInfo } from '../data/mockData';

export default function Footer() {
  const handleScrollTop = (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <footer className="relative bg-slate-950 border-t border-slate-900 pt-16 pb-12 overflow-hidden">
      {/* Subtle bottom ambient light */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[50rem] h-[15rem] bg-orange-500/5 rounded-full blur-[100px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 md:gap-12 pb-16">
          {/* Logo & Intro Column */}
          <div className="lg:col-span-5 text-left flex flex-col gap-6">
            <a
              href="#home"
              onClick={handleScrollTop}
              className="flex items-center gap-3 group focus:outline-none self-start"
            >
              <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-orange-500 to-emerald-500 p-[1.5px] transition-transform duration-300">
                <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center font-extrabold text-sm text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-emerald-400 font-sora">
                  KT
                </div>
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-white tracking-wider text-base font-sora leading-tight">
                  IKATAN REMAJA TIGA KAMPUNG KAPUK
                </span>
              </div>
            </a>

            <p className="text-sm md:text-base text-slate-400 font-poppins leading-relaxed max-w-sm">
              Wadah kepemudaan modern tingkat kelurahan yang berkomitmen melahirkan aksi sosial kreatif, peduli ekologi wilayah, dan akselerasi wirausaha digital pemuda.
            </p>

            {/* Social Media Link Buttons */}
            <div className="flex items-center gap-3 mt-2">
              <a
                href={contactInfo.instagram}
                className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-850 transition-all shadow-md"
                aria-label="Instagram"
                target="_blank"
                rel="noreferrer"
              >
                <Instagram size={18} />
              </a>
              <a
                href={contactInfo.linkedin}
                className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-850 transition-all shadow-md"
                aria-label="LinkedIn"
                target="_blank"
                rel="noreferrer"
              >
                <Linkedin size={18} />
              </a>
              <a
                href={contactInfo.youtube}
                className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-850 transition-all shadow-md"
                aria-label="Youtube"
                target="_blank"
                rel="noreferrer"
              >
                <Youtube size={18} />
              </a>
            </div>
          </div>

          {/* Quick links columns */}
          <div className="lg:col-span-4 md:col-span-1 text-left flex flex-col gap-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white font-sora">
              Peta Situs
            </h4>
            <div className="grid grid-cols-2 gap-3 mt-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="text-sm text-slate-400 hover:text-white font-poppins transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Focus Divisions columns */}
          <div className="lg:col-span-3 md:col-span-1 text-left flex flex-col gap-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white font-sora">
              Fokus Utama
            </h4>
            <ul className="flex flex-col gap-3 mt-2 text-sm text-slate-400 font-poppins">
              <li className="hover:text-white transition-colors cursor-default">
                ✓ Pemberdayaan Sosial & Tanggap
              </li>
              <li className="hover:text-white transition-colors cursor-default">
                ✓ Wirausaha Muda & UMKM
              </li>
              <li className="hover:text-white transition-colors cursor-default">
                ✓ Pelatihan Kepemimpinan
              </li>
              <li className="hover:text-white transition-colors cursor-default">
                ✓ Kelas Digital & Kreativitas
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Layer Row */}
        <div className="mt-8 pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-6 relative z-10">
          <p className="text-xs md:text-sm text-slate-500 font-poppins text-center sm:text-left">
            © {new Date().getFullYear()} Karang Taruna Irtikap. Hak Cipta Dilindungi Undang-Undang.
          </p>

          <div className="flex items-center gap-4">
            {/* Scroll back to top trigger */}
            <a
              href="#home"
              onClick={handleScrollTop}
              className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 hover:bg-slate-850 flex items-center justify-center text-slate-400 hover:text-white transition-all shadow-md group"
              aria-label="Scroll to top"
            >
              <ArrowUp size={16} className="transform group-hover:-translate-y-0.5 transition-transform" />
            </a>

            <div className="flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-slate-600 font-poppins">
              <span>Made with</span>
              <Heart size={10} className="text-orange-500 fill-orange-500 animate-pulse" />
              <span>by Developer IRTIKAP</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
