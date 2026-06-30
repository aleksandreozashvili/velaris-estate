import React from 'react';
import { useLanguage } from '../i18n';
import { SectionHeading } from '../components/SectionHeading';
import { services } from '../data/services';
import { Building2, Key, ShieldCheck, TrendingUp, CheckCircle2 } from 'lucide-react';

const iconMap: Record<string, React.FC<{ className?: string }>> = {
  Building2,
  Key,
  ShieldCheck,
  TrendingUp,
};

export const Services: React.FC = () => {
  const { lang, t } = useLanguage();

  return (
    <section id="services" className="py-24 bg-gray-100/60 dark:bg-dark-surface/40 border-y border-gray-200/50 dark:border-white/5 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge={t.services.badge[lang]}
          title={t.services.title[lang]}
          subtitle={t.services.subtitle[lang]}
          align="center"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {services.map((service) => {
            const Icon = iconMap[service.iconName] || Building2;
            return (
              <div
                key={service.id}
                className="group p-8 sm:p-10 rounded-3xl bg-white dark:bg-dark-card border border-gray-200 dark:border-white/10 shadow-xl hover:border-gold-500/50 transition-all duration-300 flex flex-col justify-between relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-40 h-40 bg-gold-500/5 rounded-full blur-3xl group-hover:bg-gold-500/15 transition-all pointer-events-none" />

                <div>
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-gold-gradient text-dark-bg flex items-center justify-center shadow-md shrink-0">
                      <Icon className="w-7 h-7" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-extrabold text-gray-900 dark:text-white group-hover:text-gold-500 transition-colors">
                        {service.title[lang]}
                      </h3>
                      <p className="text-xs font-semibold uppercase tracking-wider text-gold-600 dark:text-gold-400">
                        {service.subtitle[lang]}
                      </p>
                    </div>
                  </div>

                  <p className="text-gray-600 dark:text-gray-300 font-light leading-relaxed mb-8 text-base">
                    {service.description[lang]}
                  </p>

                  <div className="space-y-3 mb-8">
                    {service.bullets[lang].map((bullet, idx) => (
                      <div key={idx} className="flex items-center gap-3 text-sm text-gray-700 dark:text-gray-200 font-medium">
                        <CheckCircle2 className="w-4 h-4 text-gold-500 shrink-0" />
                        <span>{bullet}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6 border-t border-gray-100 dark:border-white/10 flex items-center justify-between">
                  <a
                    href="#contact"
                    className="text-sm font-bold text-gray-900 dark:text-white hover:text-gold-500 dark:hover:text-gold-400 transition-colors flex items-center gap-2"
                  >
                    <span>{t.services.learnMore[lang]}</span>
                    <span>→</span>
                  </a>
                  <span className="text-xs font-bold uppercase tracking-widest text-gray-400">
                    VIP Advisory
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
