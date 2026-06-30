import React from 'react';
import { useLanguage } from '../i18n';
import { SectionHeading } from '../components/SectionHeading';

export const HowItWorks: React.FC = () => {
  const { lang, t } = useLanguage();

  const steps = [
    {
      num: '01',
      title: t.howItWorks.step1Title[lang],
      desc: t.howItWorks.step1Desc[lang],
    },
    {
      num: '02',
      title: t.howItWorks.step2Title[lang],
      desc: t.howItWorks.step2Desc[lang],
    },
    {
      num: '03',
      title: t.howItWorks.step3Title[lang],
      desc: t.howItWorks.step3Desc[lang],
    },
    {
      num: '04',
      title: t.howItWorks.step4Title[lang],
      desc: t.howItWorks.step4Desc[lang],
    },
  ];

  return (
    <section id="how-it-works" className="py-24 bg-gray-50 dark:bg-dark-surface/60 border-y border-gray-200/60 dark:border-white/5 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge={t.howItWorks.badge[lang]}
          title={t.howItWorks.title[lang]}
          align="center"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {steps.map((step, idx) => (
            <div
              key={idx}
              className="relative p-8 rounded-3xl bg-white dark:bg-dark-card border border-gray-200 dark:border-white/10 shadow-xl hover:border-gold-500/50 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-8">
                  <span className="text-4xl sm:text-5xl font-black text-gradient-gold font-display">
                    {step.num}
                  </span>
                  <div className="w-10 h-1 rounded-full bg-gold-gradient" />
                </div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-gray-900 dark:text-white mb-4">
                  {step.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 font-light leading-relaxed text-sm sm:text-base">
                  {step.desc}
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-gray-100 dark:border-white/5 flex items-center justify-between text-xs text-gray-400 font-bold uppercase tracking-widest">
                <span>Step {step.num}</span>
                <span className="text-gold-500">✓</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
