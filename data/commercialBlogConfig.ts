import "server-only";

import type {
  BlogLocale,
  BlogPostId,
  CommercialBlogPostId,
} from "@/data/blog";

import {
  commercialBlogVilla,
  type VillaBlogContent,
  type CommercialBlogInline,
} from "@/data/commercialBlogVilla";

import { commercialBlogRental } from "@/data/commercialBlogRental";
import { commercialYearRoundVillaRental } from "@/data/commercialYearRoundVillaRental";
import { commercialVillaCapacity } from "@/data/commercialVillaCapacity";
import { commercialHeatedPoolVilla } from "@/data/commercialHeatedPoolVilla";
import { commercialModernCountrysideVilla } from "@/data/commercialModernCountrysideVilla";
import { commercialPoolVilla } from "@/data/commercialPoolVilla";
import { commercialLuxuryVilla } from "@/data/commercialLuxuryVilla";
import { commercialBookingPlatforms } from "@/data/commercialBookingPlatforms";
import { commercialSeasonalVilla } from "@/data/commercialSeasonalVilla";
import { commercialPrivateVilla } from "@/data/commercialPrivateVilla";
import { commercialVillaRentalPrices } from "@/data/commercialVillaRentalPrices";

import { commercialBlogTracking } from "@/data/commercialBlogTracking";
import { commercialHolidayVilla } from "@/data/commercialHolidayVilla";
import { commercialDirectVillaRental } from "@/data/commercialDirectVillaRental";
import { commercialGardenTerraceVilla } from "@/data/commercialGardenTerraceVilla";
import { commercialWeeklyVillaRental } from "@/data/commercialWeeklyVillaRental";
import { commercialMonthlyVillaRental } from "@/data/commercialMonthlyVillaRental";
import { commercialEntireVillaRental } from "@/data/commercialEntireVillaRental";
import { commercialFifteenDayVillaRental } from "@/data/commercialFifteenDayVillaRental";
import { commercialShortStayVillaRental } from "@/data/commercialShortStayVillaRental";
import { commercialSummerVillaRental } from "@/data/commercialSummerVillaRental";
import { commercialAffordableVillaRental } from "@/data/commercialAffordableVillaRental";
import { commercialHoneymoonVilla } from "@/data/commercialHoneymoonVilla";
import { commercialVillaReviewsComparison } from "@/data/commercialVillaReviewsComparison";
import { commercialVillaComplexRental } from "@/data/commercialVillaComplexRental";
import { commercialFurnishedVillaRental } from "@/data/commercialFurnishedVillaRental";

/* --------------------------------------------------
   Shared content types
-------------------------------------------------- */

export type CommercialArticleContent = VillaBlogContent & {
  introSegments?: readonly CommercialBlogInline[];
};

/* --------------------------------------------------
   Optional article widgets
-------------------------------------------------- */
export type CommercialBlogWidget =
  | "summerVillaEnquiryBuilder"
  | "seasonalStayCalculator"
  | "privateVillaAreaSelector"
  | "villaBudgetCalculator"
  | "holidayPlanner"
  | "villaEnquiryBuilder"
  | "outdoorEnquiryBuilder"
  | "weeklyVillaEnquiryBuilder"
  | "monthlyVillaEnquiryBuilder"
  | "villaScopeSelector"
  | "fifteenDayVillaEnquiryBuilder"
  | "shortStayVillaEnquiryBuilder"
  | "affordableVillaBudgetCalculator"
  | "honeymoonPlanner"
  | "villaReviewComparisonCalculator"
  | "villaComplexEnquiryBuilder"
  | "furnishedVillaEnquiryBuilder";

/* --------------------------------------------------
   Custom section anchors
-------------------------------------------------- */

export type CommercialSectionAnchors =
  | {
      first: readonly string[];
      last?: string;
    }
  | {
      byLocale: Record<
        BlogLocale,
        Readonly<Record<string, string>>
      >;
    };

/* --------------------------------------------------
   Commercial blog configuration
-------------------------------------------------- */

export type CommercialBlogConfig = {
  content: Record<BlogLocale, CommercialArticleContent>;

  faqId: string;

  useContact: boolean;

  contactAction?: "primary" | "closing";

  useIntroSegments?: boolean;

  widgetsAfterFirstTable?: readonly CommercialBlogWidget[];

  widgetsAfterSection?: Readonly<
    Partial<Record<string, readonly CommercialBlogWidget[]>>
  >;

  sectionAnchors?: CommercialSectionAnchors;

  useClosingFallback?: boolean;

  showInVillaGuides?: boolean;
};
/* --------------------------------------------------
   Commercial blog registry
-------------------------------------------------- */

export const commercialBlogConfig: Record<
  CommercialBlogPostId,
  CommercialBlogConfig
