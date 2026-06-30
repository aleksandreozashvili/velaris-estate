import React, { useState } from 'react';
import { useLanguage } from '../i18n';
import { SectionHeading } from '../components/SectionHeading';
import { faqData } from '../data/faq';
import { ChevronDown, Search, HelpCircle } from 'lucide-react';

export const FAQSection: React.FC = () => {
  const { lang, t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [openId, setOpenId] = useState<string | null>(faqData[0]?.id || null);

  const toggleAccordion = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  const filteredFaqs = faqData.filter((item) => {
    const q = item.question[lang].toLowerCase();
    const a = item.answer[lang].toLowerCase();
    return q.includes(searchQuery.toLowerCase()) || a.includes(searchQuery.toLowerCase());
  });

  return (
    <section id="faq" className="py-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
      <SectionHeading
        badge={t.faq.badge[lang]}
        title={t.faq.title[lang]}
        align="center"
      />

      {/* Search Input */}
      <div className="relative max-w-xl mx-auto mb-12">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={t.faq.searchPlaceholder[lang]}
          className="w-full h-14 pl-12 pr-4 rounded-2xl bg-white dark:bg-dark-surface border border-gray-200 dark:border-white/10 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:border-gold-500 shadow-sm transition-colors text-sm font-medium"
        />
      </div>

      {/* Accordion List */}
      <div className="space-y-4">
        {filteredFaqs.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div
              key={item.id}
              className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                isOpen
                  ? 'bg-white dark:bg-dark-surface border-gold-500/50 shadow-xl'
                  : 'bg-white/60 dark:bg-dark-surface/60 border-gray-200 dark:border-white/10 hover:border-gray-300 dark:hover:border-white/20'
              }`}
            >
              <button
                onClick={() => toggleAccordion(item.id)}
                aria-expanded={isOpen}
                className="w-full p-6 text-left flex items-center justify-between gap-4 font-bold text-gray-900 dark:text-white text-base sm:text-lg"
              >
                <div className="flex items-center gap-3.5">
                  <HelpCircle className="w-5 h-5 text-gold-500 shrink-0" />
                  <span>{item.question[lang]}</span>
                </div>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center bg-gray-100 dark:bg-dark-card text-gray-600 dark:text-gray-300 transition-transform duration-300 shrink-0 ${isOpen ? 'rotate-180 bg-gold-500 text-dark-bg' : ''}`}>
                  <ChevronDown className="w-4 h-4" />
                </div>
              </button>

              {isOpen && (
                <div className="px-6 pb-6 pt-2 border-t border-gray-100 dark:border-white/5 text-gray-600 dark:text-gray-300 font-light leading-relaxed text-base">
                  <span className="inline-block px-2.5 py-0.5 rounded text-xs font-semibold bg-gold-500/10 text-gold-600 dark:text-gold-400 mb-3">
                    {item.category[lang]}
                  </span>
                  <p>{item.answer[lang]}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
