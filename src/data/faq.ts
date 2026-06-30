import type { FAQItem } from '../types';

export const faqData: FAQItem[] = [
  {
    id: 'foreign-ownership',
    question: {
      ka: 'შეუძლია თუ არა უცხო ქვეყნის მოქალაქეს უძრავი ქონების შეძენა საქართველოში?',
      en: 'Can foreign citizens buy and own real estate in Georgia with 100% freehold rights?',
      ru: 'Может ли иностранный гражданин купить недвижимость в Грузии с правом 100% собственности?'
    },
    answer: {
      ka: 'დიახ! საქართველოს კანონმდებლობით, უცხო ქვეყნის მოქალაქეებს აქვთ ზუსტად იგივე უფლებები უძრავ ქონებაზე, რაც საქართველოს მოქალაქეებს (სასოფლო-სამეურნეო მიწის გარდა). რეგისტრაცია ხდება 1 დღეში იუსტიციის სახლში.',
      en: 'Yes, absolutely. Foreigners enjoy identical 100% freehold ownership rights as Georgian citizens for residential and commercial real estate (excluding non-agricultural land restrictions). Title registration takes just 1 to 4 business days.',
      ru: 'Да, абсолютно. Иностранцы пользуются точно такими же правами 100% собственности на жилую и коммерческую недвижимость, как и граждане Грузии. Регистрация в Юстиции занимает от 1 до 4 дней.'
    },
    category: { ka: 'იურიდიული', en: 'Legal & Ownership', ru: 'Юридические вопросы' }
  },
  {
    id: 'residency-threshold',
    question: {
      ka: 'რა ღირებულების ქონებაა საჭირო საქართველოს ბინადრობის უფლების (ВНЖ) მისაღებად?',
      en: 'What is the minimum investment required to obtain a Georgian Residence Permit?',
      ru: 'Какова минимальная сумма инвестиций для получения ВНЖ Грузии?'
    },
    answer: {
      ka: 'მოკლევადიანი ბინადრობის უფლების მისაღებად საკმარისია შეიძინოთ $100,000 აშშ დოლარის ეკვივალენტის ღირებულების უძრავი ქონება. ჩვენი იურისტები უზრუნველყოფენ შეფასებისა და საბუთების სრულ მართვას.',
      en: 'A qualifying investment of $100,000 USD equivalent in real estate entitles the investor, their spouse, and children to apply for a Georgian Short-Term Residence Permit. Velaris Estate manages the entire legal application.',
      ru: 'Инвестиции в недвижимость рыночной стоимостью от $100,000 USD дают право вам и членам вашей семьи претендовать на краткосрочный ВНЖ Грузии. Юристы Velaris Estate полностью сопровождают процесс.'
    },
    category: { ka: 'ბინადრობა & ვიზა', en: 'Residency & Visa', ru: 'ВНЖ и Визы' }
  },
  {
    id: 'rental-management-process',
    question: {
      ka: 'როგორ მართავს Velaris Estate ჩემს გაქირავებულ ქონებას თუ საზღვარგარეთ ვიმყოფები?',
      en: 'How does remote turnkey property management work if I live abroad?',
      ru: 'Как работает удаленное управление недвижимостью, если я нахожусь за границей?'
    },
    answer: {
      ka: 'ჩვენ გთავაზობთ სრულ 360-გრადუსიან სერვისს: მოქირავის შემოწმება, იურიდიული კონტრაქტი, დეპოზიტის მართვა, კომუნალურები, დასუფთავება და ყოველთვიური ქირის გადარიცხვა თქვენს საერთაშორისო ანგარიშზე ზუსტი რეპორტით.',
      en: 'We handle everything: vetting premium executive/diplomatic tenants, executing binding leases, collecting deposits, ongoing maintenance, cleaning, and wiring monthly net rental yields directly to your bank account worldwide with monthly statements.',
      ru: 'Мы берем на себя все: проверку арендаторов, подписание договора, сбор депозита, оплату счетов, клининг и ежемесячный перевод арендной платы на ваш счет в любой стране мира с детальным отчетом.'
    },
    category: { ka: 'მართვა & შემოსავალი', en: 'Property Management', ru: 'Управление недвижимостью' }
  },
  {
    id: 'closing-costs',
    question: {
      ka: 'რა დამატებითი გადასახადები ან ხარჯები ახლავს უძრავი ქონების შეძენას?',
      en: 'What are the closing costs and transaction taxes when purchasing real estate?',
      ru: 'Какие дополнительные расходы и налоги возникают при оформлении сделки?'
    },
    answer: {
      ka: 'საქართველოში ქონების შეძენაზე Stamp Duty ან ტრანზაქციის გადასახადი არ არსებობს! ერთადერთი ხარჯია საჯარო რეესტრის სარეგისტრაციო მოსაკრებელი (დაახლოებით 50-200 ლარი, ვადების მიხედვით) და ნოტარიუსი საჭიროებისას.',
      en: 'Georgia has zero stamp duty and zero purchase tax! Your only closing costs are minor administrative registration fees at the Public Service Hall (approx. $20 - $80 USD depending on same-day or standard processing).',
      ru: 'В Грузии нет гербового сбора и налога на покупку! Единственные расходы — государственная пошлина Публичного реестра (около $20 - $80 в зависимости от скорости оформления).'
    },
    category: { ka: 'გადასახადები', en: 'Taxes & Fees', ru: 'Налоги и сборы' }
  },
  {
    id: 'payment-methods',
    question: {
      ka: 'შესაძლებელია თუ არა დისტანციურად ყიდვა ან კრიპტოვალუტით გადახდა?',
      en: 'Can I complete an acquisition remotely via Power of Attorney or alternative currencies?',
      ru: 'Можно ли оформить покупку дистанционно по доверенности или оплатить криптовалютой?'
    },
    answer: {
      ka: 'დიახ, გარიგების 100% შეიძლება შესრულდეს დისტანციურად ნოტარიული მინდობილობით (POA). ასევე, მრავალი დეველოპერი და კერძო მესაკუთრე იღებს საერთაშორისო საბანკო გადარიცხვებსა და ალტერნატიულ გადახდის მეთოდებს.',
      en: 'Yes! Over 30% of our international clients acquire property entirely remotely via an apostilled Power of Attorney (POA). Furthermore, secure banking channels and verified developer multi-currency settlements are fully supported.',
      ru: 'Да! Более 30% наших иностранных клиентов совершают покупку полностью удаленно по апостилированной доверенности (POA). Также поддерживаются международные банковские переводы и альтернативные способы расчетов.'
    },
    category: { ka: 'გადახდა & დისტანციური ყიდვა', en: 'Payments & Remote Buy', ru: 'Оплата и удаленная покупка' }
  }
];
