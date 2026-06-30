import React from 'react';
import { useLanguage } from '../i18n';
import { SectionHeading } from '../components/SectionHeading';
import { benefits } from '../data/benefits';
import { Percent, ShieldAlert, Award, Zap } from 'lucide-react';

const iconMap: Record<string, React.FC<{ className?: string }>> = {
  Percent,
  ShieldAlert,
  Award,
  Zap,
};

export const Benefits: React.FC = () => {
  const { lang, t } = useLanguage();

  return (
    <section id="benefits" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SectionHeading
        badge={t.benefits.badge[lang]}
        title={t.benefits.title[lang]}
        subtitle={t.benefits.subtitle[lang]}
        align="center"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {benefits.map((item) => {
          const Icon = iconMap[item.iconName] || Award;
          return (
            <div
              key={item.id}
              className="group relative p-8 sm:p-10 rounded-3xl bg-white dark:bg-dark-surface border border-gray-200 dark:border-white/10 shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-48 h-48 bg-gold-gradient opacity-0 group-hover:opacity-10 rounded-full blur-3xl transition-opacity pointer-events-none" />

              <div>
                <div className="flex items-center justify-between mb-8">
                  <div className="w-16 h-16 rounded-2xl bg-gold-500/10 border border-gold-500/20 text-gold-600 dark:text-gold-400 flex items-center justify-center group-hover:bg-gold-500 group-hover:text-dark-bg transition-all">
                    <Icon className="w-8 h-8" />
                  </div>
                  <span className="px-4 py-1.5 rounded-full bg-gray-100 dark:bg-dark-card border border-gray-200 dark:border-white/10 text-xs font-black uppercase text-gold-600 dark:text-gold-400">
                    {item.stat}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white mb-4 group-hover:text-gold-500 transition-colors">
                  {item.title[lang]}
                </h3>

                <p className="text-gray-600 dark:text-gray-300 font-light leading-relaxed text-base sm:text-lg">
                  {item.description[lang]}
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-gray-100 dark:border-white/10 flex items-center justify-between">
                <span className="text-xs font-bold uppercase text-gray-400 tracking-widest">
                  Velaris Guarantee
                </span>
                <span className="text-gold-600 dark:text-gold-400 font-bold text-sm flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  →
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
