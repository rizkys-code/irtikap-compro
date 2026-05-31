import { motion } from 'framer-motion';
import { Instagram, Linkedin, Twitter } from './ui/BrandIcons';
import SectionHeader from './ui/SectionHeader';
import { teamMembers } from '../data/mockData';

export default function Team() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 80, damping: 15 },
    },
  };

  return (
    <section id="pengurus" className="relative py-20 md:py-28 bg-slate-950/80 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-[20%] left-[-10%] w-[35rem] h-[35rem] bg-orange-500/5 rounded-full blur-[100px] -z-10" />
      <div className="absolute bottom-[20%] right-[-10%] w-[35rem] h-[35rem] bg-emerald-500/5 rounded-full blur-[100px] -z-10 animate-pulse-slow" />

      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <SectionHeader
          tag="Struktur Organisasi"
          title="Nakhoda Gerakan Pemuda Progresif"
          subtitle="Kenali tim pemimpin Karang Taruna Irtikap yang berdedikasi tinggi menggerakkan berbagai roda inisiatif bagi masyarakat."
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10 mt-12"
        >
          {teamMembers.map((member) => (
            <motion.div
              key={member.id}
              variants={cardVariants}
              className="group relative flex flex-col items-center"
            >
              {/* Photo Box Container */}
              <div className="relative w-full aspect-[4/5] rounded-[2rem] border border-slate-900 overflow-hidden bg-slate-900 shadow-xl shadow-black/30">
                {/* Overlay Ambient Glow inside */}
                <div className="absolute inset-0 bg-slate-950/30 z-10 pointer-events-none group-hover:bg-transparent transition-colors duration-500" />

                {/* The Profile Photo */}
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 scale-100 group-hover:scale-105 transition-all duration-700 ease-out"
                />

                {/* Sliding Social Media Bar Overlay */}
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3 bg-slate-950/80 border border-slate-800 backdrop-blur-md px-4 py-2.5 rounded-full shadow-2xl opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 ease-out">
                  <a
                    href={member.social.instagram}
                    className="p-1 text-slate-400 hover:text-orange-500 transition-colors"
                    aria-label="Instagram"
                  >
                    <Instagram size={18} />
                  </a>
                  <a
                    href={member.social.linkedin}
                    className="p-1 text-slate-400 hover:text-emerald-500 transition-colors"
                    aria-label="LinkedIn"
                  >
                    <Linkedin size={18} />
                  </a>
                  <a
                    href={member.social.twitter}
                    className="p-1 text-slate-400 hover:text-sky-400 transition-colors"
                    aria-label="Twitter"
                  >
                    <Twitter size={18} />
                  </a>
                </div>
              </div>

              {/* Text Description Box */}
              <div className="mt-6 text-center">
                <h3 className="text-xl font-bold text-white font-sora tracking-tight mb-1 group-hover:text-orange-400 transition-colors">
                  {member.name}
                </h3>
                <p className="text-sm font-semibold text-emerald-400 font-poppins">
                  {member.role}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
