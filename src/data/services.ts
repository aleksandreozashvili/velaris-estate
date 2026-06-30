import type { ServiceItem } from '../types';

export const services: ServiceItem[] = [
  {
    id: 'residential-sales',
    iconName: 'Building2',
    title: { ka: 'ელიტური უძრავი ქონების ყიდვა-გაყიდვა', en: 'Luxury Residential Acquisition & Sales', ru: 'Покупка и продажа элитной недвижимости' },
    subtitle: { ka: 'Private Brokerage', en: 'Private Brokerage', ru: 'Частный брокеридж' },
    description: {
      ka: 'ჩვენი პორტფოლიო მოიცავს თბილისის ყველაზე პრესტიჟულ პენტჰაუსებს, ისტორიულ ვილებსა და დახურულ რეზიდენციებს, რომელთა უმეტესობა არ ქვეყნდება ღია სივრცეში.',
      en: 'Access Tbilisi most coveted residential assets, including off-market sky villas, historic Mtatsminda mansions, and Krtsanisi private estates available exclusively through confidential advisory.',
      ru: 'Доступ к самым желанным объектам Тбилиси: закрытые пентхаусы, исторические особняки Мтацминды и частные виллы в Крцаниси.'
    },
    bullets: {
      ka: ['ოფ-მარკეტ (Off-market) ექსკლუზიური ბაზА', 'სრული იურიდიული და საგადასახადო აუდიტი', 'მოლაპარაკების პროფესიონალური წარმართვა'],
      en: ['Confidential Off-Market Property Registry', 'Comprehensive Technical & Title Due Diligence', 'Expert Valuation & Deal Negotiation'],
      ru: ['Закрытая база офф-маркет объектов', 'Полный юридический и налоговый аудит', 'Профессиональные переговоры и торг']
    }
  },
  {
    id: 'executive-rentals',
    iconName: 'Key',
    title: { ka: 'პრემიუმ გაქირავება და დიპლომატიური იჯარა', en: 'Executive Rentals & Diplomatic Leasing', ru: 'Премиум-аренда и дипломатический лизинг' },
    subtitle: { ka: 'Corporate & Embassy Relocation', en: 'Corporate & Embassy Relocation', ru: 'Релокация дипломатов и топ-менеджеров' },
    description: {
      ka: 'ვთანამშრომლობთ საქართველოში აკრედიტებულ საელჩოებთან და საერთაშორისო კორპორაციებთან, ვუზრუნველყოფთ დიპლომატებისა და ტოპ-მენეჯერების კომფორტულ განთავსებას.',
      en: 'Trusted relocation partner for embassies, UN agencies, and Fortune 500 executives. We facilitate high-yield secure tenancy agreements with guaranteed corporate covenants.',
      ru: 'Официальный партнер посольств, международных миссий и крупных корпораций. Обеспечиваем надежное размещение дипломатов и руководителей.'
    },
    bullets: {
      ka: ['გადამოწმებული კორპორატიული მოქირავეები', 'ორენოვანი საერთაშორისო იჯარის ხელშეკრულება', 'დეპოზიტისა და ინვენტარის სრული დაზღვევა'],
      en: ['Vetted Embassy & Corporate Tenants Only', 'International Standard Bilingual Lease Agreements', 'Security Deposit & Inventory Asset Protection'],
      ru: ['Проверенные корпоративные арендаторы', 'Двуязычные международные договоры', 'Страхование депозита и имущества']
    }
  },
  {
    id: 'property-management',
    iconName: 'ShieldCheck',
    title: { ka: 'ქონების 360° დისტანციური მართვა', en: 'Turnkey Asset & Property Management', ru: 'Дистанционное управление 360°' },
    subtitle: { ka: 'Hands-Free Passive Income', en: 'Hands-Free Passive Income', ru: 'Пассивный доход без хлопот' },
    description: {
      ka: 'მიიღეთ გარანტირებული საიჯარო შემოსავალი მსოფლიოს ნებისმიერი წერტილიდან. ჩვენ ვიღებთ სრულ პასუხისმგებლობას მოვლა-პატრონობაზე, კომუნალურებსა და მოქირავესთან კომუნიკაციაზე.',
      en: 'Enjoy truly passive income from abroad. Our asset management team handles routine maintenance, utility auditing, emergency repairs, cleaning, and monthly international dividend payouts.',
      ru: 'Получайте стабильный доход из любой точки мира. Мы берем на себя обслуживание, оплату счетов, клининг и коммуникацию с арендаторами.'
    },
    bullets: {
      ka: ['ყოველთვიური ფინანსური რეპორტი და გადარიცხვა', '24/7 ტექნიკური მომსახურება და დასუფთავება', 'უწყვეტი საიჯარო დატვირთვის გარანტია'],
      en: ['Monthly Transparent Financial Statements & Wire', '24/7 Concierge Maintenance & Emergency Response', 'Zero-Vacancy Optimization Protocol'],
      ru: ['Ежемесячные финансовые отчеты и переводы', 'Круглосуточный технический сервис и клининг', 'Минимизация простоя апартаментов']
    }
  },
  {
    id: 'investment-advisory',
    title: { ka: 'საინვესტიციო კონსულტაცია და ბინადრობა', en: 'Investment Structuring & Residency Advisory', ru: 'Инвестиционный консалтинг и ВНЖ' },
    subtitle: { ka: 'Wealth Preservation & Golden Visa', en: 'Wealth Preservation & Golden Visa', ru: 'Сохранение капитала и ВНЖ Грузии' },
    iconName: 'TrendingUp',
    description: {
      ka: 'საქართველო გთავაზობთ 0%-იან ქონების გადასახადს და ბინადრობის უფლებას $100,000+ ინვესტიციაზე. ჩვენი ფინანსისტები დაგეხმარებიან მაქსიმალურად მომგებიანი პორტფელის შექმნაში.',
      en: 'Optimize your wealth with Georgia liberal tax regime (0% property tax). We structure high-ROI acquisition packages that qualify for official Georgian Residence Permits within 30 days.',
      ru: 'Используйте преимущества налогового законодательства Грузии. Мы формируем инвестиционные портфели с доходностью от 12% и правом на ВНЖ.'
    },
    bullets: {
      ka: ['ბინადრობის უფლების (ВНЖ) სრული იურიდიული მხარდაჭერა', 'ROI აუდიტი და კაპიტალიზაციის პროგნოზი', 'დისტანციური შეძენა მინდობილობით (POA)'],
      en: ['Complete Legal Support for Georgian Residency (VNJ)', 'Custom ROI & Capital Appreciation Forecasting', 'Remote Acquisition via Power of Attorney (POA)'],
      ru: ['Полное юридическое сопровождение получения ВНЖ', 'Расчет ROI и прогноз капитализации', 'Удаленное оформление сделок по доверенности']
    }
  }
];
