import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import SectionHeader from './ui/SectionHeader';
import { programs } from '../data/mockData';

export default function Programs() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 80, damping: 12 },
    },
  };

  return (
    <section id="program" className="relative py-20 md:py-28 bg-slate-950/80 overflow-hidden">
      {/* Dynamic Background elements */}
      <div className="absolute top-[10%] left-[-5%] w-[30rem] h-[30rem] bg-orange-500/5 rounded-full blur-[80px] -z-10" />
      <div className="absolute bottom-[10%] right-[-5%] w-[30rem] h-[30rem] bg-emerald-500/5 rounded-full blur-[80px] -z-10" />

      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <SectionHeader
          tag="Program Unggulan"
          title="Fokus Pemberdayaan & Aksi Nyata Berkelanjutan"
          subtitle="Menggabungkan nilai sosial kemasyarakatan tradisional dengan akselerasi teknologi modern guna menciptakan dampak maksimal."
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mt-12"
        >
          {programs.map((prog) => {
            // Dynamically lookup the Lucide icon from mockData string
            const LucideIcon = Icons[prog.icon] || Icons.HelpCircle;

            return (
              <motion.div
                key={prog.id}
                variants={cardVariants}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group relative overflow-hidden rounded-3xl border border-slate-800/80 bg-slate-900/40 p-6 backdrop-blur-md transition-all duration-300 hover:border-slate-700/60 shadow-xl"
              >
                {/* Custom Glowing Card Background effect */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 blur-xl"
                  style={{
                    background: `radial-gradient(220px circle at 50% 50%, ${prog.glowColor}, transparent 70%)`,
                  }}
                />

                {/* Card Top Icon Container */}
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${prog.gradient} p-[1.5px] mb-6 shadow-md shadow-black/20`}>
                  <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center text-white">
                    <LucideIcon size={22} />
                  </div>
                </div>

                {/* Content */}
                <div className="text-left">
                  <h3 className="text-xl font-bold text-white font-sora tracking-tight mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-slate-300 transition-all">
                    {prog.title}
                  </h3>
                  <p className="text-slate-400 font-poppins text-sm md:text-base leading-relaxed">
                    {prog.desc}
                  </p>
                </div>

                {/* Subtle border bottom hover slider */}
                <div className={`absolute bottom-0 left-0 right-0 h-[2.5px] bg-gradient-to-r ${prog.gradient} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`} />
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
