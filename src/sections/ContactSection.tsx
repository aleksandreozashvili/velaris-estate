import React, { useState } from 'react';
import { useLanguage } from '../i18n';
import { SectionHeading } from '../components/SectionHeading';
import { generateWhatsAppUrl } from '../utils/whatsapp';
import { MessageSquare, Phone, MapPin, Clock, Send, CheckCircle } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const { lang, t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    message: '',
  });

  const serviceOptions = [
    { ka: 'უძრავი ქონების შეძენა (Buy Property)', en: 'Buy Luxury Property', ru: 'Покупка элитной недвижимости' },
    { ka: 'ქონების გაქირავება (Rent Property)', en: 'Rent Executive Apartment', ru: 'Аренда апартаментов' },
    { ka: 'ქონების მართვა (Property Management)', en: 'Turnkey Property Management', ru: 'Управление недвижимостью' },
    { ka: 'საინვესტიციო კონსულტაცია (Investment)', en: 'Investment & Tax Advisory', ru: 'Инвестиционный консалтинг' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      alert(lang === 'ka' ? 'გთხოვთ მიუთითოთ სახელი და ტელეფონი' : 'Please fill in Name and Phone Number');
      return;
    }

    const serviceText = formData.service || serviceOptions[0][lang];
    const finalUrl = generateWhatsAppUrl({ ...formData, service: serviceText }, lang);
    window.open(finalUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="contact" className="py-24 bg-gray-100/60 dark:bg-dark-surface/40 border-y border-gray-200/50 dark:border-white/5 transition-colors relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge={t.contact.badge[lang]}
          title={t.contact.title[lang]}
          subtitle={t.contact.subtitle[lang]}
          align="center"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Info Side Cards */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-8 rounded-3xl bg-white dark:bg-dark-card border border-gray-200 dark:border-white/10 shadow-xl flex items-start gap-5">
              <div className="w-14 h-14 rounded-2xl bg-gold-500/10 text-gold-600 dark:text-gold-400 flex items-center justify-center shrink-0">
                <MapPin className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-lg font-extrabold text-gray-900 dark:text-white mb-1">
                  {t.contact.officeLabel[lang]}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 font-light text-base leading-relaxed">
                  {t.contact.officeAddress[lang]}
                </p>
              </div>
            </div>

            <div className="p-8 rounded-3xl bg-white dark:bg-dark-card border border-gray-200 dark:border-white/10 shadow-xl flex items-start gap-5">
              <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                <Phone className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-lg font-extrabold text-gray-900 dark:text-white mb-1">
                  {t.contact.phoneTitle[lang]}
                </h3>
                <p className="text-xl font-black text-gray-900 dark:text-white font-display">
                  +995 500 880 990
                </p>
                <a
                  href="https://wa.me/995500880990"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline mt-2"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>WhatsApp Live Concierge</span>
                </a>
              </div>
            </div>

            <div className="p-8 rounded-3xl bg-white dark:bg-dark-card border border-gray-200 dark:border-white/10 shadow-xl flex items-start gap-5">
              <div className="w-14 h-14 rounded-2xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
                <Clock className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-lg font-extrabold text-gray-900 dark:text-white mb-1">
                  {t.contact.hoursTitle[lang]}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 font-medium text-base">
                  {t.contact.hoursValue[lang]}
                </p>
              </div>
            </div>
          </div>

          {/* Interactive Form Side */}
          <div className="lg:col-span-7 p-8 sm:p-12 rounded-3xl bg-white dark:bg-dark-card border border-gray-200 dark:border-white/10 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-gold-gradient opacity-5 rounded-full blur-3xl pointer-events-none" />

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 dark:text-gray-300 mb-2">
                    {t.contact.nameLabel[lang]} *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder={t.contact.namePlaceholder[lang]}
                    className="w-full h-14 px-4 rounded-2xl bg-gray-50 dark:bg-dark-surface border border-gray-200 dark:border-white/10 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:border-gold-500 transition-colors text-sm font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 dark:text-gray-300 mb-2">
                    {t.contact.phoneLabel[lang]} *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder={t.contact.phonePlaceholder[lang]}
                    className="w-full h-14 px-4 rounded-2xl bg-gray-50 dark:bg-dark-surface border border-gray-200 dark:border-white/10 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:border-gold-500 transition-colors text-sm font-medium"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 dark:text-gray-300 mb-2">
                    {t.contact.emailLabel[lang]}
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder={t.contact.emailPlaceholder[lang]}
                    className="w-full h-14 px-4 rounded-2xl bg-gray-50 dark:bg-dark-surface border border-gray-200 dark:border-white/10 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:border-gold-500 transition-colors text-sm font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 dark:text-gray-300 mb-2">
                    {t.contact.serviceLabel[lang]}
                  </label>
                  <select
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full h-14 px-4 rounded-2xl bg-gray-50 dark:bg-dark-surface border border-gray-200 dark:border-white/10 text-gray-900 dark:text-white focus:outline-none focus:border-gold-500 transition-colors text-sm font-medium"
                  >
                    {serviceOptions.map((opt, idx) => (
                      <option key={idx} value={opt[lang]}>
                        {opt[lang]}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 dark:text-gray-300 mb-2">
                  {t.contact.messageLabel[lang]}
                </label>
                <textarea
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder={t.contact.messagePlaceholder[lang]}
                  className="w-full p-4 rounded-2xl bg-gray-50 dark:bg-dark-surface border border-gray-200 dark:border-white/10 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:border-gold-500 transition-colors text-sm font-medium resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-black flex items-center justify-center gap-3 shadow-xl shadow-emerald-600/30 hover:scale-[1.01] transition-all text-base sm:text-lg"
              >
                <MessageSquare className="w-6 h-6 fill-white" />
                <span>{t.contact.submitBtn[lang]}</span>
                <Send className="w-5 h-5" />
              </button>

              <div className="flex items-center justify-center gap-2 text-xs text-gray-500 dark:text-gray-400 pt-2">
                <CheckCircle className="w-4 h-4 text-gold-500" />
                <span>
                  {lang === 'ka' ? 'თქვენი მოთხოვნა ავტომატურად დაფორმირდება WhatsApp-ში' : lang === 'ru' ? 'Ваш запрос будет автоматически сформирован в WhatsApp' : 'Your inquiry will be automatically formatted into WhatsApp chat'}
                </span>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
