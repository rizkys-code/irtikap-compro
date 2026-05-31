import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn } from 'lucide-react';
import SectionHeader from './ui/SectionHeader';
import { galleryPhotos } from '../data/mockData';

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState('Semua');
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  // Derive unique categories from gallery photos data
  const categories = ['Semua', ...new Set(galleryPhotos.map((photo) => photo.category))];

  const filteredPhotos = activeFilter === 'Semua'
    ? galleryPhotos
    : galleryPhotos.filter((photo) => photo.category === activeFilter);

  return (
    <section id="galeri" className="relative py-20 md:py-28 bg-slate-950 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-[30%] left-[-10%] w-[35rem] h-[35rem] bg-orange-500/5 rounded-full blur-[100px] -z-10 animate-pulse-slow" />
      <div className="absolute bottom-[20%] right-[-10%] w-[35rem] h-[35rem] bg-emerald-500/5 rounded-full blur-[100px] -z-10 animate-pulse-slow-delayed" />

      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <SectionHeader
          tag="Galeri Foto"
          title="Dokumentasi Aksi & Ekspresi Pemuda"
          subtitle="Kumpulan momen inspiratif, kerja keras, dan keceriaan kolaborasi pemuda Karang Taruna di berbagai bidang pengabdian."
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

        {/* Responsive Grid */}
        <motion.div
          layout
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredPhotos.map((photo) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={photo.id}
                onClick={() => setSelectedPhoto(photo)}
                className="group relative aspect-square rounded-[2rem] border border-slate-900 overflow-hidden bg-slate-900 shadow-xl cursor-pointer"
              >
                {/* Floating zoom overlay indicator */}
                <div className="absolute top-4 right-4 z-20 w-10 h-10 rounded-xl bg-slate-950/80 border border-slate-800/60 flex items-center justify-center text-slate-300 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <ZoomIn size={16} />
                </div>

                {/* Main Photo Image */}
                <img
                  src={photo.image}
                  alt={photo.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out grayscale group-hover:grayscale-0"
                />

                {/* Bottom title info overlay sliding up */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent opacity-90 group-hover:opacity-95 transition-opacity duration-300" />

                <div className="absolute bottom-0 left-0 right-0 p-6 text-left transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500 ease-out">
                  <span className="inline-block px-2.5 py-0.5 text-[10px] font-bold font-sora rounded bg-orange-500/20 border border-orange-500/30 text-orange-400 mb-2">
                    {photo.category}
                  </span>
                  <h3 className="text-lg font-bold text-white font-sora tracking-tight leading-snug">
                    {photo.title}
                  </h3>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Modal Popup */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhoto(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/95 backdrop-blur-xl p-4 md:p-8 cursor-zoom-out"
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedPhoto(null)}
              className="absolute top-6 right-6 z-50 p-2.5 text-slate-400 hover:text-white bg-slate-900 border border-slate-800 rounded-full transition-colors cursor-pointer"
              aria-label="Close Lightbox"
            >
              <X size={20} />
            </button>

            {/* Modal Box */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 200, damping: 22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full aspect-video rounded-3xl overflow-hidden border border-slate-900 shadow-2xl bg-slate-950 cursor-default"
            >
              <img
                src={selectedPhoto.image}
                alt={selectedPhoto.title}
                className="w-full h-full object-cover"
              />

              {/* Bottom content bar inside modal */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-slate-950/90 via-slate-950/50 to-transparent p-6 md:p-8 text-left">
                <span className="inline-block px-3 py-1 text-xs font-semibold font-sora rounded-lg bg-orange-500 text-white mb-2 shadow-md shadow-orange-500/20">
                  {selectedPhoto.category}
                </span>
                <h3 className="text-xl md:text-2xl font-bold text-white font-sora tracking-tight">
                  {selectedPhoto.title}
                </h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
