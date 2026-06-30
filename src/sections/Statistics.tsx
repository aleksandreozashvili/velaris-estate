import React from 'react';
import { useLanguage } from '../i18n';
import { SectionHeading } from '../components/SectionHeading';
import { TrendingUp, Award, DollarSign, Users } from 'lucide-react';

export const Statistics: React.FC = () => {
  const { lang, t } = useLanguage();

  const stats = [
    {
      icon: DollarSign,
      label: t.stats.volume.label[lang],
      value: t.stats.volume.value,
      desc: lang === 'ka' ? 'წარმატებით დასრულებული გარიგებები' : lang === 'ru' ? 'Успешно закрытых сделок' : 'Closed residential & commercial volume',
    },
    {
      icon: Award,
      label: t.stats.properties.label[lang],
      value: t.stats.properties.value,
      desc: lang === 'ka' ? 'შემოწმებული პრემიუმ ლისტინგი' : lang === 'ru' ? 'Проверенная база премиум-класса' : 'Vetted luxury residential listings',
    },
    {
      icon: TrendingUp,
      label: t.stats.roi.label[lang],
      value: t.stats.roi.value,
      desc: lang === 'ka' ? 'გარანტირებული საიჯარო ამონაგები' : lang === 'ru' ? 'Средняя арендная доходность' : 'Historical net rental yield',
    },
    {
      icon: Users,
      label: t.stats.satisfaction.label[lang],
      value: t.stats.satisfaction.value,
      desc: lang === 'ka' ? 'ლოიალური საერთაშორისო კლიენტები' : lang === 'ru' ? 'Лояльные международные клиенты' : 'Loyal private client retention rate',
    },
  ];

  return (
    <section className="py-20 bg-gray-50 dark:bg-dark-surface/60 border-y border-gray-200/60 dark:border-white/5 transition-colors relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge={t.stats.badge[lang]}
          title={t.stats.title[lang]}
          align="center"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {stats.map((stat, idx) => {
            const IconComponent = stat.icon;
            return (
              <div
                key={idx}
                className="group relative p-8 rounded-3xl bg-white dark:bg-dark-card border border-gray-200/80 dark:border-white/10 shadow-lg hover:shadow-2xl hover:border-gold-500/50 transition-all duration-300 flex flex-col justify-between overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-gold-500/5 rounded-full blur-2xl group-hover:bg-gold-500/15 transition-all" />

                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-gold-500/10 dark:bg-gold-500/15 text-gold-600 dark:text-gold-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <IconComponent className="w-7 h-7" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider text-gray-400">
                    #0{idx + 1}
                  </span>
                </div>

                <div>
                  <h3 className="text-4xl sm:text-5xl font-black text-gray-900 dark:text-white tracking-tight mb-2 font-display text-gradient-gold">
                    {stat.value}
                  </h3>
                  <h4 className="text-base font-bold text-gray-800 dark:text-gray-200 mb-1">
                    {stat.label}
                  </h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400 font-light leading-relaxed">
                    {stat.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
