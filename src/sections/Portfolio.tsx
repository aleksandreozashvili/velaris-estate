import React, { useState, useEffect } from 'react';
import { useLanguage } from '../i18n';
import { SectionHeading } from '../components/SectionHeading';
import { properties } from '../data/properties';
import type { Property, PropertyCategory } from '../types';
import { PropertyModal } from '../components/PropertyModal';
import { MapPin, Bed, Bath, Maximize, ArrowUpRight, Sparkles } from 'lucide-react';

interface PortfolioProps {
  filterType?: string;
  filterDistrict?: string;
}

export const Portfolio: React.FC<PortfolioProps> = ({ filterType = 'all', filterDistrict = '' }) => {
  const { lang, t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<PropertyCategory>('all');
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);

  useEffect(() => {
    if (filterType === 'sale') setActiveCategory('sales');
    else if (filterType === 'rental') setActiveCategory('rentals');
    else setActiveCategory('all');
  }, [filterType]);

  const categories: { key: PropertyCategory; label: { ka: string; en: string; ru: string } }[] = [
    { key: 'all', label: { ka: 'ყველა ობიექტი', en: 'All Properties', ru: 'Все объекты' } },
    { key: 'sales', label: { ka: 'გაყიდვა', en: 'For Sale', ru: 'Продажа' } },
    { key: 'rentals', label: { ka: 'გაქირავება', en: 'For Rent', ru: 'Аренда' } },
    { key: 'penthouse', label: { ka: 'პენტჰაუსები', en: 'Penthouses', ru: 'Пентхаусы' } },
    { key: 'commercial', label: { ka: 'კომერციული', en: 'Commercial', ru: 'Коммерческая' } },
  ];

  const filteredProperties = properties.filter((prop) => {
    if (activeCategory !== 'all' && prop.category !== activeCategory) {
      if (!(activeCategory === 'sales' && prop.type === 'sale') && !(activeCategory === 'rentals' && prop.type === 'rental')) {
        return false;
      }
    }
    if (filterDistrict && prop.district.toLowerCase() !== filterDistrict.toLowerCase()) {
      return false;
    }
    return true;
  });

  return (
    <section id="portfolio" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SectionHeading
        badge={t.portfolio.badge[lang]}
        title={t.portfolio.title[lang]}
        subtitle={t.portfolio.subtitle[lang]}
        align="center"
      />

      <div className="flex flex-wrap items-center justify-center gap-3 mb-14">
        {categories.map((cat) => (
          <button
            key={cat.key}
            onClick={() => setActiveCategory(cat.key)}
            className={`px-6 py-3 rounded-2xl text-sm font-extrabold transition-all duration-300 ${
              activeCategory === cat.key
                ? 'bg-gold-500 text-dark-bg shadow-lg shadow-gold-500/25 scale-105'
                : 'bg-white dark:bg-dark-surface border border-gray-200 dark:border-white/10 text-gray-700 dark:text-gray-300 hover:border-gold-500/50'
            }`}
          >
            {cat.label[lang]}
          </button>
        ))}
      </div>

      {filterDistrict && (
        <div className="mb-8 p-4 rounded-2xl bg-gold-500/10 border border-gold-500/30 text-gold-600 dark:text-gold-400 text-sm font-bold flex items-center justify-between max-w-xl mx-auto">
          <span>{lang === 'ka' ? `გაფილტრულია უბნით: ${filterDistrict}` : `Filtered by District: ${filterDistrict}`}</span>
          <button
            onClick={() => window.location.reload()}
            className="underline text-xs"
          >
            {lang === 'ka' ? 'ფილტრის გასუფთავება' : 'Reset filter'}
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProperties.map((prop) => (
          <div
            key={prop.id}
            onClick={() => setSelectedProperty(prop)}
            className="group cursor-pointer rounded-3xl bg-white dark:bg-dark-surface border border-gray-200 dark:border-white/10 shadow-xl overflow-hidden hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 flex flex-col justify-between"
          >
            <div className="relative h-64 w-full bg-gray-900 overflow-hidden">
              <img
                src={prop.images[0]}
                alt={prop.title[lang]}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />

              {prop.isExclusive && (
                <div className="absolute top-4 left-4 z-10 px-3.5 py-1 rounded-full bg-gold-500 text-dark-bg text-xs font-black uppercase tracking-wider flex items-center gap-1 shadow-md">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{t.portfolio.exclusiveBadge[lang]}</span>
                </div>
              )}

              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                <div>
                  <span className="text-xs text-white/80 uppercase tracking-widest block font-medium">
                    {prop.type === 'sale' ? (lang === 'ka' ? 'გაყიდვა' : lang === 'ru' ? 'Продажа' : 'For Sale') : (lang === 'ka' ? 'გაქირავება' : lang === 'ru' ? 'Аренда' : 'For Rent')}
                  </span>
                  <span className="text-2xl font-black text-white">
                    {prop.currency === '$' ? `$${prop.price.toLocaleString()}` : `${prop.price.toLocaleString()} ${prop.currency}`}
                  </span>
                </div>
                <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white group-hover:bg-gold-500 group-hover:text-dark-bg transition-colors">
                  <ArrowUpRight className="w-5 h-5" />
                </div>
              </div>
            </div>

            <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-1.5 text-xs text-gold-600 dark:text-gold-400 font-bold mb-2">
                  <MapPin className="w-3.5 h-3.5 shrink-0" />
                  <span>{prop.location[lang]}</span>
                </div>

                <h3 className="text-xl font-extrabold text-gray-900 dark:text-white mb-3 group-hover:text-gold-500 transition-colors line-clamp-2">
                  {prop.title[lang]}
                </h3>

                <p className="text-sm text-gray-600 dark:text-gray-400 font-light line-clamp-2 mb-6">
                  {prop.description[lang]}
                </p>
              </div>

              <div className="pt-4 border-t border-gray-100 dark:border-white/10 flex items-center justify-between text-xs text-gray-700 dark:text-gray-300 font-semibold">
                <div className="flex items-center gap-1.5">
                  <Maximize className="w-4 h-4 text-gold-500" />
                  <span>{prop.area} {t.portfolio.sqm[lang]}</span>
                </div>
                {prop.bedrooms > 0 && (
                  <div className="flex items-center gap-1.5">
                    <Bed className="w-4 h-4 text-gold-500" />
                    <span>{prop.bedrooms} {t.portfolio.beds[lang]}</span>
                  </div>
                )}
                <div className="flex items-center gap-1.5">
                  <Bath className="w-4 h-4 text-gold-500" />
                  <span>{prop.bathrooms} {t.portfolio.baths[lang]}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <PropertyModal
        property={selectedProperty}
        onClose={() => setSelectedProperty(null)}
      />
    </section>
  );
};