> = {

  // [21] Furnished Villa Rental
furnishedVillaRental: {
  content: commercialFurnishedVillaRental,
  faqId: "faq",
  useContact: true,
  useClosingFallback: false,

  widgetsAfterSection: {
    packing: ["furnishedVillaEnquiryBuilder"],
  },

  sectionAnchors: {
    byLocale: {
      tr: {
        furnished: "Kemer’de tam eşyalı bir villada neler bulunur?",
        kitchen: "Donanımlı mutfakta hangi yemekleri hazırlayabilirsiniz?",
        "self-catering": "Mutfaklı eşyalı villada bir haftanın öğünlerini planlamak",
        dishwasher: "Bulaşık makineli bir villa kalabalık sofrada neyi değiştirir?",
        laundry: "Kemer’de çamaşır makineli kiralık villa için valiz hazırlığı",
        bedrooms: "Mobilyalı villada üç yatak odası ve salon nasıl kullanılır?",
        packing: "Eşyalı villa tatiline giderken yanınıza ne almalısınız?",
        seasons: "Villanın içinde ve bahçede mevsime göre neler değişir?",
        categories: "Köşe, Standart ve Promo villalarda eşyalar değişiyor mu?",
        rent: "Antalya Kemer’de eşyalı kiralık villa için nasıl fiyat alabilirim?",
      },

      en: {
        furnished: "What comes with your furnished villa at Minta Hills?",
        kitchen: "A villa with a fully equipped kitchen in Kemer",
        "self-catering": "How to plan a self-catering villa holiday in Kemer",
        dishwasher: "What a dishwasher changes when six people share a kitchen",
        laundry: "Packing light for a villa with a washing machine in Kemer",
        bedrooms: "Will the furnished bedrooms suit your family?",
        packing: "What should you pack for a furnished villa in Kemer?",
        seasons: "Which areas do you share with other guests?",
        categories: "Which furnished villa should you choose at Minta Hills?",
        rent: "How to arrange a fully furnished villa rental in Kemer",
      },

      de: {
        furnished: "Wie ist Ihre Villa in Kemer eingerichtet?",
        kitchen: "Eine Villa mit ausgestatteter Küche in Kemer mieten",
        "self-catering": "Selbstversorgung in Kemer vom ersten Einkauf bis zum letzten Frühstück",
        dishwasher: "Wie viel Arbeit nimmt Ihnen der Geschirrspüler ab?",
        laundry: "Urlaub mit Waschmaschine und weniger Gepäck",
        bedrooms: "Wie verteilen sich Betten und Bäder auf Ihre Familie?",
        packing: "Was gehört noch auf Ihre Packliste?",
        seasons: "Wo verbringen Sie Ihre Zeit im Freien?",
        categories: "Welche der drei Villenkategorien passt zu Ihnen?",
        rent: "Wie buchen Sie Ihre möblierte Villa in Kemer?",
      },

      ru: {
        furnished: "Что есть в меблированной вилле Minta Hills",
        kitchen: "Вилла с оборудованной кухней в Кемере в провинции Анталья",
        "self-catering": "Как организовать питание на отдыхе в Кемере",
        dishwasher: "Чем удобна вилла с посудомоечной машиной в Кемере",
        laundry: "Когда стоит снять виллу со стиральной машиной в Кемере",
        bedrooms: "Как распределить три спальни между гостями",
        packing: "Что взять с собой и о чём спросить до вылета",
        seasons: "Сад и бассейн в разные сезоны",
        categories: "Какую из трёх категорий вилл выбрать",
        rent: "Как арендовать меблированную виллу в Кемере",
      },
    },
  },
},

  // [20] Villa Complex Rental
villaComplexRental: {
  content: commercialVillaComplexRental,
  faqId: "villa-complex-rental-blog-faq-heading",
  useContact: true,
  useClosingFallback: false,

  widgetsAfterSection: {
    together: [
      "villaComplexEnquiryBuilder",
    ],
  },

  sectionAnchors: {
    byLocale: {
      tr: {
        complex: "Kemer’de site içinde villa kiraladığınızda hangi alanlar size ait olur?",
        small: "Sekiz villalı küçük bir tesisin içinde bir gün nasıl geçer?",
        residence: "Rezidans villa ararken hangi hizmetleri sormalısınız?",
        stay: "Kemer’de villa tesisinde konaklarken evin günlük düzeni",
        family: "Aile için villa kompleksi seçerken oda düzenini nasıl kurarsınız?",
        pool: "Bahçeyi ve ortak havuzu yıl boyunca nasıl kullanabilirsiniz?",
        categories: "Aynı yerleşkede Köşe, Standart ve Promo Villa nasıl seçilir?",
        together: "İki aile aynı villa sitesinde ayrı evlerde kalabilir mi?",
        location: "Arslanbucak’tan Kemer’e ve sahile nasıl bir gün planlanır?",
        rent: "Kemer’de villa kompleksi içinde kiralık villa için nasıl teklif alırsınız?",
      },

      en: {
        complex: "Which parts of the villa complex are yours to use?",
        small: "Eight houses in an orange grove",
        residence: "What do “residences & villas” listings in Kemer include?",
        categories: "Where would you like to stay on the grounds?",
        family: "A family villa complex in Kemer for three generations",
        stay: "Living in your villa between outings",
        pool: "Sharing the pool and garden through the seasons",
        together: "Can two families stay in separate villas on the same site?",
        location: "From Arslanbucak to Kemer and the coast",
        rent: "How to rent a villa in our Kemer complex",
      },

      de: {
        complex: "Was gehört zu meiner Villa in der Anlage?",
        small: "Wie klein ist eine kleine Villenanlage in Kemer?",
        residence: "Villa, Ferienresidenz oder Apartment in Kemer?",
        family: "Für wen eignet sich eine Familienvilla in unserer Anlage in Kemer?",
        stay: "Ein Urlaubstag zwischen Küche, Balkon und Garten",
        pool: "Wie teilen sich die Gäste den Pool und den Orangenhain?",
        categories: "Wo liegt Ihre Villa innerhalb der Anlage?",
        together: "Mit zwei Familien in derselben Villenanlage Urlaub machen",
        location: "Von Arslanbucak ins Zentrum von Kemer und ans Meer",
        rent: "So mieten Sie eine Villa in unserer Villenanlage in Kemer",
      },

      ru: {
        complex: "Что входит в аренду виллы на территории комплекса в Кемере",
        small: "Как выглядит небольшой комплекс из восьми вилл",
        residence: "Вилла или апартаменты в резиденции в Кемере",
        stay: "Один день на вилле от завтрака до позднего ужина",
        family: "Семейные виллы в комплексе в Кемере для разных поколений",
        pool: "Общий бассейн и апельсиновый сад по сезонам",
        categories: "Где стоит ваш дом в комплексе Minta Hills",
        together: "Как отдохнуть двумя семьями на территории одного комплекса",
        location: "Из Арсланбуджака к морю, в центр Кемера и в Фазелис",
        rent: "Как снять виллу в комплексе вилл в Кемере",
      },
    },
  },
},

  // [19] Villa Reviews and Comparison
villaReviewsComparison: {
  content: commercialVillaReviewsComparison,
  faqId: "villa-reviews-comparison-blog-faq-heading",
  useContact: true,
  contactAction: "closing",
  useClosingFallback: false,

  widgetsAfterSection: {
    ratings: [
      "villaReviewComparisonCalculator",
    ],
  },

  sectionAnchors: {
    byLocale: {
      tr: {
        reviews: "Kemer’de villa kiralayanların yorumları size ne anlatır?",
        experience: "Minta Hills’te konaklayan misafirlerin deneyimleri",
        ratings: "Kemer’in en güzel villaları arasından nasıl seçim yapılır?",
        concerns: "Kemer’de villa kiralama şikâyetlerini nasıl değerlendirmeli?",
        tour: "Kemer villa turu yaparken fotoğraflarda nereye bakmalı?",
        family: "Ailelerin villa yorumlarında aradığı oda ve yatak düzeni",
        pool: "Ortak havuz ve bahçe hakkındaki yorumları mevsimine göre okuyun",
        compare: "Kemer’de kiralık villa karşılaştırması yaparken hangi farklara bakmalı?",
        prices: "İki villanın fiyatı ve konaklama koşulları nasıl karşılaştırılır?",
        booking: "Minta Hills’ten karşılaştırılabilir bir teklif nasıl istenir?",
      },

      en: {
        reviews: "Where can you find guest reviews of villas in Kemer?",
        ratings: "How do you make sense of villa guest ratings in Kemer?",
        experience: "What have guests said about staying at Minta Hills?",
        concerns: "What if two guests describe completely different stays?",
        tour: "A photo tour of Minta Hills, from the kitchen to the balcony",
        family: "How to compare family villas in Kemer",
        pool: "What can pool reviews tell you about different seasons?",
        compare: "Corner, Standard or Promo Villa at Minta Hills?",
        prices: "Comparing villa rental offers for the same week in Kemer",
        booking: "What to ask Minta Hills before booking",
      },

      de: {
        reviews: "Wo finde ich aussagekräftige Gästebewertungen für Villen in Kemer?",
        experience: "Erfahrungen mit der Villenmiete in Kemer am Beispiel von Minta Hills",
        ratings: "Was verraten gute Bewertungen für Mietvillen in Kemer?",
        concerns: "Wie gehen Sie mit widersprüchlichen Bewertungen um?",
        tour: "Ein Rundgang durch die Villa anhand von Fotos",
        family: "Wie gut passt der Grundriss zu Ihrer Familie?",
        pool: "Wie aussagekräftig sind Poolbewertungen aus einer anderen Jahreszeit?",
        compare: "Mietvillen in Kemer im Vergleich – welche Lage passt zu Ihnen?",
        prices: "So können Sie Mietvillen in Kemer vergleichen, wenn die Reisedaten feststehen",
        booking: "So fragen Sie bei Minta Hills nach einem konkreten Angebot",
      },

      ru: {
        reviews: "Где искать отзывы гостей о виллах в Кемере и что в них проверять",
        experience: "Что пишут о Minta Hills туристы, которые здесь жили",
        ratings: "Что показывает рейтинг вилл в Кемере",
        concerns: "Как разобраться в противоречивых отзывах об аренде виллы",
        tour: "Фототур по Minta Hills глазами будущего гостя",
        family: "Как сравнить виллы в Кемере перед поездкой с большой семьёй",
        pool: "Отзывы о бассейне и отдых в разные сезоны",
        compare: "Какую виллу Minta Hills выбрать — угловую, стандартную или «Промо»?",
        prices: "Как сравнить предложения по аренде на одни и те же даты",
        booking: "Как запросить расчёт в Minta Hills и уточнить детали из отзывов",
      },
    },
  },
},

  // [18] Honeymoon Villa
honeymoonVilla: {
  content: commercialHoneymoonVilla,
  faqId: "honeymoon-villa-blog-faq-heading",
  useContact: true,
  useClosingFallback: false,

  widgetsAfterFirstTable: [
    "honeymoonPlanner",
  ],

  sectionAnchors: {
    byLocale: {
      tr: {
        honeymoon: "Kemer’de bir balayı villasından ne bekliyorsunuz?",
        two: "İki kişilik balayı için üç yatak odalı villa nasıl kullanılır?",
        newlyweds: "Yeni evliler için ilk akşamı kolaylaştıran ayrıntılar",
        privacy: "Balayında mahremiyet, bahçe ve havuz kullanımı",
        choice: "Kemer’de balayı villaları arasında nasıl seçim yapabilirsiniz?",
        romance: "Romantik bir balayı için evde geçireceğiniz bir akşam",
        trips: "Kemer’de balayında birlikte nereye gidilir?",
        plan: "Balayında üç tam günü nasıl değerlendirebilirsiniz?",
        rental: "Kemer’de balayı villası kiralarken fiyatı nelerle birlikte değerlendirmeli?",
        booking: "Minta Hills’te balayı villası rezervasyonu nasıl yapılır?",
      },

      en: {
        honeymoon: "What would you love to wake up to on your honeymoon?",
        two: "A whole villa for two people",
        newlyweds: "Your first evening in Kemer as newlyweds",
        privacy: "How much privacy will you have at Minta Hills?",
        choice: "Which villa would suit your honeymoon?",
        romance: "What makes a honeymoon feel like yours?",
        trips: "Days out together on the Kemer coast",
        plan: "How many days would you like in Kemer?",
        rental: "How to compare honeymoon villa rentals in Kemer",
        booking: "Booking your villa for two at Minta Hills",
      },

      de: {
        honeymoon: "Wie stellen Sie sich Ihre Hochzeitsreise in einer Villa in Kemer vor?",
        newlyweds: "Ihr erster Abend als frisch verheiratetes Paar in Kemer",
        two: "Warum eine ganze Villa für Flitterwochen zu zweit in Kemer?",
        privacy: "Wie viel Privatsphäre haben Sie im Haus, im Garten und am Pool?",
        choice: "Welche der drei Villen würden Sie für Ihre Flitterwochen wählen?",
        romance: "Ein Abend für Sie beide und eine Idee für den ersten Hochzeitstag",
        trips: "Vom Orangenhain an die Küste von Kemer",
        plan: "Wie viel möchten Sie in den Flitterwochen unternehmen?",
        rental: "Eine Flitterwochenvilla in Kemer mieten und die Angebote vergleichen",
        booking: "So fragen Sie Ihre Villa für die Hochzeitsreise an",
      },

      ru: {
        honeymoon: "Какой вы представляете себе виллу для свадебного путешествия в Кемере?",
        newlyweds: "Первые сутки на вилле для молодожёнов в Кемере",
        two: "Зачем выбирать целую виллу на двоих для медового месяца в Кемере",
        privacy: "Насколько уединённым будет отдых в Minta Hills?",
        choice: "Как выбрать виллу по виду с балкона",
        romance: "Свидание дома и ещё несколько идей для двоих",
        trips: "Куда поехать вдвоём из Арсланбуджака",
        plan: "Как провести медовый месяц на вилле в Кемере в разное время года",
        rental: "Аренда виллы для молодожёнов в Кемере и расходы на двоих",
        booking: "Как снять виллу молодожёнам в Кемере",
      },
    },
  },
},

  // [17] Affordable Villa Rental
affordableVillaRental: {
  content: commercialAffordableVillaRental,
  faqId: "affordable-villa-rental-blog-faq-heading",
  useContact: true,
  useClosingFallback: false,

  widgetsAfterFirstTable: [
    "affordableVillaBudgetCalculator",
  ],

  sectionAnchors: {
    byLocale: {
      tr: {
        value: "Kemer’de hangi villa sizin için daha hesaplı?",
        budget: "Bütçe dostu bir villa için ne kadar ayırmalı?",
        cheap: "Ucuz villa ararken ilanda hangi ayrıntılara bakılır?",
        compare: "İki villa teklifini aynı bütçeyle nasıl karşılaştırırsınız?",
        family: "Kemer’de hesaplı aile villası seçerken oda düzeni",
        choice: "Köşe, Standart ve Promo villalar arasındaki farklar",
        kitchen: "Mutfağı ve ortak havuzu kullanarak tatili planlamak",
        transport: "Kemer’de konum ve ulaşım tatil masrafını nasıl etkiler?",
        dates: "Kemer’de daha uygun bir teklif için hangi tarihleri sormalı?",
        quote: "Minta Hills’ten bütçenize uygun teklif nasıl alırsınız?",
      },

      en: {
        value: "What makes a villa in Kemer good value for you?",
        budget: "How to set a budget for the holiday you want",
        cheap: "Cheap villas in Kemer and the details worth checking",
        family: "Is an affordable family villa in Kemer the right fit?",
        choice: "Which villa would you choose if the quotes were close?",
        kitchen: "What does a budget-friendly day at the villa look like?",
        transport: "Getting around Kemer with friends on a budget",
        compare: "How to compare two villa offers fairly",
        dates: "Can moving your dates bring a villa within budget?",
        quote: "How to ask Minta Hills for a villa within your budget",
      },

      de: {
        value: "Was macht eine Villa in Kemer für Sie preiswert?",
        budget: "Wie viel darf die Villa für Ihren Urlaub kosten?",
        family: "Eine günstige Familienvilla in Kemer für mehrere Generationen",
        choice: "Wo liegen die Unterschiede zwischen den drei Villenkategorien?",
        kitchen: "Günstig wohnen und in der eigenen Küche genießen",
        transport: "Wie viel Zeit möchten Sie in Kemer unterwegs sein?",
        cheap: "Wann ist eine günstig angebotene Villa wirklich die richtige Wahl?",
        dates: "Welche Reisetermine passen zu Ihrem Budget?",
        compare: "Wie lassen sich Angebote für eine Villa fair vergleichen?",
        quote: "So fragen Sie Ihre Villa bei Minta Hills an",
      },

      ru: {
        value: "Когда аренда недорогой виллы в Кемере оправдывает себя?",
        budget: "Бюджетная вилла в аренду в Кемере для пары или компании",
        family: "Недорогая семейная вилла в Кемере для отдыха с детьми",
        cheap: "Как понять, получится ли снять виллу недорого в Кемере",
        choice: "Что меняется при выборе категории виллы?",
        kitchen: "На чём можно сэкономить за время отдыха в доме?",
        transport: "Сколько оставить на поездки по Кемеру и окрестностям?",
        dates: "Как подобрать даты, чтобы уложиться в бюджет?",
        compare: "Как сравнить два предложения за одну поездку?",
        quote: "Как запросить стоимость виллы в Minta Hills",
      },
    },
  },
},

  // [16] Summer Villa Rental
summerVillaRental: {
  content: commercialSummerVillaRental,
  faqId: "summer-villa-rental-blog-faq-heading",
  useContact: true,
  useClosingFallback: false,

  widgetsAfterFirstTable: [
    "summerVillaEnquiryBuilder",
  ],

  sectionAnchors: {
    byLocale: {
      tr: {
        summer: "Kemer’de nasıl bir yazlık villa arıyorsunuz?",
        family: "Aileyle yaz tatilinde üç yatak odası nasıl paylaşılır?",
        kitchen: "Kemer’de yazın mutfaklı villa kiralamak ne kazandırır?",
        couple: "Kemer’de iki kişilik bir yaz tatili nasıl geçer?",
        pool: "Yazın ortak havuz ve portakal bahçesi nasıl kullanılıyor?",
        location: "Arslanbucak’tan denize, Kemer merkeze ve Phaselis’e",
        plan: "Yaz tatilini nasıl bir takvimle planlasak?",
        choice: "Kemer’deki yazlık villalarımız arasında nasıl seçim yaparsınız?",
        prices: "Yazlık villa fiyatını hangi bilgilerle karşılaştırabilirsiniz?",
        booking: "Minta Hills’te yazlık villa rezervasyonu nasıl yapılır?",
      },

      en: {
        summer: "What kind of summer holiday do you have in mind?",
        kitchen: "What can you cook in a summer villa with a kitchen in Kemer?",
        family: "Choosing a family summer villa in Kemer",
        pool: "Where can you swim in summer?",
        couple: "A summer holiday for two in a three-bedroom villa",
        location: "How far is the villa from the places you want to visit?",
        plan: "How many summer days would you like in Kemer?",
        choice: "Which Minta Hills villa should you choose for summer?",
        prices: "How much will a summer villa in Kemer cost for your dates?",
        booking: "How to book your summer villa at Minta Hills",
      },

      de: {
        summer: "Passt eine Sommervilla in Kemer zu Ihren Ferienplänen?",
        family: "Eine Familienvilla für den Sommer in Kemer",
        kitchen: "Was gehört zu einer Sommervilla mit Küche in Kemer?",
        couple: "Die Sommervilla zu zweit genießen",
        pool: "Sommer am Pool zwischen Orangenbäumen",
        location: "Vom Orangenhain an die Küste von Kemer",
        plan: "Drei Ideen für die Sommerferien in Ihrer Villa",
        choice: "Welche Villa für den Sommer in Kemer buchen?",
        prices: "Was kostet eine Sommervilla in Kemer für Ihre Reisedaten?",
        booking: "Ihre Sommervilla in Kemer mieten",
      },

      ru: {
        summer: "Какой летний отдых в Кемере вам по душе?",
        couple: "Почему стоит снять виллу летом на двоих в Кемере",
        family: "Семейная вилла на лето в Кемере",
        kitchen: "Что приготовить летом на вилле в Кемере",
        pool: "Купание в общем бассейне и отдых в апельсиновом саду",
        location: "Море, центр Кемера и древние гавани Фазелиса",
        plan: "Три способа провести летний день на вилле в Кемере",
        choice: "Как выбрать летнюю виллу в аренду в Кемере",
        prices: "Сколько стоит аренда виллы летом в Кемере",
        booking: "Как забронировать виллу на лето в Кемере",
      },
    },
  },
},

  // [15] Short Stay Villa Rental
shortStayVillaRental: {
  content: commercialShortStayVillaRental,
  faqId: "short-stay-villa-rental-blog-faq-heading",
  useContact: true,
  useClosingFallback: false,

  widgetsAfterFirstTable: [
    "shortStayVillaEnquiryBuilder",
  ],

  sectionAnchors: {
    byLocale: {
      tr: {
        daily: "Kemer’de günlük villa kiralarken kaç gece seçmelisiniz?",
        two: "Kemer’de iki gecelik villa kiralama planı",
        three: "Kemer’de üç gecelik kiralık villa ne zaman daha uygun olur?",
        weekend: "Kemer’de hafta sonu villa kiralamak için üç farklı fikir",
        family: "Hafta sonu için aile villası seçerken nelere dikkat etmeli?",
        summer: "Günlük kiralık yazlık villa arayanlara bahçe ve havuz bilgileri",
        categories: "Kısa bir tatilde hangi Minta Hills villasını seçmelisiniz?",
        short: "Kemer’de kısa süreli villa kiralamadan önce yolculuğu planlayın",
        price: "Günlük villa fiyatını iki ve üç gece için nasıl karşılaştırırsınız?",
        booking: "Hafta sonu için Minta Hills’ten nasıl teklif alınır?",
      },

      en: {
        daily: "How do daily villa rentals in Kemer work?",
        two: "What can you do with a villa for 2 nights in Kemer?",
        three: "How would you spend a third night in Kemer?",
        weekend: "Finding a weekend villa rental in Kemer for your kind of break",
        family: "Choosing a family villa for a weekend in Kemer",
        categories: "Which villa would you like to come home to?",
        summer: "A summer break in the orange grove",
        short: "Getting the most out of a short stay in Kemer",
        price: "Comparing the price of two nights with three",
        booking: "How to book your short break at Minta Hills",
      },

      de: {
        daily: "Für welche Tage möchten Sie eine Villa in Kemer mieten?",
        two: "Eine Villa für zwei Nächte in Kemer mieten",
        three: "Eine Villa für drei Nächte in Kemer mieten",
        weekend: "Eine Villa fürs Wochenende in Kemer mieten",
        family: "Welche Familienvilla passt zu Ihrem Wochenende in Kemer?",
        categories: "Welche Villa eignet sich für Ihren Kurzurlaub?",
        summer: "Ein paar Sommertage am Pool und im Garten",
        short: "So gelingt die Anreise für einen kurzen Aufenthalt in Kemer",
        price: "Was kosten zwei oder drei Nächte in einer Villa in Kemer?",
        booking: "Wie buche ich eine Villa bei Minta Hills für das Wochenende?",
      },

      ru: {
        daily: "Как выбрать даты для посуточной аренды виллы в Кемере",
        two: "Как провести выходные, если снять виллу на 2 ночи в Кемере",
        three: "Когда стоит снять виллу на 3 ночи в Кемере",
        weekend: "Аренда виллы на выходные в Кемере для компании друзей",
        family: "Семейная вилла на выходные в Кемере",
        categories: "Как выбрать виллу для короткой поездки",
        summer: "Летний отдых в Кемере с садом и общим бассейном",
        short: "Как организовать короткий отдых, если до выезда осталось несколько дней",
        price: "Сколько стоит снять виллу на выходные в Кемере",
        booking: "Как забронировать виллу в Minta Hills на две или три ночи",
      },
    },
  },
},

  // [14] Fifteen Day Villa Rental
fifteenDayVillaRental: {
  content: commercialFifteenDayVillaRental,
  faqId: "fifteen-day-villa-rental-blog-faq-heading",
  useContact: true,
  useClosingFallback: false,

  widgetsAfterFirstTable: [
    "fifteenDayVillaEnquiryBuilder",
  ],

  sectionAnchors: {
    byLocale: {
      tr: {
        days: "Kemer’de 15 gün villa kiralamak için hangi tarihleri seçmelisiniz?",
        nights: "Kemer’de 15 gecelik kiralık villa seçerseniz ne değişir?",
        family: "Kemer’de on beş günlük aile tatili için nasıl bir ev seçmeli?",
        furnished: "Eşyalı villada 15 gün için valize ne koymalı?",
      },

      en: {
        days: "Which dates should I choose for a 15-day villa rental in Kemer?",
        nights: "What would you do with a villa for 15 nights in Kemer?",
        family: "Choosing a family villa for 15 days in Kemer",
        furnished: "What to pack for a fortnight in a furnished villa",
      },

      de: {
        days: "Welche Daten wähle ich für 15 Tage in Kemer?",
        nights: "Wann lohnt sich eine Villa für 15 Nächte in Kemer?",
        family: "Eine Familienvilla für 15 Tage in Kemer",
        furnished: "Was bietet eine möblierte Villa für 15 Tage in Kemer?",
      },

      ru: {
        days: "Аренда виллы на пятнадцать дней в Кемере с примерами дат",
        nights: "Чем удобна вилла на 15 ночей в Кемере",
        family: "Семейная вилла на 15 дней в Кемере",
        furnished: "Что взять с собой на меблированную виллу на две недели",
      },
    },
  },
},

  // [13] Entire Villa Rental
entireVillaRental: {
  content: commercialEntireVillaRental,
  faqId: "entire-villa-rental-blog-faq-heading",
  useContact: true,
  useClosingFallback: false,

  widgetsAfterFirstTable: [
    "villaScopeSelector",
  ],

  sectionAnchors: {
    byLocale: {
      tr: {
        whole: "Kemer’de villanın tamamını kiralayınca hangi alanlar size kalır?",
        layout: "Müstakil villa ararken evin yerleşimini nasıl anlarsınız?",
        family: "Aile için bütün villa kiralamak ne zaman iyi bir seçim olur?",
        booking: "Kemer’de bir villanın tümünü nasıl rezerve edebilirsiniz?",
      },

      en: {
        whole: "What do you get when you rent the entire villa in Kemer?",
        layout: "Will we have neighbours at Minta Hills?",
        family: "Choosing a whole villa for a family in Kemer",
        booking: "How to book an entire villa in Kemer",
      },

      de: {
        whole: "Welche Bereiche der Villa haben Sie ganz für sich?",
        layout: "Eine Villa in Kemer als Ganzes mieten – was heißt das für die Lage?",
        family: "Eine ganze Villa für eine Familie in Kemer",
        booking: "So buchen Sie die gesamte Villa in Kemer bei Minta Hills",
      },

      ru: {
        whole: "Что вы получаете, когда снимаете виллу целиком в Кемере",
        layout: "Как расположены виллы и что видно из соседних домов",
        family: "Вилла целиком для семьи в Кемере",
        booking: "Как забронировать целую виллу в Кемере",
      },
    },
  },
},

  // [12] Monthly Villa Rental
monthlyVillaRental: {
  content: commercialMonthlyVillaRental,
  faqId: "monthly-villa-rental-blog-faq-heading",
  useContact: true,
  useClosingFallback: false,

  widgetsAfterFirstTable: [
    "monthlyVillaEnquiryBuilder",
  ],

  sectionAnchors: {
    byLocale: {
      tr: {
        month: "Kemer’de aylık villa kiralarken hangi tarihleri seçmelisiniz?",
        nights: "Kemer’de 30 gecelik villa kiralama nasıl planlanır?",
        days: "30 günlük kiralık villa arıyorsanız günleri nasıl saymalısınız?",
        furnished: "Kemer’de aylık eşyalı villa kiralama seçeneğinde evde neler var?",
        family: "Kemer’de bir aylık aile villası seçerken oda düzeni",
        plan: "Kemer’de bir aylığına villa kiralayanlar için örnek bir ay",
      },

      en: {
        month: "Monthly villa rental in Kemer at a glance",
        nights: "Booking a villa for 30 nights in Kemer",
        days: "A villa to rent for 30 days in Kemer or thirty nights?",
        furnished: "What comes with a furnished villa for a month in Kemer?",
        family: "Choosing a family villa for a month in Kemer",
        plan: "A month in Kemer, from the first shop to a favourite day out",
      },

      de: {
        month: "Eine Villa monatsweise in Kemer mieten",
        nights: "Eine Villa für 30 Nächte in Kemer",
        days: "Eine Villa für 30 Tage in Kemer mieten",
        furnished: "Eine möblierte Villa für einen Monat in Kemer",
        family: "Mit der Familie einen Monat in einer Villa in Kemer verbringen",
        plan: "Ein Monat in Kemer zwischen Bergen, Garten und Meer",
      },

      ru: {
        month: "Помесячная аренда виллы в Кемере — как выбрать даты",
        nights: "Вилла на 30 ночей в Кемере без переезда в середине отдыха",
        days: "Вилла на 30 дней в Кемере — какие дни останутся для отдыха",
        furnished: "Аренда меблированной виллы на месяц в Кемере",
        family: "Вилла на месяц для семьи в Кемере",
        plan: "Чем заняться в Кемере за месяц",
      },
    },
  },
},

  // [11] Weekly Villa Rental
weeklyVillaRental: {
  content: commercialWeeklyVillaRental,
  faqId: "weekly-villa-rental-blog-faq-heading",
  useContact: true,
  useClosingFallback: false,

  widgetsAfterFirstTable: [
    "weeklyVillaEnquiryBuilder",
  ],

  sectionAnchors: {
    byLocale: {
      tr: {
        week: "Kemer’de haftalık villa kiralarken hangi tarihleri seçmelisiniz?",
        nights: "Kemer’de 7 gecelik villa kiralama nasıl hesaplanır?",
        days: "Yedi günlük villa tatiliyle yedi gece arasındaki fark",
        family: "Kemer’de haftalık aile villası kimler için uygun?",
        kitchen: "Kemer’de haftalık mutfaklı villa kiralama ve ilk alışveriş",
        plan: "Kemer’de bir hafta için örnek tatil planı",
      },

      en: {
        week: "Weekly villa rental in Kemer at a glance",
        nights: "Choosing a villa for seven nights in Kemer",
        days: "How many nights are there in a seven-day holiday?",
        family: "A family villa for a week in Kemer",
        kitchen: "Self-catering for a week in your villa",
        plan: "One way to spend a week in Kemer",
      },

      de: {
        week: "Eine Villa wochenweise in Kemer mieten",
        nights: "Eine Villa für sieben Nächte in Kemer",
        days: "Eine Villa für 7 Tage in Kemer mieten oder sieben Nächte bleiben?",
        family: "Eine Familienvilla für eine Woche in Kemer",
        kitchen: "Sieben Nächte mit eigener Küche",
        plan: "Ihre Woche in Kemer mit sechs ganzen Urlaubstagen",
      },

      ru: {
        week: "Как выбрать виллу на одну неделю в Кемере",
        nights: "Вилла на 7 ночей в Кемере с заездом в удобный день",
        days: "Вилла на 7 дней в Кемере и даты выезда",
        family: "Вилла для семьи на неделю в Кемере",
        kitchen: "Неделя на вилле с кухней",
        plan: "Чем заняться в Кемере за неделю",
      },
    },
  },
},

  // [10] Garden and Terrace Villa
gardenTerraceVilla: {
  content: commercialGardenTerraceVilla,
  faqId: "garden-terrace-villa-blog-faq-heading",
  useContact: true,
  useClosingFallback: false,

  widgetsAfterFirstTable: [
    "outdoorEnquiryBuilder",
  ],

  sectionAnchors: {
    byLocale: {
      tr: {
        garden: "Kemer’de bahçeli villa seçerken hangi alanı nasıl kullanabilirsiniz?",
        grove: "Kemer’de portakal bahçesinde villa kiralamak nasıl bir tatil sunar?",
        balcony: "Kemer’de balkonlu kiralık villa arayanlar için günün en güzel saati",
        three: "Üç balkonlu villada gün nasıl paylaşılır?",
        terrace: "Kemer’de teraslı villa arıyorsanız önce sofranızı tarif edin",
        view: "Bahçe manzaralı villa için Köşe, Standart ve Promo seçenekleri",
        mountains: "Balkondan Beydağları görünür mü?",
        family: "Balkonlu aile villasında üç kuşak birlikte",
        week: "Kemer’de bahçeli haftalık villa kiralama planı",
      },

      en: {
        garden: "A villa with a garden in Kemer — what comes with the house?",
        grove: "Staying in an orange grove in Kemer, Antalya",
        balcony: "Choosing a villa with a balcony in Kemer",
        three: "What would you do with three balconies?",
        terrace: "A garden, a balcony or a terrace for your stay?",
        view: "Which villa has the garden view you’d like?",
        mountains: "Can you see the mountains from the balcony?",
        family: "A family villa with a garden in Kemer",
        week: "A week in a Kemer villa with a garden",
      },

      de: {
        garden: "Eine Villa mit Garten in Kemer mieten",
        grove: "Ihre Villa im Orangengarten in Kemer",
        balcony: "Eine Villa mit Balkon in Kemer mieten",
        three: "Wie Sie eine Villa mit drei Balkonen in Kemer nutzen können",
        view: "Eine Villa mit Gartenblick in Kemer mieten",
        terrace: "Villa mit Garten und Balkon oder doch lieber eine Terrasse?",
        mountains: "Der Blick vom Balkon in Richtung Beydağları",
        family: "Familienurlaub zwischen Garten, Haus und Pool",
        week: "Eine Villa mit Balkon für eine Woche in Kemer",
      },

      ru: {
        garden: "Как выбрать виллу с садом и балконом в Кемере",
        grove: "Вилла в апельсиновом саду в Кемере",
        balcony: "Аренда виллы с балконом в Кемере",
        three: "Чем удобна вилла с тремя балконами в Кемере",
        view: "Как снять виллу с видом на сад в Кемере",
        terrace: "Если нужна вилла с садом и террасой",
        mountains: "Откуда видны горы Бейдаглары",
        family: "Семейная вилла с садом в Кемере",
        week: "Снять виллу с садом на неделю в Кемере",
      },
    },
  },
},

  // [09] Direct Villa Rental
directVillaRental: {
  content: commercialDirectVillaRental,
  faqId: "direct-villa-rental-blog-faq-heading",
  useContact: true,
  useClosingFallback: false,

  widgetsAfterFirstTable: [
    "villaEnquiryBuilder",
  ],

  sectionAnchors: {
    byLocale: {
      tr: {
        owner: "Kemer’de sahibinden kiralık villa ararken kiminle görüşürsünüz?",
        direct: "Kemer’de doğrudan tesisten villa kiralama",
        operator: "İşletmeden villa kiralarken hangi bilgiler önemlidir?",
        intermediary: "Kemer’de aracısız villa kiralama nasıl ilerler?",
        night: "Kemer’de günlük kiralık villa için hangi geceyi ayırtmalısınız?",
        family: "Aileniz için villayı doğrudan seçmek",
        booking: "Kemer’de villa için doğrudan rezervasyon",
      },

      en: {
        direct: "Rent a villa direct in Kemer",
        operator: "Who handles your booking at Minta Hills?",
        intermediary: "Can I rent a villa without an intermediary in Kemer?",
        family: "Booking a family villa in Kemer",
        night: "Daily villa rentals and short stays in Kemer",
        booking: "From a direct enquiry to a confirmed booking",
      },

      de: {
        direct: "Ihre Villa in Kemer direkt mieten",
        operator: "Direkt beim Vermieter oder beim Betreiber buchen",
        intermediary: "Eine Villa in Kemer ohne Vermittler mieten",
        night: "Eine Villa in Kemer tageweise mieten",
        family: "Eine Villa für die ganze Familie",
        booking: "Von der Anfrage zur Direktbuchung",
      },

      ru: {
        direct: "Как узнать, свободна ли вилла на ваши даты",
        operator: "С кем вы договариваетесь об аренде",
        intermediary: "Аренда виллы без посредников в Кемере",
        night: "Посуточная аренда и заезд после полуночи",
        family: "Как снять семейную виллу без посредников в Кемере",
        booking: "Прямое бронирование виллы в Кемере",
      },
    },
  },
},

  // [08] Holiday Villa
holidayVilla: {
  content: commercialHolidayVilla,
  faqId: "holiday-villa-blog-faq-heading",
  useContact: true,
  useClosingFallback: false,

  widgetsAfterFirstTable: [
    "holidayPlanner",
  ],

  sectionAnchors: {
    byLocale: {
      tr: {
        holiday: "Kemer’de villada tatil nasıl geçer?",
        family: "Çocuklu aileler için tatil villası seçimi",
        rooms: "Üç yatak odalı tatil villasında altı kişi nasıl yerleşir?",
        couples: "Kemer’de iki kişilik villa tatili",
        kitchen: "Mutfaklı tatil villasında sofrayı siz kurun",
        nature: "Doğada villa tatili ve Beydağları manzarası",
        winter: "Kemer’de kış tatili için kiralık villa",
        rent: "Kemer’de tatil villası kiralarken iki evi nasıl karşılaştırırsınız?",
        booking: "Kemer’de tatil için villa rezervasyonu",
      },

      en: {
        holiday: "Holiday villas in Kemer, Antalya",
        family: "Family villa holidays in Kemer with children",
        rooms: "A three-bedroom holiday villa for a family of six in Kemer",
        couples: "A holiday villa for couples in Kemer",
        kitchen: "A self-catering holiday villa in Kemer",
        nature: "Mountain views and the orange grove at Minta Hills",
        winter: "A winter villa holiday in Kemer",
        rent: "Choosing a holiday villa to rent in Kemer",
        booking: "Booking your Kemer villa holiday",
      },

      de: {
        holiday: "Ihre Ferienvilla in Kemer und die Ausflugsziele ringsum",
        family: "Eine Ferienvilla für Familien in Kemer",
        rooms: "Eine Ferienvilla für sechs Personen in Kemer",
        couples: "Eine Ferienvilla für Paare in Kemer",
        kitchen: "Eine Ferienvilla mit Küche in Kemer",
        nature: "Zwischen Orangenbäumen und den Gipfeln der Beydağları",
        winter: "Winterurlaub in der Villa in Kemer",
        rent: "Eine Urlaubsvilla in Kemer mieten",
        booking: "So fragen Sie Ihre Ferienvilla bei Minta Hills an",
      },

      ru: {
        holiday: "Виллы Minta Hills в апельсиновом саду",
        family: "Вилла для отдыха с детьми в Кемере",
        rooms: "Три спальни для семьи из шести человек",
        couples: "Вилла для отдыха вдвоём в Кемере",
        kitchen: "Своя кухня на время отпуска",
        nature: "Апельсиновый сад у подножия гор Бейдаглары",
        winter: "Зимний отдых на вилле в Кемере",
        rent: "Аренда виллы для отпуска в Кемере",
        booking: "Как забронировать виллу Minta Hills",
      },
    },
  },
},

  // [07] Villa Rental Prices
  villaRentalPrices: {
    content: commercialVillaRentalPrices,
    faqId: "villa-rental-prices-blog-faq-heading",
    useContact: true,
    useIntroSegments: true,
    useClosingFallback: false,

    widgetsAfterFirstTable: [
      "villaBudgetCalculator",
    ],

    sectionAnchors: {
      first: [
        "prices",
        "cost",
        "night",
        "week",
        "family",
      ],
      last: "quote",
    },
  },

  // [06] Private Villa
  privateVilla: {
    content: commercialPrivateVilla,
    faqId: "private-villa-blog-faq-heading",
    useContact: true,

    widgetsAfterFirstTable: [
      "privateVillaAreaSelector",
      "seasonalStayCalculator",
    ],
  },

  // [05] Seasonal Villa
  seasonalVilla: {
    content: commercialSeasonalVilla,
    faqId: "seasonal-villa-blog-faq-heading",
    useContact: true,

    widgetsAfterFirstTable: [
      "seasonalStayCalculator",
    ],
  },

  // [04] Booking Platforms
  bookingPlatforms: {
    content: commercialBookingPlatforms,
    faqId: "booking-platforms-blog-faq-heading",
    useContact: true,
  },

  // [03] Luxury Villa
  luxuryVilla: {
    content: commercialLuxuryVilla,
    faqId: "luxury-villa-blog-faq-heading",
    useContact: true,
  },

  // [02] Pool Villa
  poolVilla: {
    content: commercialPoolVilla,
    faqId: "pool-villa-blog-faq-heading",
    useContact: true,
  },

  // [01] Heated Pool Villa
  heatedPoolVilla: {
    content: commercialHeatedPoolVilla,
    faqId: "heated-pool-blog-faq-heading",
    useContact: true,
  },

  // [22] Modern Countryside Villa
  modernCountrysideVilla: {
    content: commercialModernCountrysideVilla,
    faqId: "modern-countryside-villa-blog-faq-heading",
    useContact: true,
  },

  // [23] Villa Capacity
  villaCapacity: {
    content: commercialVillaCapacity,
    faqId: "villa-capacity-blog-faq-heading",
    useContact: true,
  },

  // [24] Year-round Villa Rental
  yearRoundVillaRental: {
    content: commercialYearRoundVillaRental,
    faqId: "year-round-blog-faq-heading",
    useContact: true,
  },

  // [25] Villa Rental and Booking
  villaRentalBooking: {
    content: commercialBlogRental,
    faqId: "rental-blog-faq-heading",
    useContact: false,
  },

  // [26] Minta Hills Villas
  mintaHillsVillas: {
    content: commercialBlogVilla,
    faqId: "villa-blog-faq-heading",
    useContact: false,
  },
};

