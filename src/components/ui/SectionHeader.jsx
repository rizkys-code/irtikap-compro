import { motion } from 'framer-motion';

export default function SectionHeader({
  title,
  subtitle,
  tag,
  align = 'center',
  className = '',
}) {
  const isLeft = align === 'left';

  return (
    <div className={`mb-12 md:mb-16 max-w-3xl ${isLeft ? 'mr-auto text-left' : 'mx-auto text-center'} ${className}`}>
      {tag && (
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-orange-500 bg-orange-500/10 rounded-full border border-orange-500/20 mb-3"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
          {tag}
        </motion.span>
      )}

      <motion.h2
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="text-3xl md:text-4xl font-extrabold tracking-tight text-white font-sora leading-tight"
      >
        {title}
      </motion.h2>

      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-4 text-base md:text-lg text-slate-400 font-poppins leading-relaxed"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
