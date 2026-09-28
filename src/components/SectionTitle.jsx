import React from 'react';
import { motion } from 'framer-motion';

const SectionTitle = ({
  badge,
  title,
  subtitle,
  align = 'center',
  className = ''
}) => {
  const alignmentClasses = {
    center: 'text-center mx-auto max-w-2xl',
    left: 'text-left max-w-2xl',
    right: 'text-right ml-auto max-w-2xl'
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`mb-12 ${alignmentClasses[align]} ${className}`}
    >
      {badge && (
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#6B4423]/10 text-[#6B4423] font-semibold text-xs tracking-wider uppercase mb-3">
          {badge}
        </span>
      )}
      {title && (
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-serif text-[#3E2723] leading-tight tracking-tight mb-4">
          {title}
        </h2>
      )}
      {subtitle && (
        <p className="text-base sm:text-lg text-[#6B4423]/80 font-normal leading-relaxed">
          {subtitle}
        </p>
      )}
      <div className={`mt-4 flex items-center gap-2 ${align === 'center' ? 'justify-center' : align === 'right' ? 'justify-end' : 'justify-start'}`}>
        <span className="h-1 w-12 rounded-full bg-[#6B4423]"></span>
        <span className="h-1.5 w-3 rounded-full bg-[#556B2F]"></span>
        <span className="h-1 w-4 rounded-full bg-[#6B4423]/40"></span>
      </div>
    </motion.div>
  );
};

export default SectionTitle;
