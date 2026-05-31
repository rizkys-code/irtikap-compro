import { motion } from 'framer-motion';
import { ArrowRight, MessageSquare, Sparkles } from 'lucide-react';
import Button from './ui/Button';

export default function CTA() {
  const handleScroll = (targetId) => {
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
    <section className="relative py-20 bg-slate-950 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-[20%] left-[-10%] w-[35rem] h-[35rem] bg-orange-500/10 rounded-full blur-[100px] -z-10 animate-pulse-slow" />
      <div className="absolute bottom-[20%] right-[-10%] w-[35rem] h-[35rem] bg-emerald-500/10 rounded-full blur-[100px] -z-10 animate-pulse-slow-delayed" />

      <div className="max-w-7xl mx-auto px-6 md:px-8">
        {/* Full CTA Gradient Wrapper */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-[3rem] border border-slate-800/80 bg-gradient-to-tr from-slate-900 via-slate-900/60 to-slate-900/80 px-8 py-16 md:p-20 text-center shadow-2xl"
        >
          {/* Animated Internal Glow */}
          <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-gradient-to-tr from-orange-500/20 to-amber-500/20 rounded-full blur-[60px] animate-pulse-slow -z-10" />
          <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-gradient-to-tr from-emerald-500/10 to-teal-500/10 rounded-full blur-[60px] animate-pulse-slow-delayed -z-10" />

          {/* Sparkles / Stars Badge */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-orange-400 bg-orange-500/10 rounded-full border border-orange-500/20 mb-6">
            <Sparkles size={12} className="animate-pulse" />
            Kolaborasi Sosial Terbuka
          </div>

          {/* Main Title copy */}
          <h2 className="text-3xl md:text-5xl font-black font-sora text-white tracking-tight leading-tight max-w-3xl mx-auto">
            Jadilah Bagian dari Perubahan Bersama{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-amber-500 to-emerald-400">
              Karang Taruna
            </span>
          </h2>

          <p className="mt-6 text-base md:text-lg text-slate-300 font-poppins leading-relaxed max-w-xl mx-auto">
            Mari bersama-sama membakar energi kepemudaan, menyebarkan aksi nyata bermanfaat, dan berkontribusi langsung bagi kebaikan lingkungan lokal kita.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4 mt-10 relative z-10">
            <Button
              onClick={() => handleScroll('kontak')}
              variant="primary"
              size="lg"
              icon={<ArrowRight size={18} />}
            >
              Gabung Sekarang
            </Button>
            <Button
              onClick={() => handleScroll('kontak')}
              variant="secondary"
              size="lg"
              icon={<MessageSquare size={18} className="text-emerald-400" />}
              iconPosition="left"
            >
              Hubungi Kami
            </Button>
          </div>

          {/* Footer Community Badge */}
          <div className="mt-12 flex items-center justify-center gap-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
            <span>✓ Inklusif & Gratis</span>
            <span className="w-1.5 h-1.5 rounded-full bg-slate-700" />
            <span>✓ Pembinaan Rutin</span>
            <span className="w-1.5 h-1.5 rounded-full bg-slate-700" />
            <span>✓ Berkontribusi Sosial</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
