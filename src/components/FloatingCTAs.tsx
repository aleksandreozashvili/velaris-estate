import React from 'react';
import { Phone, MessageSquare } from 'lucide-react';
import { useLanguage } from '../i18n';

export const FloatingCTAs: React.FC = () => {
  const { lang } = useLanguage();

  const labels = {
    call: { ka: 'დარეკვა', en: 'Call', ru: 'Звонок' },
    chat: { ka: 'WhatsApp', en: 'WhatsApp', ru: 'WhatsApp' }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 items-end">
      {/* Call Button */}
      <a
        href="tel:+995500880990"
        aria-label="Direct Phone Call"
        className="group relative flex items-center gap-2.5 px-4 py-3 rounded-full bg-gray-900 text-white dark:bg-gold-500 dark:text-dark-bg font-bold shadow-xl hover:scale-105 transition-all duration-300 border border-white/10 dark:border-gold-400"
      >
        <div className="absolute -inset-0.5 rounded-full bg-gold-500 opacity-0 group-hover:opacity-40 blur transition duration-300 animate-pulse"></div>
        <Phone className="w-5 h-5 text-gold-400 dark:text-dark-bg animate-bounce" />
        <span className="text-xs sm:text-sm font-extrabold pr-1">
          {labels.call[lang]}
        </span>
      </a>

      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/995500880990"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp Live Chat"
        className="group relative flex items-center gap-2.5 px-5 py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold shadow-2xl hover:scale-105 transition-all duration-300 border border-emerald-400/30"
      >
        <span className="absolute -top-1 -right-1 flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
        </span>
        <MessageSquare className="w-6 h-6 fill-white" />
        <span className="text-sm font-black pr-1">
          {labels.chat[lang]}
        </span>
      </a>
    </div>
  );
};
