import React, { useState } from 'react';
import type { Property } from '../types';
import { useLanguage } from '../i18n';
import { X, MapPin, Bed, Bath, Maximize, Check, MessageSquare, Phone, ChevronLeft, ChevronRight, Calendar, Award } from 'lucide-react';

interface PropertyModalProps {
  property: Property | null;
  onClose: () => void;
}

export const PropertyModal: React.FC<PropertyModalProps> = ({ property, onClose }) => {
  const { lang } = useLanguage();
  const [activeImgIndex, setActiveImgIndex] = useState(0);

  if (!property) return null;

  const nextImage = () => {
    setActiveImgIndex((prev) => (prev + 1) % property.images.length);
  };

  const prevImage = () => {
    setActiveImgIndex((prev) => (prev - 1 + property.images.length) % property.images.length);
  };

  const generateWhatsAppInquiry = () => {
    const textKa = `გამარჯობა, დავინტერესდი ქონებით: "${property.title.ka}" (ID: ${property.id}). გთხოვთ მომაწოდოთ დეტალური ინფორმაცია.\n\n👉 დააჭირეთ გაგზავნას (Press Send)`;
    const textEn = `Hello, I am interested in the property: "${property.title.en}" (ID: ${property.id}). Please send me full details.\n\n👉 Press Send`;
    const textRu = `Здравствуйте, меня интересует объект: "${property.title.ru}" (ID: ${property.id}). Пожалуйста, пришлите подробную информацию.\n\n👉 Нажмите Отправить`;

    let encoded = encodeURIComponent(textKa);
    if (lang === 'en') encoded = encodeURIComponent(textEn);
    if (lang === 'ru') encoded = encodeURIComponent(textRu);

    return `https://wa.me/995500880990?text=${encoded}`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md overflow-y-auto animate-fadeIn">
      <div className="relative w-full max-w-4xl bg-white dark:bg-dark-surface rounded-3xl overflow-hidden shadow-2xl border border-white/20 my-8">
        {/* Close button */}
        <button
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-black/50 hover:bg-black/80 text-white transition-all shadow-md"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Image Gallery */}
        <div className="relative h-64 sm:h-96 w-full bg-gray-900 overflow-hidden">
          <img
            src={property.images[activeImgIndex]}
            alt={property.title[lang]}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />

          {/* Badge */}
          {property.isExclusive && (
            <div className="absolute top-4 left-4 z-10 px-3.5 py-1.5 rounded-full bg-gold-500 text-dark-bg text-xs font-black uppercase tracking-wider flex items-center gap-1.5 shadow-lg">
              <Award className="w-3.5 h-3.5" />
              EXCLUSIVE
            </div>
          )}

          {/* Navigation Arrows */}
          {property.images.length > 1 && (
            <>
              <button
                onClick={prevImage}
                aria-label="Previous photo"
                className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/20 hover:bg-white/40 text-white backdrop-blur-sm transition-all"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={nextImage}
                aria-label="Next photo"
                className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/20 hover:bg-white/40 text-white backdrop-blur-sm transition-all"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}

          {/* Image Dots */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {property.images.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImgIndex(idx)}
                aria-label={`Show image ${idx + 1}`}
                className={`h-2 rounded-full transition-all ${
                  idx === activeImgIndex ? 'w-8 bg-gold-500' : 'w-2 bg-white/50'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Content Section */}
        <div className="p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-6 border-b border-gray-200 dark:border-white/10">
            <div>
              <div className="flex items-center gap-2 text-gold-600 dark:text-gold-400 font-semibold text-sm mb-1">
                <MapPin className="w-4 h-4" />
                <span>{property.location[lang]}</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white">
                {property.title[lang]}
              </h3>
            </div>
            <div className="text-left sm:text-right">
              <span className="text-xs text-gray-500 dark:text-gray-400 block font-medium">
                {lang === 'ka' ? 'ფასი:' : lang === 'ru' ? 'Цена:' : 'Price:'}
              </span>
              <span className="text-3xl font-black text-gold-600 dark:text-gold-400">
                {property.currency === '$' ? `$${property.price.toLocaleString()}` : `${property.price.toLocaleString()} ${property.currency}`}
              </span>
            </div>
          </div>

          {/* Specs Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
            <div className="p-4 rounded-2xl bg-gray-50 dark:bg-dark-card border border-gray-200 dark:border-white/5 flex items-center gap-3">
              <Maximize className="w-6 h-6 text-gold-500 shrink-0" />
              <div>
                <span className="text-xs text-gray-500 dark:text-gray-400 block">{lang === 'ka' ? 'ფართობი' : lang === 'ru' ? 'Площадь' : 'Area'}</span>
                <span className="font-bold text-gray-900 dark:text-white">{property.area} მ²</span>
              </div>
            </div>
            <div className="p-4 rounded-2xl bg-gray-50 dark:bg-dark-card border border-gray-200 dark:border-white/5 flex items-center gap-3">
              <Bed className="w-6 h-6 text-gold-500 shrink-0" />
              <div>
                <span className="text-xs text-gray-500 dark:text-gray-400 block">{lang === 'ka' ? 'საძინებელი' : lang === 'ru' ? 'Спальни' : 'Bedrooms'}</span>
                <span className="font-bold text-gray-900 dark:text-white">{property.bedrooms}</span>
              </div>
            </div>
            <div className="p-4 rounded-2xl bg-gray-50 dark:bg-dark-card border border-gray-200 dark:border-white/5 flex items-center gap-3">
              <Bath className="w-6 h-6 text-gold-500 shrink-0" />
              <div>
                <span className="text-xs text-gray-500 dark:text-gray-400 block">{lang === 'ka' ? 'აბაზანა' : lang === 'ru' ? 'Ванные' : 'Bathrooms'}</span>
                <span className="font-bold text-gray-900 dark:text-white">{property.bathrooms}</span>
              </div>
            </div>
            <div className="p-4 rounded-2xl bg-gray-50 dark:bg-dark-card border border-gray-200 dark:border-white/5 flex items-center gap-3">
              <Calendar className="w-6 h-6 text-gold-500 shrink-0" />
              <div>
                <span className="text-xs text-gray-500 dark:text-gray-400 block">{lang === 'ka' ? 'წელი' : lang === 'ru' ? 'Год' : 'Year'}</span>
                <span className="font-bold text-gray-900 dark:text-white">{property.completionYear}</span>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="mb-8">
            <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-3">
              {lang === 'ka' ? 'აღწერა და დეტალები' : lang === 'ru' ? 'Описание и характеристики' : 'Description & Highlights'}
            </h4>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed font-light text-base">
              {property.description[lang]}
            </p>
          </div>

          {/* Features */}
          <div className="mb-8">
            <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
              {lang === 'ka' ? 'უპირატესობები და კომფორტი' : lang === 'ru' ? 'Удобства и преимущества' : 'Features & Amenities'}
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {property.features[lang].map((feature, idx) => (
                <div key={idx} className="flex items-center gap-2.5 text-sm text-gray-700 dark:text-gray-300">
                  <div className="w-5 h-5 rounded-full bg-gold-500/20 text-gold-600 dark:text-gold-400 flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-gray-200 dark:border-white/10">
            <a
              href={generateWhatsAppInquiry()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-center shadow-xl hover:scale-[1.02] transition-all"
            >
              <MessageSquare className="w-5 h-5" />
              {lang === 'ka' ? 'WhatsApp-ით დაჯავშნა / მოთხოვნა' : lang === 'ru' ? 'Запросить в WhatsApp' : 'Inquire via WhatsApp'}
            </a>
            <a
              href="tel:+995500880990"
              className="flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-gray-900 text-white dark:bg-gold-500 dark:text-dark-bg font-bold hover:scale-[1.02] transition-all"
            >
              <Phone className="w-5 h-5 text-gold-400 dark:text-dark-bg" />
              {lang === 'ka' ? 'პირდაპირი ზარი' : lang === 'ru' ? 'Позвонить агенту' : 'Call Broker'}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
