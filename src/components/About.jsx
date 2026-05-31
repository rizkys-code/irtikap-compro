import { motion } from 'framer-motion';
import { Target, Compass, Sparkles, Check } from 'lucide-react';
import SectionHeader from './ui/SectionHeader';
import { visionMission, historyTimeline } from '../data/mockData';

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section id="tentang" className="relative py-20 md:py-28 bg-slate-950 overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-[30%] right-[-10%] w-[35rem] h-[35rem] bg-emerald-500/5 rounded-full blur-[100px] -z-10" />
      <div className="absolute bottom-[20%] left-[-10%] w-[35rem] h-[35rem] bg-orange-500/5 rounded-full blur-[100px] -z-10" />

      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <SectionHeader
          tag="Tentang Organisasi"
          title="Mewujudkan Perubahan Kolektif Melalui Kolaborasi Pemuda"
          subtitle="Irtikap adalah motor penggerak kreativitas, kerelawanan, dan pengembangan diri pemuda di lingkungan masyarakat."
        />

        <div className="grid lg:grid-cols-12 gap-16 items-start mt-12">
          {/* Left Column: Visi, Misi & Detail */}
          <div className="lg:col-span-6 flex flex-col gap-8">
            {/* Visi Glass Card */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative overflow-hidden rounded-3xl border border-slate-800/80 bg-slate-900/40 p-6 md:p-8 backdrop-blur-md glow-card"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-orange-500/20 border border-orange-500/30 flex items-center justify-center text-orange-400 shrink-0">
                  <Target size={24} />
                </div>
                <div className="text-left">
                  <h3 className="text-xl font-bold text-white font-sora tracking-tight mb-2">Visi Kami</h3>
                  <p className="text-slate-300 font-poppins leading-relaxed">
                    {visionMission.vision}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Misi List */}
            <div className="flex flex-col gap-4">
              <h3 className="text-xl font-bold text-white text-left font-sora tracking-tight flex items-center gap-2">
                <Compass size={20} className="text-emerald-400" />
                Misi Utama Kami
              </h3>

              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="grid sm:grid-cols-2 gap-4"
              >
                {visionMission.missions.map((misi) => (
                  <motion.div
                    key={misi.id}
                    variants={itemVariants}
                    className="p-5 rounded-2xl border border-slate-800/50 bg-slate-900/20 text-left hover:border-slate-850 hover:bg-slate-900/35 transition-all"
                  >
                    <div className="w-6 h-6 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-3">
                      <Check size={14} />
                    </div>
                    <h4 className="text-base font-bold text-white font-sora leading-snug mb-1">
                      {misi.title}
                    </h4>
                    <p className="text-sm text-slate-400 font-poppins leading-relaxed">
                      {misi.desc}
                    </p>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>

          {/* Right Column: Interactive History Timeline */}
          <div className="lg:col-span-6 text-left">
            <h3 className="text-2xl font-bold text-white font-sora tracking-tight mb-8 flex items-center gap-3">
              <Sparkles size={22} className="text-orange-400 animate-pulse" />
              Langkah Perjalanan Kami
            </h3>

            <div className="relative pl-6 md:pl-8 border-l border-slate-800">
              {historyTimeline.map((item, idx) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="mb-8 last:mb-0 relative group"
                >
                  {/* Timeline Circle Node */}
                  <div className="absolute -left-[31px] md:-left-[39px] top-1.5 w-4 h-4 rounded-full border-[3px] border-slate-950 bg-orange-500 group-hover:scale-125 transition-transform duration-300" />

                  {/* Year Tag */}
                  <span className="inline-block text-xs font-bold font-sora px-2.5 py-1 rounded-md bg-orange-500/10 border border-orange-500/20 text-orange-400 mb-2">
                    {item.year}
                  </span>

                  {/* Copy Details */}
                  <h4 className="text-lg font-bold text-white font-sora leading-tight mb-1">
                    {item.title}
                  </h4>
                  <p className="text-sm md:text-base text-slate-400 font-poppins leading-relaxed max-w-lg">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
