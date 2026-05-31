import { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import * as Icons from 'lucide-react';
import { statistics } from '../data/mockData';

function Counter({ target, duration = 2000 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = target;
    if (start === end) return;

    const totalMiliseconds = duration;
    const incrementTime = Math.max(Math.floor(totalMiliseconds / end), 1);

    const timer = setInterval(() => {
      start += Math.ceil(end / (totalMiliseconds / 30));
      if (start >= end) {
        clearInterval(timer);
        setCount(end);
      } else {
        setCount(start);
      }
    }, 30);

    return () => clearInterval(timer);
  }, [isInView, target, duration]);

  return <span ref={ref}>{count.toLocaleString('id-ID')}</span>;
}

export default function Stats() {
  return (
    <section className="relative py-20 bg-slate-950 overflow-hidden">
      {/* Background Grid Accent */}
      <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] opacity-20 -z-10" />

      {/* Glowing Blob */}
      <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[35rem] h-[15rem] bg-gradient-to-r from-orange-500/10 to-emerald-500/10 rounded-full blur-[120px] -z-10" />

      <div className="max-w-7xl mx-auto px-6 md:px-8">
        {/* Glow Dashboard Outer Wrap */}
        <div className="relative rounded-[2.5rem] border border-slate-800/80 bg-slate-900/20 p-8 md:p-12 backdrop-blur-md overflow-hidden glow-card">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 relative z-10">
            {statistics.map((stat, idx) => {
              const LucideIcon = Icons[stat.icon] || Icons.HelpCircle;

              return (
                <motion.div
                  key={stat.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  className="flex flex-col items-center text-center p-4 group"
                >
                  {/* Icon with hovering glow */}
                  <div className="w-12 h-12 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center text-orange-400 mb-5 group-hover:text-emerald-400 group-hover:border-slate-700 transition-colors duration-300 shadow-md">
                    <LucideIcon size={20} />
                  </div>

                  {/* Big Number Counter */}
                  <span className="text-4xl md:text-5xl font-black font-sora tracking-tight text-white flex items-center gap-0.5 mb-2">
                    <Counter target={stat.count} />
                    <span className="text-orange-500">{stat.suffix}</span>
                  </span>

                  {/* Descriptive Label */}
                  <span className="text-sm md:text-base font-semibold text-slate-400 group-hover:text-white transition-colors duration-300 font-poppins">
                    {stat.label}
                  </span>
                </motion.div>
              );
            })}
          </div>

          {/* Subtext info for statistics */}
          <div className="text-center mt-10 pt-6 border-t border-slate-900 relative z-10">
            <p className="text-xs md:text-sm text-slate-500 font-poppins">
              *Data di atas dimonitor dan diperbarui setiap triwulan sesuai laporan pertanggungjawaban kegiatan organisasi.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
