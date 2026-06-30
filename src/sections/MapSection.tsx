import React from 'react';
import { useLanguage } from '../i18n';
import { SectionHeading } from '../components/SectionHeading';
import { Navigation, MapPin, ExternalLink } from 'lucide-react';

export const MapSection: React.FC = () => {
  const { lang, t } = useLanguage();

  const openGoogleMaps = () => {
    window.open('https://maps.google.com/?q=41.7114,44.7590', '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SectionHeading
        badge={t.map.badge[lang]}
        title={t.map.title[lang]}
        align="center"
      />

      <div className="relative rounded-3xl overflow-hidden border border-gray-200 dark:border-white/10 shadow-2xl bg-gray-900 h-[450px] sm:h-[550px]">
        {/* Realistic Styled Google Map iframe or Interactive Visual Representation */}
        <iframe
          title="Velaris Estate Headquarters Location in Tbilisi Vake"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2978.36142718151!2d44.75681127602336!3d41.71271607126046!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40447333a46de5f9%3A0xc31c0ec99df1936!2sIlia%20Chavchavadze%20Avenue%2C%20Tbilisi!5e0!3m2!1sen!2sge!4v1719741234567!5m2!1sen!2sge"
          width="100%"
          height="100%"
          style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) contrast(90%)' }}
          allowFullScreen={false}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 w-full h-full opacity-80"
        />

        {/* Overlay Info Box */}
        <div className="absolute bottom-6 left-6 right-6 sm:right-auto sm:max-w-md p-6 rounded-3xl glass-panel-gold z-10">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <span className="text-xs font-black uppercase tracking-widest text-gold-600 dark:text-gold-400 block mb-1">
                Velaris Private Lounge
              </span>
              <h3 className="text-xl font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
                <MapPin className="w-5 h-5 text-gold-500 shrink-0" />
                <span>{t.contact.officeAddress[lang]}</span>
              </h3>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 font-light mb-6">
            {lang === 'ka'
              ? 'კერძო პარკინგი კლიენტებისთვის. გთხოვთ წინასწარ შეგვითანხმოთ ვიზიტის დრო.'
              : lang === 'ru'
              ? 'Приватная парковка для клиентов. Пожалуйста, согласуйте время визита заранее.'
              : 'Valet parking available for visiting clients. Please schedule your appointment in advance.'}
          </p>

          <button
            onClick={openGoogleMaps}
            className="w-full py-3.5 px-6 rounded-2xl bg-gray-900 text-white dark:bg-gold-500 dark:text-dark-bg font-extrabold flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform shadow-lg text-sm"
          >
            <Navigation className="w-4 h-4" />
            <span>{t.map.directionsBtn[lang]}</span>
            <ExternalLink className="w-4 h-4 opacity-70" />
          </button>
        </div>
      </div>
    </section>
  );
};
