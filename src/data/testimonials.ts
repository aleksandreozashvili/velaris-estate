import type { Testimonial } from '../types';

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    name: 'Alexander Von Hoffmann',
    role: { ka: 'საერთაშორისო ინვესტორი', en: 'Private Equity Investor', ru: 'Частный инвестор' },
    location: { ka: 'მიუნხენი, გერმანია', en: 'Munich, Germany', ru: 'Мюнхен, Германия' },
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    quote: {
      ka: 'Velaris Estate-მა დამეხმარა 3 პრემიუმ აპარტამენტის შეძენაში ვაკესა და მთაწმინდაზე. მათი დისტანციური მართვის სერვისი უზადოა — ყოველთვიურად ვიღებ 13.5% საიჯარო ამონაგებს ყოველგვარი თავის ტკივილის გარეშე.',
      en: 'Velaris Estate orchestrated the portfolio acquisition of 3 prime residences in Vake. Their turnkey property management is truly world-class—I receive a consistent 13.5% net rental yield wired to Germany without ever having to manage a single maintenance request.',
      ru: 'Velaris Estate помогли мне приобрести 3 премиальные квартиры в Ваке. Их сервис удаленного управления безупречен — я получаю стабильные 13.5% годовых без лишних забот.'
    },
    rating: 5
  },
  {
    id: 't2',
    name: 'Елена Смирнова',
    role: { ka: 'IT კომპანიის დამფუძნებელი', en: 'Tech Entrepreneur & Founder', ru: 'Основатель IT-компании' },
    location: { ka: 'თბილისი / დუბაი', en: 'Tbilisi / Dubai', ru: 'Тбилиси / Дубай' },
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
    quote: {
      ka: 'როდესაც თბილისში გადმოვედი, ვეძებდი იზოლირებულ ვილას კრწანისში. Velaris-ს გუნდმა 48 საათში შემომთავაზა ოფ-მარკეტ ობიექტი, რომელიც ზუსტად აკმაყოფილებდა ჩემს მოთხოვნებს. უმაღლესი დონის კონსიერჟ-სერვისი!',
      en: 'Relocating my headquarters to Tbilisi required a highly secure executive villa in Krtsanisi. Velaris presented an unlisted off-market masterpiece within 48 hours and managed our entire residency application effortlessly.',
      ru: 'При релокации в Тбилиси я искала охраняемую виллу в Крцаниси. Команда Velaris за 48 часов предложила закрытый объект, идеально подошедший под мои требования. Высочайший уровень сервиса!'
    },
    rating: 5
  },
  {
    id: 't3',
    name: 'David & Nino Kavelashvili',
    role: { ka: 'დიპლომატიური კორპუსი', en: 'Diplomatic Mission Advisors', ru: 'Дипломатический корпус' },
    location: { ka: 'ჟენევა / თბილისი', en: 'Geneva / Tbilisi', ru: 'Женева / Тбилиси' },
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    quote: {
      ka: 'წლების განმავლობაში ვთანამშრომლობთ Velaris Estate-თან. მათი იურიდიული სიზუსტე, დიპლომატიური იჯარის სტანდარტები და კონფიდენციალურობა საქართველოში უნიკალურია.',
      en: 'We have entrusted Velaris Estate with our family property transactions in Old Tbilisi for over five years. Their strict legal compliance, discretion, and diplomatic tenancy agreements set the gold standard in Georgia.',
      ru: 'Много лет сотрудничаем с Velaris Estate. Их юридическая точность, стандарты дипломатической аренды и конфиденциальность не имеют аналогов в Грузии.'
    },
    rating: 5
  }
];