/* --------------------------------------------------
   Commercial blog type guard
-------------------------------------------------- */

export function isCommercialBlogPostId(
  postId: BlogPostId,
): postId is CommercialBlogPostId {
  return Object.prototype.hasOwnProperty.call(
    commercialBlogConfig,
    postId,
  );
}

/* --------------------------------------------------
   Combined configuration
-------------------------------------------------- */

export function getCommercialBlogConfig(
  postId: CommercialBlogPostId,
) {
  return {
    ...commercialBlogConfig[postId],
    ...commercialBlogTracking[postId],
  };
}

/* --------------------------------------------------
   Localized article content
-------------------------------------------------- */

export function getCommercialBlogContent(
  postId: CommercialBlogPostId,
  locale: BlogLocale,
): CommercialArticleContent {
  return commercialBlogConfig[postId].content[locale];
}

/* --------------------------------------------------
   Custom section IDs
-------------------------------------------------- */

export function getCommercialSectionIds(
  postId: CommercialBlogPostId,
  locale: BlogLocale,
): Record<number, string> | undefined {
  const config = commercialBlogConfig[postId];
  const anchors = config.sectionAnchors;

  if (!anchors) {
    return undefined;
  }

  const blocks = config.content[locale].blocks;

  const ids: Record<number, string> = {};

  // Localized heading-based anchors
  if ("byLocale" in anchors) {
    const localizedAnchors = anchors.byLocale[locale];

    for (const [anchor, heading] of Object.entries(
      localizedAnchors,
    )) {
      const index = blocks.findIndex((block) => {
        if (block.type !== "h2") {
          return false;
        }

        const title =
          block.text?.trim() ||
          block.segments
            ?.map((segment) => segment.text)
            .join("")
            .trim();

        return title === heading;
      });

      if (index === -1) {
        throw new Error(
          `Commercial blog "${postId}" (${locale}): heading not found for anchor "${anchor}".`,
        );
      }

      if (ids[index] !== undefined) {
        throw new Error(
          `Commercial blog "${postId}" (${locale}): duplicate anchor mapping for heading "${heading}".`,
        );
      }

      ids[index] = anchor;
    }

    return ids;
  }

  // Existing position-based anchors
  const headingIndexes = blocks.flatMap(
    (block, index) =>
      block.type === "h2" ? [index] : [],
  );

  anchors.first.forEach((anchor, position) => {
    const index = headingIndexes[position];

    if (index !== undefined) {
      ids[index] = anchor;
    }
  });

  if (
    anchors.last &&
    headingIndexes.length > anchors.first.length
  ) {
    const lastIndex =
      headingIndexes[headingIndexes.length - 1];

    if (lastIndex !== undefined) {
      ids[lastIndex] = anchors.last;
    }
  }

  return ids;
}

export function isVillaGuidePostId(
  postId: BlogPostId,
): boolean {
  return (
    isCommercialBlogPostId(postId) &&
    commercialBlogConfig[postId].showInVillaGuides !== false
  );
}