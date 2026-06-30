import React from 'react';
import { useLanguage } from '../i18n';
import { SectionHeading } from '../components/SectionHeading';
import { testimonials } from '../data/testimonials';
import { Star, Quote, ShieldCheck } from 'lucide-react';

export const Testimonials: React.FC = () => {
  const { lang, t } = useLanguage();

  return (
    <section className="py-24 bg-gray-100/60 dark:bg-dark-surface/40 border-y border-gray-200/50 dark:border-white/5 transition-colors relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge={t.testimonials.badge[lang]}
          title={t.testimonials.title[lang]}
          align="center"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((test) => (
            <div
              key={test.id}
              className="p-8 sm:p-10 rounded-3xl bg-white dark:bg-dark-card border border-gray-200 dark:border-white/10 shadow-xl relative flex flex-col justify-between hover:border-gold-500/50 transition-all duration-300"
            >
              <Quote className="w-10 h-10 text-gold-500/20 absolute top-6 right-6 pointer-events-none" />

              <div>
                {/* Rating */}
                <div className="flex gap-1 mb-6">
                  {Array.from({ length: test.rating }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-gold-500 text-gold-500" />
                  ))}
                </div>

                <p className="text-gray-700 dark:text-gray-200 font-light italic leading-relaxed mb-8 text-base sm:text-lg">
                  "{test.quote[lang]}"
                </p>
              </div>

              {/* Author */}
              <div className="flex items-center gap-4 pt-6 border-t border-gray-100 dark:border-white/10">
                <img
                  src={test.avatar}
                  alt={test.name}
                  className="w-14 h-14 rounded-full object-cover border-2 border-gold-500/30"
                />
                <div>
                  <h4 className="font-extrabold text-gray-900 dark:text-white text-base flex items-center gap-1.5">
                    <span>{test.name}</span>
                    <ShieldCheck className="w-4 h-4 text-gold-500" />
                  </h4>
                  <p className="text-xs font-semibold text-gold-600 dark:text-gold-400">
                    {test.role[lang]}
                  </p>
                  <p className="text-[11px] text-gray-400">
                    {test.location[lang]}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
