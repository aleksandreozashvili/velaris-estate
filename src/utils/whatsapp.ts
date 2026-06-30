import type { Language } from '../types';

export interface WhatsAppInquiry {
  name: string;
  phone: string;
  email?: string;
  service: string;
  message?: string;
  propertyId?: string;
  propertyTitle?: string;
}

const WHATSAPP_PHONE = '995500880990';

export const generateWhatsAppUrl = (data: WhatsAppInquiry, lang: Language): string => {
  let text = '';

  if (lang === 'ka') {
    text = `გამარჯობა, მსურს კონსულტაცია Velaris Estate-თან.\n\n` +
      `👤 სახელი: ${data.name}\n` +
      `📞 ტელეფონი: ${data.phone}\n` +
      (data.email ? `📧 ელ.ფოსტა: ${data.email}\n` : '') +
      `📌 სერვისი / ინტერესი: ${data.service}\n` +
      (data.propertyTitle ? `🏠 ქონება: ${data.propertyTitle} (ID: ${data.propertyId})\n` : '') +
      (data.message ? `💬 შეტყობინება: ${data.message}\n\n` : '\n') +
      `👉 დააჭირეთ გაგზავნას (Press Send)`;
  } else if (lang === 'ru') {
    text = `Здравствуйте, меня интересует консультация в Velaris Estate.\n\n` +
      `👤 Имя: ${data.name}\n` +
      `📞 Телефон: ${data.phone}\n` +
      (data.email ? `📧 Email: ${data.email}\n` : '') +
      `📌 Услуга / Интерес: ${data.service}\n` +
      (data.propertyTitle ? `🏠 Объект: ${data.propertyTitle} (ID: ${data.propertyId})\n` : '') +
      (data.message ? `💬 Сообщение: ${data.message}\n\n` : '\n') +
      `👉 Нажмите Отправить (Press Send)`;
  } else {
    // English (default fallback)
    text = `Hello, I would like to inquire with Velaris Estate.\n\n` +
      `👤 Name: ${data.name}\n` +
      `📞 Phone: ${data.phone}\n` +
      (data.email ? `📧 Email: ${data.email}\n` : '') +
      `📌 Service / Interest: ${data.service}\n` +
      (data.propertyTitle ? `🏠 Property: ${data.propertyTitle} (ID: ${data.propertyId})\n` : '') +
      (data.message ? `💬 Message: ${data.message}\n\n` : '\n') +
      `👉 Press Send`;
  }

  const encodedText = encodeURIComponent(text);
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodedText}`;
};
