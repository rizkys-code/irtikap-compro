import { motion } from 'framer-motion';
import SectionHeader from './ui/SectionHeader';
import { strukturOrganisasi } from '../data/mockData';

export default function StrukturOrganisasi() {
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
    <section id="struktur" className="relative py-20 md:py-28 bg-slate-950 overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-[20%] left-[-10%] w-[40rem] h-[40rem] bg-orange-500/5 rounded-full blur-[100px] -z-10" />
      <div className="absolute bottom-[20%] right-[-10%] w-[40rem] h-[40rem] bg-emerald-500/5 rounded-full blur-[100px] -z-10" />

      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <SectionHeader
          tag="Struktur Bidang"
          title="Struktur Nyata Bidang-Bidang yang Siap Bergerak"
          subtitle="Untuk remaja RT 003 RW 004 Kampung Kapuk, Lebak Bulus, Cilandak, Jakarta Selatan"
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12"
        >
          {strukturOrganisasi.map((item) => (
            <motion.div
              key={item.id}
              variants={itemVariants}
              className="relative overflow-hidden rounded-3xl border border-slate-800/80 bg-slate-900/40 p-6 backdrop-blur-md hover:border-orange-500/50 transition-all duration-300 group"
            >
              {/* Decorative hexagon icon */}
              <div className={`relative mb-6 w-12 h-12 flex items-center justify-center`}>
                {/* Custom hexagon shape */}
                <div className={`absolute inset-0 ${item.color} opacity-100`} style={{
                  clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)'
                }} />
                <div className="relative z-10 text-white font-bold font-sora">{item.id}</div>
              </div>

              <h3 className="text-xl font-bold text-white font-sora tracking-tight mb-3">
                {item.title}
              </h3>

              <p className="text-slate-300 font-poppins leading-relaxed">
                {item.desc}
              </p>

              {/* Decorative glow */}
              <div className={`absolute -inset-4 rounded-3xl ${item.color} opacity-0 group-hover:opacity-10 blur-2xl transition-all duration-300 -z-10`} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
