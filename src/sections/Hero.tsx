import React, { useState } from 'react';
import { useLanguage } from '../i18n';
import { Search, MapPin, Building2, ChevronRight, ShieldAlert, Sparkles } from 'lucide-react';

interface HeroProps {
  onSearchFilter?: (type: string, district: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onSearchFilter }) => {
  const { lang, t } = useLanguage();
  const [selectedType, setSelectedType] = useState('all');
  const [selectedDistrict, setSelectedDistrict] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearchFilter) {
      onSearchFilter(selectedType, selectedDistrict);
      const portfolioElement = document.getElementById('portfolio');
      if (portfolioElement) {
        portfolioElement.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const districts = [
    { ka: 'ვაკე', en: 'Vake', ru: 'Ваке', val: 'Vake' },
    { ka: 'მთაწმინდა', en: 'Mtatsminda', ru: 'Мтацминда', val: 'Mtatsminda' },
    { ka: 'ვერა', en: 'Vera', ru: 'Вера', val: 'Vera' },
    { ka: 'საბურთალო', en: 'Saburtalo', ru: 'Сабуртало', val: 'Saburtalo' },
    { ka: 'კრწანისი', en: 'Krtsanisi', ru: 'Крцаниси', val: 'Krtsanisi' },
    { ka: 'სოლოლაკი', en: 'Sololaki', ru: 'Сололаки', val: 'Sololaki' },
  ];

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-28 pb-20 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=80"
          alt="Luxury Architecture Tbilisi"
          className="w-full h-full object-cover scale-105 animate-pulse-slow opacity-25 dark:opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-gray-50/90 via-gray-50/70 to-gray-50 dark:from-dark-bg/95 dark:via-dark-bg/80 dark:to-dark-bg" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-gold-gradient opacity-10 blur-[140px] rounded-full pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center max-w-4xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold-500/10 dark:bg-gold-500/15 border border-gold-500/30 text-gold-600 dark:text-gold-400 text-xs sm:text-sm font-extrabold tracking-wide uppercase mb-8 animate-bounce-subtle shadow-sm">
            <Sparkles className="w-4 h-4 text-gold-500" />
            <span>{t.hero.badge[lang]}</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-gray-900 dark:text-white leading-[1.1] mb-6 font-display">
            {lang === 'ka' ? (
              <>
                ექსკლუზიური <span className="text-gradient-gold">უძრავი ქონება</span> თბილისის გულში
              </>
            ) : lang === 'ru' ? (
              <>
                Элитная <span className="text-gradient-gold">недвижимость</span> и инвестиции в Тбилиси
              </>
            ) : (
              <>
                Prestigious <span className="text-gradient-gold">Real Estate</span> & Assets in Tbilisi
              </>
            )}
          </h1>

          <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 font-light leading-relaxed max-w-2xl mx-auto mb-10">
            {t.hero.subheadline[lang]}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-xs sm:text-sm font-bold text-gray-700 dark:text-gray-300 mb-12">
            <div className="flex items-center gap-2 bg-white/80 dark:bg-dark-surface/80 px-4 py-2 rounded-xl border border-gray-200 dark:border-white/10 shadow-sm">
              <ShieldAlert className="w-4 h-4 text-gold-500" />
              <span>{lang === 'ka' ? '100% იურიდიული გარანტია' : lang === 'ru' ? '100% юридическая чистота' : '100% Clear Title Guarantee'}</span>
            </div>
            <div className="flex items-center gap-2 bg-white/80 dark:bg-dark-surface/80 px-4 py-2 rounded-xl border border-gray-200 dark:border-white/10 shadow-sm">
              <span className="text-gold-500 font-black">12-15%</span>
              <span>{lang === 'ka' ? 'საიჯარო ამონაგები' : lang === 'ru' ? 'Доходность в год' : 'Avg. Rental ROI'}</span>
            </div>
            <div className="flex items-center gap-2 bg-white/80 dark:bg-dark-surface/80 px-4 py-2 rounded-xl border border-gray-200 dark:border-white/10 shadow-sm">
              <span className="text-emerald-500 font-black">0%</span>
              <span>{lang === 'ka' ? 'ქონების გადასახადი' : lang === 'ru' ? 'Налог на имущество' : 'Property Holding Tax'}</span>
            </div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto p-4 sm:p-6 rounded-3xl bg-white/90 dark:bg-dark-surface/90 backdrop-blur-2xl border border-gray-200/80 dark:border-white/15 shadow-2xl">
          <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            <div className="md:col-span-4 flex flex-col">
              <label className="text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1.5 flex items-center gap-1.5">
                <Building2 className="w-3.5 h-3.5 text-gold-500" />
                <span>{lang === 'ka' ? 'გარიგების ტიპი' : lang === 'ru' ? 'Тип сделки' : 'Transaction Type'}</span>
              </label>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full bg-gray-100 dark:bg-dark-card text-gray-900 dark:text-white font-bold text-sm rounded-2xl px-4 py-3.5 border border-transparent focus:border-gold-500 focus:outline-none transition-colors"
              >
                <option value="all">{lang === 'ka' ? 'ყველა (ყიდვა / ქირა)' : lang === 'ru' ? 'Все (Продажа / Аренда)' : 'All (Buy / Rent)'}</option>
                <option value="sale">{lang === 'ka' ? 'ყიდვა (For Sale)' : lang === 'ru' ? 'Купить (For Sale)' : 'Buy Property'}</option>
                <option value="rental">{lang === 'ka' ? 'ქირაობა (For Rent)' : lang === 'ru' ? 'Арендовать (For Rent)' : 'Rent Property'}</option>
              </select>
            </div>

            <div className="md:col-span-5 flex flex-col">
              <label className="text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1.5 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-gold-500" />
                <span>{lang === 'ka' ? 'უბანი / ლოკაცია' : lang === 'ru' ? 'Район Тбилиси' : 'Tbilisi District'}</span>
              </label>
              <select
                value={selectedDistrict}
                onChange={(e) => setSelectedDistrict(e.target.value)}
                className="w-full bg-gray-100 dark:bg-dark-card text-gray-900 dark:text-white font-bold text-sm rounded-2xl px-4 py-3.5 border border-transparent focus:border-gold-500 focus:outline-none transition-colors"
              >
                <option value="">{lang === 'ka' ? 'ყველა უბანი თბილისში' : lang === 'ru' ? 'Все районы Тбилиси' : 'All Districts in Tbilisi'}</option>
                {districts.map((d, idx) => (
                  <option key={idx} value={d.val}>
                    {d[lang]} ({d.en})
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-3 pt-2 md:pt-6">
              <button
                type="submit"
                className="w-full py-3.5 px-6 rounded-2xl bg-gold-gradient text-dark-bg font-black text-sm uppercase tracking-wider shadow-lg hover:opacity-95 hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
              >
                <Search className="w-4 h-4 stroke-[3]" />
                <span>{lang === 'ka' ? 'ძიება' : lang === 'ru' ? 'Найти' : 'Search'}</span>
              </button>
            </div>
          </form>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#portfolio"
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gray-900 text-white dark:bg-white dark:text-dark-bg font-extrabold text-sm sm:text-base flex items-center justify-center gap-2 shadow-xl hover:scale-105 transition-transform"
          >
            <span>{t.hero.ctaExplore[lang]}</span>
            <ChevronRight className="w-5 h-5" />
          </a>
          <a
            href="#contact"
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-white dark:bg-dark-surface text-gray-900 dark:text-white border border-gray-200 dark:border-white/10 font-extrabold text-sm sm:text-base flex items-center justify-center gap-2 hover:border-gold-500 transition-colors shadow-md"
          >
            <span>{t.hero.ctaConsult[lang]}</span>
          </a>
        </div>
      </div>
    </section>
  );
};
