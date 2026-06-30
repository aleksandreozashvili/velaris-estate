import React from 'react';
import { useLanguage } from '../i18n';
import { SectionHeading } from '../components/SectionHeading';
import { ShieldCheck, Car, Lock, Sparkles } from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  const { lang, t } = useLanguage();

  const features = [
    {
      icon: Car,
      title: t.whyUs.conciergeTitle[lang],
      desc: t.whyUs.conciergeDesc[lang],
    },
    {
      icon: ShieldCheck,
      title: t.whyUs.legalTitle[lang],
      desc: t.whyUs.legalDesc[lang],
    },
    {
      icon: Lock,
      title: t.whyUs.unlistedTitle[lang],
      desc: t.whyUs.unlistedDesc[lang],
    },
  ];

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SectionHeading
        badge={t.whyUs.badge[lang]}
        title={t.whyUs.title[lang]}
        subtitle={t.whyUs.subtitle[lang]}
        align="center"
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        {features.map((feat, idx) => {
          const Icon = feat.icon;
          return (
            <div
              key={idx}
              className="p-8 sm:p-10 rounded-3xl bg-white dark:bg-dark-surface border border-gray-200 dark:border-white/10 shadow-xl hover:-translate-y-2 transition-all duration-300 relative group overflow-hidden"
            >
              <div className="w-16 h-16 rounded-2xl bg-gold-500/10 border border-gold-500/20 text-gold-600 dark:text-gold-400 flex items-center justify-center mb-8 group-hover:bg-gold-500 group-hover:text-dark-bg transition-all">
                <Icon className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-extrabold text-gray-900 dark:text-white mb-4 group-hover:text-gold-500 transition-colors">
                {feat.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 font-light leading-relaxed text-base">
                {feat.desc}
              </p>
            </div>
          );
        })}
      </div>

      {/* Luxury Quote Banner */}
      <div className="p-8 sm:p-12 rounded-3xl glass-panel-gold flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gold-500 text-dark-bg flex items-center justify-center shrink-0 shadow-lg">
            <Sparkles className="w-7 h-7" />
          </div>
          <div>
            <h4 className="text-xl sm:text-2xl font-black text-gray-900 dark:text-white">
              {lang === 'ka' ? 'მზად ხართ ექსკლუზიური ტურისთვის?' : lang === 'ru' ? 'Готовы к индивидуальному туру?' : 'Ready for a Private Property Inspection?'}
            </h4>
            <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 font-light mt-1">
              {lang === 'ka' ? 'დაგვიკავშირდით ახლავე და დაჯავშნეთ კერძო ჩვენება' : lang === 'ru' ? 'Свяжитесь с нами для бронирования VIP-показа' : 'Connect with our senior partners for confidential showings.'}
            </p>
          </div>
        </div>
        <a
          href="#contact"
          className="px-8 py-4 rounded-2xl bg-gray-900 text-white dark:bg-white dark:text-dark-bg font-extrabold shadow-xl hover:scale-105 transition-transform whitespace-nowrap"
        >
          {t.hero.ctaConsult[lang]}
        </a>
      </div>
    </section>
  );
};
