import React, { useState } from 'react';
import { useLanguage } from '../i18n';
import { Mail, Phone, MessageSquare, Send, Check } from 'lucide-react';

export const Footer: React.FC = () => {
  const { lang, setLang, t } = useLanguage();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  const navLinks = [
    { href: '#home', label: t.nav.home[lang] },
    { href: '#portfolio', label: t.nav.portfolio[lang] },
    { href: '#services', label: t.nav.services[lang] },
    { href: '#benefits', label: t.nav.benefits[lang] },
    { href: '#how-it-works', label: t.nav.howItWorks[lang] },
    { href: '#faq', label: t.nav.faq[lang] },
    { href: '#contact', label: t.nav.contact[lang] },
  ];

  const districts = [
    { name: lang === 'ka' ? 'ვაკე' : lang === 'ru' ? 'Ваке' : 'Vake', count: '140+ Properties' },
    { name: lang === 'ka' ? 'მთაწმინდა' : lang === 'ru' ? 'Мтацминда' : 'Mtatsminda', count: '85+ Properties' },
    { name: lang === 'ka' ? 'ვერა' : lang === 'ru' ? 'Вера' : 'Vera', count: '60+ Properties' },
    { name: lang === 'ka' ? 'საბურთალო' : lang === 'ru' ? 'Сабуртало' : 'Saburtalo', count: '190+ Properties' },
    { name: lang === 'ka' ? 'კრწანისი' : lang === 'ru' ? 'Крцаниси' : 'Krtsanisi', count: '45+ Villas' },
    { name: lang === 'ka' ? 'ძველი თბილისი' : lang === 'ru' ? 'Старый Тбилиси' : 'Old Tbilisi', count: '75+ Heritage' },
  ];

  return (
    <footer className="bg-gray-900 dark:bg-dark-bg text-gray-300 pt-20 pb-12 border-t border-gray-800 dark:border-white/10 relative overflow-hidden">
      <div className="absolute top-0 right-1/3 w-96 h-96 bg-gold-500/10 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-gray-800 dark:border-white/10">
          <div className="lg:col-span-4 space-y-6">
            <a href="#home" className="flex items-center gap-3 group">
              <div className="w-12 h-12 flex items-center justify-center group-hover:scale-105 transition-transform shrink-0">
                <img
                  src="/logo.png"
                  alt="Velaris Estate Logo"
                  className="w-full h-full object-contain filter drop-shadow-[0_0_10px_rgba(212,175,55,0.35)]"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-black tracking-widest text-white uppercase leading-none font-display">
                  VELARIS
                </span>
                <span className="text-[10px] tracking-[0.3em] text-gold-400 font-semibold uppercase">
                  ESTATE
                </span>
              </div>
            </a>

            <p className="text-sm font-light text-gray-400 leading-relaxed max-w-sm">
              {t.footer.desc[lang]}
            </p>

            <div className="pt-2 flex items-center gap-3">
              <a
                href="tel:+995500880990"
                aria-label="Direct Phone Call"
                className="w-10 h-10 rounded-xl bg-gray-800 hover:bg-gold-500 hover:text-dark-bg transition-colors flex items-center justify-center text-gold-400"
              >
                <Phone className="w-5 h-5" />
              </a>
              <a
                href="https://wa.me/995500880990"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Live Chat"
                className="w-10 h-10 rounded-xl bg-gray-800 hover:bg-emerald-500 hover:text-white transition-colors flex items-center justify-center text-emerald-400"
              >
                <MessageSquare className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">
              {t.footer.quickLinks[lang]}
            </h4>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-gold-400 transition-colors font-medium"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">
              {t.footer.districts[lang]}
            </h4>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {districts.map((d, idx) => (
                <li key={idx} className="flex flex-col">
                  <span className="text-sm text-gray-300 font-semibold">{d.name}</span>
                  <span className="text-[11px] text-gray-500">{d.count}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">
              {t.footer.newsletterTitle[lang]}
            </h4>
            <p className="text-xs text-gray-400 font-light leading-relaxed">
              {t.footer.newsletterDesc[lang]}
            </p>
            <form onSubmit={handleSubscribe} className="space-y-3">
              <div className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.footer.emailInput[lang]}
                  className="w-full h-12 pl-4 pr-10 rounded-xl bg-gray-800/80 border border-gray-700 text-white text-xs focus:outline-none focus:border-gold-500 transition-colors"
                />
                <Mail className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              </div>
              <button
                type="submit"
                disabled={subscribed}
                className="w-full py-3 rounded-xl bg-gold-gradient text-dark-bg font-extrabold text-xs uppercase tracking-wider hover:opacity-95 transition-opacity flex items-center justify-center gap-2"
              >
                {subscribed ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>{lang === 'ka' ? 'გამოწერილია' : lang === 'ru' ? 'Подписано' : 'Subscribed'}</span>
                  </>
                ) : (
                  <>
                    <span>{t.footer.subscribeBtn[lang]}</span>
                    <Send className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <div>{t.footer.copyright[lang]}</div>

          <div className="flex items-center gap-4">
            <span className="uppercase text-[10px] tracking-widest text-gray-400">Language:</span>
            <div className="flex gap-2">
              <button
                onClick={() => setLang('ka')}
                className={`font-bold transition-colors ${lang === 'ka' ? 'text-gold-400 underline' : 'hover:text-white'}`}
              >
                ქართული (KA)
              </button>
              <button
                onClick={() => setLang('en')}
                className={`font-bold transition-colors ${lang === 'en' ? 'text-gold-400 underline' : 'hover:text-white'}`}
              >
                English (EN)
              </button>
              <button
                onClick={() => setLang('ru')}
                className={`font-bold transition-colors ${lang === 'ru' ? 'text-gold-400 underline' : 'hover:text-white'}`}
              >
                Русский (RU)
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
