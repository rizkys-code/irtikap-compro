import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import Button from './ui/Button';
import { heroStats } from '../data/mockData';

export default function Hero() {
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

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 100, damping: 15 },
    },
  };

  return (
    <section id="home" className="relative min-h-[95vh] flex items-center pt-24 pb-12 overflow-hidden bg-slate-950">
      {/* Background Glows */}
      <div className="absolute top-[20%] left-[-10%] w-[40rem] h-[40rem] bg-orange-500/10 rounded-full blur-[100px] animate-pulse-slow -z-10" />
      <div className="absolute bottom-[10%] right-[-10%] w-[40rem] h-[40rem] bg-emerald-500/10 rounded-full blur-[100px] animate-pulse-slow-delayed -z-10" />

      {/* Background Tech Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b1a_1px,transparent_1px),linear-gradient(to_bottom,#1e293b1a_1px,transparent_1px)] bg-[size:4rem_4rem] -z-20" />

      <div className="max-w-7xl mx-auto px-6 md:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Hero Text Column */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 text-left flex flex-col gap-6"
          >
            {/* Tag / Badge */}
            <motion.div variants={itemVariants} className="inline-flex items-center self-start">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-orange-400 bg-orange-500/10 rounded-full border border-orange-500/20">
                <Sparkles size={12} className="animate-spin-slow text-orange-400" />
                Energi Muda, Aksi Nyata
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={itemVariants}
              className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white font-sora leading-[1.1]"
            >
              Selamat Datang di Website Resmi
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-500">
                Ikatan Remaja RT.003
              </span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              variants={itemVariants}
              className="text-lg md:text-xl text-slate-400 font-poppins leading-relaxed max-w-xl"
            >
              Organisasi kepemudaan di RT.003/RW.004, Lebak Bulus, Cilandak, Jakarta Selatan yang berfokus pada pengembangan potensi muda, aksi sosial, dan kemajuan lingkungan sekitar.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-4 mt-2">
              <Button
                onClick={() => handleScroll('kontak')}
                variant="primary"
                size="lg"
                icon={<ArrowRight size={18} />}
              >
                Gabung Sekarang
              </Button>
              <Button
                onClick={() => handleScroll('kegiatan')}
                variant="secondary"
                size="lg"
              >
                Lihat Kegiatan
              </Button>
            </motion.div>

            {/* Quick Hero Statistics */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-3 gap-6 pt-8 mt-4 border-t border-slate-900"
            >
              {heroStats.map((stat) => (
                <div key={stat.id} className="flex flex-col">
                  <span className="text-2xl md:text-3xl font-extrabold text-white font-sora tracking-tight">
                    {stat.value}
                  </span>
                  <span className="text-xs md:text-sm text-slate-500 font-poppins mt-1">
                    {stat.label}
                  </span>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Hero Image/Visual Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.4 }}
            className="lg:col-span-5 relative flex justify-center"
          >
            {/* Ambient Background Behind Image */}
            <div className="absolute -inset-4 bg-gradient-to-tr from-orange-500 to-emerald-500 rounded-3xl opacity-10 blur-xl animate-pulse-slow" />

            {/* Floating Visual Container */}
            <div className="relative w-full max-w-[420px] aspect-[4/5] rounded-3xl border border-slate-800/80 bg-slate-900/40 p-4 backdrop-blur-md shadow-2xl overflow-hidden group">
              {/* Overlay Glass Card */}
              <div className="absolute inset-0 bg-slate-950/20 z-10 pointer-events-none group-hover:bg-slate-950/0 transition-all duration-500" />

              {/* The Hero Image */}
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800"
                alt="Youth Community Collaboration"
                className="w-full h-full object-cover rounded-2xl grayscale group-hover:grayscale-0 transition-all duration-700 ease-out transform group-hover:scale-105"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
