import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import SectionHeader from './ui/SectionHeader';
import { testimonials } from '../data/mockData';

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  // Auto sliding effect
  useEffect(() => {
    const slideTimer = setInterval(nextSlide, 6000);
    return () => clearInterval(slideTimer);
  }, []);

  return (
    <section id="testimoni" className="relative py-20 md:py-28 bg-slate-950/80 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-[20%] right-[-10%] w-[35rem] h-[35rem] bg-emerald-500/5 rounded-full blur-[100px] -z-10 animate-pulse-slow" />
      <div className="absolute bottom-[20%] left-[-10%] w-[35rem] h-[35rem] bg-orange-500/5 rounded-full blur-[100px] -z-10 animate-pulse-slow-delayed" />

      <div className="max-w-4xl mx-auto px-6 md:px-8 text-center">
        <SectionHeader
          tag="Testimoni"
          title="Apresiasi & Harapan Warga Sekitar"
          subtitle="Suara riil dari masyarakat, anggota, serta tokoh daerah yang merasakan dampak dari aksi kepemudaan Karang Taruna."
        />

        {/* Carousel Container */}
        <div className="relative mt-12 md:mt-16 min-h-[280px] flex items-center justify-center">
          {/* Left Arrow Button */}
          <button
            onClick={prevSlide}
            className="absolute left-[-20px] md:left-[-60px] z-20 p-2.5 text-slate-400 hover:text-white bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-full transition-all focus:outline-none cursor-pointer shadow-lg shadow-black/20"
            aria-label="Previous Testimonial"
          >
            <ChevronLeft size={18} />
          </button>

          {/* Right Arrow Button */}
          <button
            onClick={nextSlide}
            className="absolute right-[-20px] md:right-[-60px] z-20 p-2.5 text-slate-400 hover:text-white bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-full transition-all focus:outline-none cursor-pointer shadow-lg shadow-black/20"
            aria-label="Next Testimonial"
          >
            <ChevronRight size={18} />
          </button>

          {/* Testimonial Active Glass Card */}
          <div className="w-full relative overflow-hidden rounded-[2.5rem] border border-slate-850/80 bg-slate-900/40 p-8 md:p-12 backdrop-blur-md shadow-2xl flex flex-col justify-center">
            {/* Background Big Quote Marks */}
            <div className="absolute top-6 left-8 text-orange-500/10 -z-10 pointer-events-none">
              <Quote size={80} className="transform -scale-x-100" />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
                className="flex flex-col items-center"
              >
                {/* Quote Comment */}
                <p className="text-base md:text-lg lg:text-xl text-slate-200 font-poppins leading-relaxed max-w-2xl italic">
                  "{testimonials[activeIndex].comment}"
                </p>

                {/* Avatar and Name */}
                <div className="flex items-center gap-4 mt-8">
                  {/* Photo with Emerald border glow */}
                  <div className="relative w-12 h-12 rounded-full border border-emerald-500/30 p-[1.5px]">
                    <img
                      src={testimonials[activeIndex].avatar}
                      alt={testimonials[activeIndex].name}
                      className="w-full h-full object-cover rounded-full"
                    />
                    <div className="absolute inset-0 rounded-full bg-emerald-500 opacity-20 blur-[2px]" />
                  </div>

                  <div className="text-left">
                    <h4 className="text-base font-bold text-white font-sora leading-tight">
                      {testimonials[activeIndex].name}
                    </h4>
                    <p className="text-xs font-semibold text-emerald-400 font-poppins mt-0.5">
                      {testimonials[activeIndex].role}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Carousel indicator paginations dots */}
        <div className="flex justify-center items-center gap-2 mt-8">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                activeIndex === index
                  ? 'bg-orange-500 w-6 shadow-md shadow-orange-500/30'
                  : 'bg-slate-800 hover:bg-slate-700'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
