import type { BenefitItem } from '../types';

export const benefits: BenefitItem[] = [
  {
    id: 'high-roi',
    iconName: 'Percent',
    title: { ka: 'მაღალი საიჯარო ამონაგები (12-15%)', en: 'High Rental Yields (12-15%)', ru: 'Высокая доходность от аренды (12-15%)' },
    stat: '12-15% ROI',
    description: {
      ka: 'თბილისი გამოირჩევა ევროპაში ერთ-ერთი ყველაზე მაღალი საიჯარო ამონაგებით მზარდი ტуризმისა და ექსპატების ნაკადის გამო.',
      en: 'Tbilisi delivers consistent double-digit gross rental yields driven by robust tourism, digital nomads, and corporate relocation.',
      ru: 'Тбилиси предлагает одну из самых высоких доходностей в Европе благодаря растущему потоку туристов и экспатов.'
    }
  },
  {
    id: 'zero-tax',
    iconName: 'ShieldAlert',
    title: { ka: 'მინიმალური საგადასახადო ტვირთი', en: 'Zero Holding Property Tax', ru: 'Минимальные налоги на недвижимость' },
    stat: '0% Tax',
    description: {
      ka: 'ფიზიკური პირებისთვის ქონების ფლობაზე გადასახადი მინიმალურია ან საერთოდ არ არსებობს, რაც ზრდის წმინდა მოგებას.',
      en: 'Georgia imposes 0% property ownership tax on foreign individuals below income thresholds, maximizing your net capital retention.',
      ru: 'Для физических лиц налог на владение имуществом минимален или равен нулю, что максимизирует чистую прибыль.'
    }
  },
  {
    id: 'residence-permit',
    iconName: 'Award',
    title: { ka: 'საქართველოს ბინადრობის უფლება', en: 'Georgian Residence Permit', ru: 'Вид на жительство Грузии (ВНЖ)' },
    stat: '100k+ USD',
    description: {
      ka: '$100,000-ის ღირებულების უძრავი ქონების შეძენისას თქვენ და თქვენი ოჯახი იღებთ საქართველოს ოფიციალურ ბინადრობის უფლებას.',
      en: 'Acquiring property valued over $100,000 grants official residency rights for you and your direct family members within weeks.',
      ru: 'При покупке недвижимости от $100,000 вы и ваша семья получаете официальный ВНЖ Грузии в кратчайшие сроки.'
    }
  },
  {
    id: 'fast-registry',
    iconName: 'Zap',
    title: { ka: 'რეგისტრაცია 1 დღეში', en: '1-Day Ownership Registration', ru: 'Регистрация права за 1 день' },
    stat: '24 Hours',
    description: {
      ka: 'საქართველო მე-3 ადგილზეა მსოფლიოში საკუთრების უფლების რეგისტრაციის სიმარტივით. გარიგება სრულდება ბლოკჩეინით.',
      en: 'World Bank ranks Georgia #3 globally for ease of registering property. Absolute clarity with blockchain-backed land registry.',
      ru: 'Грузия занимает 3-е место в мире по простоте регистрации собственности. Прозрачные сделки в Публичном реестре.'
    }
  }
];
