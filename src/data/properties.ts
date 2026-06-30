import type { Property } from '../types';

export const properties: Property[] = [
  {
    id: 'prop-vake-sky-villa',
    title: {
      ka: 'ულტრა-თანამედროვე პენტჰაუსი ჭავჭავაძის გამზირზე, ვაკე',
      en: 'Ultra-Modern Sky Villa Penthouse on Chavchavadze Avenue, Vake',
      ru: 'Ультрасовременный пентхаус на проспекте Чавчавадзе, Ваке'
    },
    price: 850000,
    currency: '$',
    location: {
      ka: 'ვაკე, ჭავჭავაძის გამზირი',
      en: 'Vake, Chavchavadze Ave',
      ru: 'Ваке, проспект Чавчавадзе'
    },
    district: 'Vake',
    type: 'sale',
    category: 'penthouse',
    bedrooms: 4,
    bathrooms: 4,
    area: 320,
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80'
    ],
    description: {
      ka: 'პრემიუმ კლასის პენტჰაუსი 360-გრადუსიანი ხედით თბილისზე. იტალიური მარმარილო, ჭკვიანი სახლის სრული სისტემა, კერძო ტერასა და 2 მიწისქვეშა ავტოსადგომი.',
      en: 'Masterpiece residential penthouse boasting panoramic 360-degree views over Vake and Mtatsminda. Features custom Italian marble finishes, full KNX smart home automation, private jacuzzi rooftop terrace, and 2 VIP parking bays.',
      ru: 'Роскошный пентхаус с панорамным 360-градусным видом на Тбилиси. Отделка итальянским мрамором, полная система «умный дом», приватная терраса на крыше и 2 подземных парковочных места.'
    },
    features: {
      ka: ['კერძო ტერასა (80მ²)', '24/7 კონსიერჟი და დაცვა', 'იტალიური ავეჯი Poliform', 'Miele-ს ტექნიკა', '2 პარკინგის ადგილი', 'ჭკვიანი სახლის სისტემა'],
      en: ['Private Rooftop Terrace (80 sqm)', '24/7 Armed Security & Concierge', 'Poliform Italian Furnishings', 'Miele Kitchen Appliances', '2 Underground VIP Parking Bays', 'KNX Full Smart Automation'],
      ru: ['Приватная терраса (80 м²)', 'Круглосуточный консьерж и охрана', 'Итальянская мебель Poliform', 'Бытовая техника Miele', '2 парковочных места', 'Система «Умный дом»']
    },
    isExclusive: true,
    completionYear: 2024
  },
  {
    id: 'prop-krtsanisi-villa',
    title: {
      ka: 'ექსკლუზიური რეзиденცია კრწანისის სადილპომატო უბანში',
      en: 'Diplomatic Enclave Executive Mansion in Krtsanisi Resort',
      ru: 'Эксклюзивная резиденция в дипломатическом районе Крцаниси'
    },
    price: 1450000,
    currency: '$',
    location: {
      ka: 'კრწანისი, სამთავრობო რეзиденციების ზონა',
      en: 'Krtsanisi, Diplomatic Quarter',
      ru: 'Крцаниси, зона дипломатических резиденций'
    },
    district: 'Krtsanisi',
    type: 'sale',
    category: 'sales',
    bedrooms: 6,
    bathrooms: 7,
    area: 780,
    images: [
      'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80'
    ],
    description: {
      ka: 'იზოლირებული ვილა კრწანისის ეკოლოგიურად სუფთა ზონაში. კერძო გათбабиლი აუზი, ლანდშაფტური ბაღი 1200მ², საუნა, კინოთეატრი და დაცვის ცალკე შენობა.',
      en: 'Private gated residence situated in Tbilisi cleanest ecological zone next to diplomatic embassies. Offers a heated infinity swimming pool, 1,200 sqm manicured garden, Finnish sauna, private cinema, and dedicated staff quarters.',
      ru: 'Изолированная вилла в экологически чистой зоне Крцаниси рядом с посольствами. Подогреваемый бассейн, ландшафтный сад 1200 м², сауна, кинотеатр и помещение для охраны.'
    },
    features: {
      ka: ['გათბობადი აუზი 12x5მ', 'ლანდშაფტური ბაღი 1200მ²', 'კინოთეატრი და ღვინის მარანი', 'ავტონომიური გენერატორი', 'სპეციალური დაცვის სისტემა', 'სტუმრების ცალკე ფლიგელი'],
      en: ['Heated Infinity Pool 12x5m', '1,200 sqm Landscaped Garden', 'Home Cinema & Wine Cellar', 'Caterpillar Backup Generator', 'Perimeter AI Security System', 'Independent Guest Cottage'],
      ru: ['Подогреваемый бассейн 12x5м', 'Ландшафтный сад 1200 м²', 'Кинотеатр и винный погреб', 'Автономный генератор', 'Система безопасности периметра', 'Гостевой флигель']
    },
    isExclusive: true,
    completionYear: 2023
  },
  {
    id: 'prop-mtatsminda-view-apt',
    title: {
      ka: 'ისტორიული პრემიუმ აპარტამენტი მთაწმინდაზე პარლამენტის უკან',
      en: 'Restored Heritage Luxury Residence on Mtatsminda Hill',
      ru: 'Отреставрированные апартаменты премиум-класса на Мтацминде'
    },
    price: 3500,
    currency: '$',
    location: {
      ka: 'მთაწმინდა, ჭონქაძის ქუჩა',
      en: 'Mtatsminda, Chonkadze Street',
      ru: 'Мтацминда, улица Чонкадзе'
    },
    district: 'Mtatsminda',
    type: 'rental',
    category: 'rentals',
    bedrooms: 2,
    bathrooms: 2,
    area: 145,
    images: [
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80'
    ],
    description: {
      ka: 'ავთენტური თბილისური ხიბლი და თანამედროვე ფუფუნება. 4.5 მეტრიანი ჭერი, ბუხარი, აივანი ძველი თბილისის ხედით. იდეალურია დიპლომატებისთვის.',
      en: 'Seamless blend of authentic 19th-century architecture and uncompromising modern luxury. Features 4.5m ceilings, historic fireplace, original parquet floor, and balcony overlooking Old Tbilisi.',
      ru: 'Гармоничное сочетание аутентичного тбилисского шарма и современной роскоши. Потолки 4.5 метра, камин, балкон с видом на Старый Тбилиси. Идеально для дипломатов.'
    },
    features: {
      ka: ['ჭერის სიმაღლე 4.5 მეტრი', 'მოქმედი ისტორიული ბუხარი', 'ხედი მთელ თბილისზე', 'პრემიუმ კლასის რემონტი', 'უსაფრთხო სადარბაზო'],
      en: ['4.5m Grand Ceilings', 'Restored Working Fireplace', 'Panoramic Old Town Views', 'Architect-Designed Renovation', 'Secure Keycard Entrance'],
      ru: ['Высота потолков 4.5 метра', 'Действующий камин', 'Панорамный вид на город', 'Авторский ремонт премиум-класса', 'Безопасный подъезд']
    },
    isExclusive: false,
    completionYear: 2024
  },
  {
    id: 'prop-saburtalo-king-david',
    title: {
      ka: 'აპარტამენტი King David Residences-ის ცათამბჯენში',
      en: 'Skyscraper Executive Suite in King David Residences',
      ru: 'Апартаменты в небоскребе King David Residences'
    },
    price: 420000,
    currency: '$',
    location: {
      ka: 'საბურთალო / თამარ მეფის ხიდი',
      en: 'Central Tbilisi / King David Tower',
      ru: 'Центр Тбилиси / Башня King David'
    },
    district: 'Saburtalo',
    type: 'sale',
    category: 'sales',
    bedrooms: 2,
    bathrooms: 2,
    area: 110,
    images: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=1200&q=80'
    ],
    description: {
      ka: '5-ვარსკვლავიანი სასტუმროს სერვისები: ფიტნეს ცენტრი, სპა, აუზი, ლობი ბარი და რესტორანი. იდეალური საინვესტიციო აქტივი 11%+ ამონაგებით.',
      en: 'Five-star hotel lifestyle privileges including wellness spa, heated indoor pool, gym, 24/7 room service, and rooftop dining. High-performing investment with proven rental track record.',
      ru: 'Инфраструктура 5-звездочного отеля: фитнес, спа, бассейн, лобби-бар и ресторан. Отличный инвестиционный актив с доходностью более 11%.'
    },
    features: {
      ka: ['სპა, აუზი და ფიტნეს ცენტრი', '24/7 ლობი და კონსიერჟი', 'პანორამული ვიტრაჟები', 'მაღალი საიჯარო მოთხოვნა', 'რესტორანი შენობაში'],
      en: ['Wellness Spa, Pool & Gym access', '24/7 VIP Lobby & Concierge', 'Floor-to-Ceiling Glass Walls', 'High Corporate Tenant Demand', 'On-site Fine Dining'],
      ru: ['Доступ в спа, бассейн и фитнес', 'Круглосуточный консьерж в лобби', 'Панорамное остекление', 'Высокий арендный спрос', 'Ресторан в комплексе']
    },
    isExclusive: false,
    completionYear: 2022
  },
  {
    id: 'prop-vera-loft-rental',
    title: {
      ka: 'დიзайნერული ლოფტი ვერის გულში ფილარმონიასთან',
      en: 'Architect-Designed Loft Apartment in Heart of Vera',
      ru: 'Дизайнерский лофт в самом центре Вера у Филармонии'
    },
    price: 2400,
    currency: '$',
    location: {
      ka: 'ვერა, კოსტავას ქუჩა',
      en: 'Vera, Kostava Street',
      ru: 'Вера, улица Костава'
    },
    district: 'Vera',
    type: 'rental',
    category: 'rentals',
    bedrooms: 1,
    bathrooms: 1.5,
    area: 95,
    images: [
      'https://images.unsplash.com/photo-1502005229762-bdd1b13e2467?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80'
    ],
    description: {
      ka: 'თანამედროვე ინდუსტრიული ლოფტი პრემიუმ აუდიო სისტემით, Bang & Olufsen-ის ტექნიკით და იზოლირებული სამუშაო სივრცით.',
      en: 'Ultra-stylish industrial loft equipped with Bang & Olufsen acoustic sound system, custom open kitchen, and dedicated executive home office setup.',
      ru: 'Стильный индустриальный лофт с акустикой Bang & Olufsen, премиальной техникой и выделенным рабочим кабинетом.'
    },
    features: {
      ka: ['Bang & Olufsen აუდიო', 'სამუშაო კაბინეტი', 'მაღალი ხარისხის იზოლაცია', 'კერძო პარკინგი ეზოში'],
      en: ['Bang & Olufsen Acoustic Sound', 'Executive Home Office Space', 'Triple-Glazed Acoustic Windows', 'Secured Courtyard Parking'],
      ru: ['Акустика Bang & Olufsen', 'Рабочий кабинет', 'Тройная шумоизоляция', 'Парковка во дворе']
    },
    isExclusive: false,
    completionYear: 2023
  },
  {
    id: 'prop-vake-commercial-space',
    title: {
      ka: 'A-კლასის კომერციული ფართი ვაკის ბიზნეს ცენტრში',
      en: 'Grade-A Flagship Commercial Retail & Office Suite in Vake',
      ru: 'Коммерческое помещение класса А в бизнес-центре Ваке'
    },
    price: 1100000,
    currency: '$',
    location: {
      ka: 'ვაკე, აბاشیძის ქუჩა',
      en: 'Vake, Abashidze Street',
      ru: 'Ваке, улица Абашидзе'
    },
    district: 'Vake',
    type: 'sale',
    category: 'commercial',
    bedrooms: 0,
    bathrooms: 3,
    area: 410,
    images: [
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=80'
    ],
    description: {
      ka: 'იდეალურია ბანკის ფილიალისთვის, შოურუმისთვის ან საერთაშორისო კომპანიის სათაო ოფისისთვის. ვიტრაჟული ფასადი 25 მეტრი ქუჩის მხარეს.',
      en: 'Prime street-front flagship retail/office space featuring 25-meter high-visibility glass facade along Vake most prestigious street. Ready for international brand flagship or private bank.',
      ru: 'Идеально под отделение банка, шоурум или штаб-квартиру международной компании. Витражный фасад 25 метров вдоль главной улицы.'
    },
    features: {
      ka: ['25-მეტრიანი ვიტრაჟი', '4 მიწისქვეშა პარკინგი', 'ავტონომიური ვენტილაცია', 'A-კლასის ბიზნეს ცენტრი'],
      en: ['25-meter Street Glass Facade', '4 Underground Staff Parking Slots', 'VRV HVAC Dedicated System', 'Grade-A Building Standards'],
      ru: ['Витражный фасад 25 м', '4 парковочных места', 'Автономная вентиляция VRV', 'Стандарты класса А']
    },
    isExclusive: true,
    completionYear: 2023
  }
];
