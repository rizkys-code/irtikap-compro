import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, MapPin, ArrowRight } from 'lucide-react';
import SectionHeader from './ui/SectionHeader';
import { activities } from '../data/mockData';

export default function Events() {
  const [activeFilter, setActiveFilter] = useState('Semua');

  // Derive unique categories from activities data
  const categories = ['Semua', ...new Set(activities.map((act) => act.category))];

  const filteredActivities = activeFilter === 'Semua'
    ? activities
    : activities.filter((act) => act.category === activeFilter);

  return (
    <section id="kegiatan" className="relative py-20 md:py-28 bg-slate-950 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-[40%] right-[-10%] w-[35rem] h-[35rem] bg-emerald-500/5 rounded-full blur-[120px] -z-10 animate-pulse-slow" />
      <div className="absolute bottom-[10%] left-[-10%] w-[35rem] h-[35rem] bg-orange-500/5 rounded-full blur-[120px] -z-10 animate-pulse-slow-delayed" />

      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <SectionHeader
          tag="Kegiatan Terbaru"
          title="Jejak Pengabdian & Dokumentasi Program"
          subtitle="Lihat aksi kolaborasi nyata pemuda Karang Taruna di lapangan yang terekam dalam galeri kegiatan terbaru kami."
        />

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-5 py-2 text-sm font-semibold rounded-full border transition-all duration-300 cursor-pointer ${
                activeFilter === cat
                  ? 'bg-orange-500 border-orange-500 text-white shadow-lg shadow-orange-500/20'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Activities Grid */}
        <motion.div
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredActivities.map((act) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={act.id}
                className="group relative overflow-hidden rounded-3xl border border-slate-900 bg-slate-900/30 backdrop-blur-sm shadow-xl flex flex-col h-full"
              >
                {/* Event Image Container with Zoom & Badge */}
                <div className="relative aspect-video overflow-hidden shrink-0">
                  {/* Category Tag overlay */}
                  <span className="absolute top-4 left-4 z-20 inline-block px-3 py-1 text-xs font-bold font-sora rounded-lg bg-slate-950/80 border border-slate-800/60 text-orange-400 backdrop-blur-md">
                    {act.category}
                  </span>

                  <img
                    src={act.image}
                    alt={act.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300" />
                </div>

                {/* Event Contents */}
                <div className="p-6 text-left flex flex-col justify-between flex-grow">
                  <div>
                    {/* Meta info (Date / Place) */}
                    <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 font-poppins mb-3">
                      <div className="flex items-center gap-1">
                        <Calendar size={13} className="text-orange-500" />
                        <span>{act.date}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin size={13} className="text-emerald-500" />
                        <span>{act.location}</span>
                      </div>
                    </div>

                    <h3 className="text-xl font-bold text-white font-sora tracking-tight mb-2 group-hover:text-orange-400 transition-colors">
                      {act.title}
                    </h3>
                    <p className="text-sm md:text-base text-slate-400 font-poppins leading-relaxed line-clamp-3">
                      {act.desc}
                    </p>
                  </div>

                  {/* Read More Dummy trigger */}
                  <div className="mt-6 pt-4 border-t border-slate-900/50 flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-slate-400 group-hover:text-white transition-colors">
                    <span>Detail Aksi</span>
                    <ArrowRight size={14} className="transform group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
