import React from 'react';

interface SectionHeadingProps {
  badge: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  badge,
  title,
  subtitle,
  align = 'center',
}) => {
  return (
    <div className={`mb-12 md:mb-16 ${align === 'center' ? 'text-center mx-auto max-w-3xl' : 'text-left max-w-2xl'}`}>
      <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-600 dark:text-gold-400 text-xs font-semibold tracking-widest uppercase mb-4 shadow-sm ${align === 'center' ? 'justify-center' : ''}`}>
        <span className="w-1.5 h-1.5 rounded-full bg-gold-500 animate-pulse"></span>
        {badge}
      </div>
      <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white mb-6 leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 font-light leading-relaxed">
          {subtitle}
        </p>
      )}
      <div className={`mt-6 h-1 w-20 bg-gold-gradient rounded-full ${align === 'center' ? 'mx-auto' : ''}`} />
    </div>
  );
};
