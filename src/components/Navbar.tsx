import React, { useState, useEffect } from 'react';
import { useLanguage } from '../i18n';
import { useTheme } from '../context/ThemeContext';
import type { Language } from '../types';
import { Phone, MessageSquare, Sun, Moon, Menu, X, Globe } from 'lucide-react';

export const Navbar: React.FC = () => {
  const { lang, setLang, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const languages: { code: Language; label: string }[] = [
    { code: 'ka', label: 'KA' },
    { code: 'en', label: 'EN' },
    { code: 'ru', label: 'RU' },
  ];

  const navLinks = [
    { href: '#home', label: t.nav.home[lang] },
    { href: '#portfolio', label: t.nav.portfolio[lang] },
    { href: '#services', label: t.nav.services[lang] },
    { href: '#benefits', label: t.nav.benefits[lang] },
    { href: '#how-it-works', label: t.nav.howItWorks[lang] },
    { href: '#faq', label: t.nav.faq[lang] },
    { href: '#contact', label: t.nav.contact[lang] },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/85 dark:bg-dark-bg/85 backdrop-blur-xl border-b border-gray-200/50 dark:border-white/10 shadow-lg py-3.5'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <a href="#home" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold-400 via-gold-500 to-gold-700 flex items-center justify-center shadow-gold-glow group-hover:scale-105 transition-transform">
            <svg className="w-6 h-6 text-dark-bg" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2L2 22h4l6-12 6 12h4L12 2z"/>
              <path d="M12 8L7 18h10L12 8z" opacity="0.3"/>
            </svg>
          </div>
          <div className="flex flex-col">
            <span className="text-xl sm:text-2xl font-black tracking-widest text-gray-900 dark:text-white uppercase leading-none font-display">
              VELARI
            </span>
            <span className="text-[10px] tracking-[0.3em] text-gold-600 dark:text-gold-400 font-semibold uppercase">
              ESTATE
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-gold-600 dark:hover:text-gold-400 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions & Switchers */}
        <div className="hidden sm:flex items-center gap-4">
          {/* Language Switcher */}
          <div className="flex items-center bg-gray-100 dark:bg-dark-surface p-1 rounded-full border border-gray-200 dark:border-white/10 text-xs font-semibold">
            <Globe className="w-3.5 h-3.5 ml-2 mr-1 text-gold-500 hidden md:inline" />
            {languages.map((item) => (
              <button
                key={item.code}
                onClick={() => setLang(item.code)}
                className={`px-2.5 py-1 rounded-full transition-all ${
                  lang === item.code
                    ? 'bg-gold-500 text-dark-bg shadow-sm font-bold'
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Theme Switcher */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle Theme"
            className="p-2.5 rounded-full bg-gray-100 dark:bg-dark-surface text-gray-700 dark:text-gray-300 hover:text-gold-500 dark:hover:text-gold-400 border border-gray-200 dark:border-white/10 transition-colors"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Direct Call Button */}
          <a
            href="tel:+995500880990"
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gray-900 text-white dark:bg-white dark:text-dark-bg text-sm font-bold hover:bg-gold-500 dark:hover:bg-gold-500 dark:hover:text-dark-bg transition-all shadow-md"
          >
            <Phone className="w-4 h-4 text-gold-400 dark:text-gold-600 group-hover:text-dark-bg" />
            <span className="hidden xl:inline">{t.nav.callUs[lang]}</span>
          </a>

          {/* WhatsApp Button */}
          <a
            href="https://wa.me/995500880990"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold transition-all shadow-lg shadow-emerald-600/25"
          >
            <MessageSquare className="w-4 h-4" />
            <span className="hidden md:inline">WhatsApp</span>
          </a>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            onClick={toggleTheme}
            aria-label="Toggle Theme"
            className="p-2 rounded-full bg-gray-100 dark:bg-dark-surface text-gray-700 dark:text-gray-300 sm:hidden border border-gray-200 dark:border-white/10"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl bg-gray-100 dark:bg-dark-surface text-gray-900 dark:text-white border border-gray-200 dark:border-white/10"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[70px] bg-white dark:bg-dark-surface border-b border-gray-200 dark:border-white/10 shadow-2xl p-6 transition-all duration-300 animate-fadeIn">
          {/* Mobile Language Selector */}
          <div className="flex items-center justify-between pb-4 mb-4 border-b border-gray-200 dark:border-white/10">
            <span className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
              Language / ენა
            </span>
            <div className="flex gap-1 bg-gray-100 dark:bg-dark-bg p-1 rounded-full">
              {languages.map((item) => (
                <button
                  key={item.code}
                  onClick={() => {
                    setLang(item.code);
                  }}
                  className={`px-3 py-1 text-xs rounded-full font-bold transition-all ${
                    lang === item.code
                      ? 'bg-gold-500 text-dark-bg shadow-sm'
                      : 'text-gray-600 dark:text-gray-400'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <nav className="flex flex-col gap-4 mb-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-lg font-semibold text-gray-800 dark:text-gray-200 hover:text-gold-500 transition-colors py-1"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-col sm:hidden gap-3 pt-4 border-t border-gray-200 dark:border-white/10">
            <a
              href="tel:+995500880990"
              className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-gray-900 text-white dark:bg-white dark:text-dark-bg font-bold"
            >
              <Phone className="w-5 h-5 text-gold-500" />
              {t.nav.callUs[lang]} (+995 500 880 990)
            </a>
            <a
              href="https://wa.me/995500880990"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-emerald-600 text-white font-bold"
            >
              <MessageSquare className="w-5 h-5" />
              {t.nav.whatsapp[lang]}
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
