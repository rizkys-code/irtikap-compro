import { motion } from 'framer-motion';

export default function Card({
  children,
  className = '',
  hoverEffect = true,
  glow = false,
  glowColor = 'rgba(249, 115, 22, 0.15)',
  delay = 0,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay }}
      whileHover={hoverEffect ? { y: -6, scale: 1.01 } : {}}
      className={`relative overflow-hidden rounded-2xl border border-slate-800/80 bg-slate-900/50 p-6 backdrop-blur-md transition-all duration-300 ${
        hoverEffect ? 'hover:border-slate-700/60 hover:shadow-xl hover:shadow-black/40' : ''
      } ${className}`}
      style={glow ? { '--glow-color': glowColor } : {}}
    >
      {/* Subtle Glow Overlay */}
      {glow && (
        <div
          className="absolute -inset-px -z-10 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background: `radial-gradient(400px circle at var(--mouse-x, 0) var(--mouse-y, 0), ${glowColor}, transparent 40%)`,
          }}
        />
      )}
      {children}
    </motion.div>
  );
}
