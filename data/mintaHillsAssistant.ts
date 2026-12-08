import type { Locale } from "@/i18n/routing";

type FAQ = {
  question: string;
  answer: string;
  keywords: string[];
};

type AssistantCopy = {
  title: string;
  status: string;
  welcome: string;
  placeholder: string;
  send: string;
  open: string;
  close: string;
  booking: string;
  villas: string;
  liveSupport: string;
  backToAssistant: string;
  privacy: string;
  fallback: string;
  liveSupportError: string;
  faq: FAQ[];
};

export const assistantCopy: Record<Locale, AssistantCopy> = {
  tr: {
    title: "Minta Hills Asistan",
    status: "Villa ve rezervasyon danışmanı",

    welcome:
      "Merhaba, Minta Hills'e hoş geldiniz! Kemer'de portakal bahçeleri içerisinde yer alan, 145 m² genişliğindeki ve 6 kişiye kadar konaklama sunan villalarımız hakkında size yardımcı olabilirim. Villa özellikleri, konaklama, fiyat ve rezervasyon hakkında merak ettiklerinizi sorabilirsiniz.",

    placeholder: "Sorunuzu yazın...",
    send: "Gönder",
    open: "Minta Hills Asistanı aç",
    close: "Asistanı kapat",
    booking: "Fiyat ve müsaitlik",
    villas: "Villaları inceleyin",
    liveSupport: "Canlı destek",
    backToAssistant: "Asistana dön",

    privacy:
      "Lütfen kart, parola veya kimlik bilgisi paylaşmayın. Yanıtlar bilgilendirme amaçlıdır.",

    fallback:
      "Bu konuda size kesin bilgi verebilmem için Minta Hills ekibiyle iletişime geçmenizi öneririm. Aşağıdaki Canlı Destek seçeneğini kullanabilirsiniz.",

    liveSupportError:
      "Canlı destek şu anda açılamıyor. İletişim sayfamız üzerinden ekibimize ulaşabilirsiniz.",

    faq: [
      {
        question: "Villalar kaç kişilik?",
        answer:
          "Villalarımız 6 kişiye kadar konaklama imkânı sunmaktadır. Her villada 3 yatak odası, 2 çift kişilik yatak ve 2 tek kişilik yatak bulunmaktadır.",
        keywords: [
          "kaç kişi",
          "kişilik",
          "kapasite",
          "yatak",
        ],
      },
      {
        question: "Villaların özellikleri nelerdir?",
        answer:
          "Her villamız 145 m² yaşam alanına, 3 yatak odasına, 2 banyoya, 3 tuvalete, 3 balkona ve tam donanımlı Amerikan mutfağa sahiptir. Tüm odalarda klima, villalarda ise yerden ısıtma bulunmaktadır.",
        keywords: [
          "özellik",
          "metrekare",
          "145",
          "mutfak",
          "klima",
          "banyo",
          "balkon",
          "ısıtma",
        ],
      },
      {
        question: "Fiyat ve müsaitlik nasıl öğrenilir?",
        answer:
          "Güncel konaklama fiyatları ve müsaitlik bilgileri seyahat tarihlerinize göre değişmektedir. Aşağıdaki Fiyat ve Müsaitlik butonundan resmi rezervasyon ekranımıza ulaşabilirsiniz.",
        keywords: [
          "fiyat",
          "müsait",
          "rezervasyon",
          "ücret",
          "kiralama",
          "gecelik",
        ],
      },
      {
        question: "Minta Hills nerede bulunuyor?",
        answer:
          "Minta Hills, Antalya'nın Kemer ilçesinde, Arslanbucak bölgesinde yer almaktadır. Kemer şehir merkezine 4 km, Antalya Havalimanı'na yaklaşık 60 km uzaklıktadır.",
        keywords: [
          "nerede",
          "konum",
          "adres",
          "ulaşım",
          "havalimanı",
          "mesafe",
        ],
      },
    ],
  },

  en: {
    title: "Minta Hills Assistant",
    status: "Villa and reservation guidance",

    welcome:
      "Hello and welcome to Minta Hills! I can help you discover our spacious 145 m² villas, nestled among orange groves in Kemer and accommodating up to six guests. Feel free to ask about villa facilities, accommodation, rates and reservations.",

    placeholder: "Type your question...",
    send: "Send",
    open: "Open Minta Hills Assistant",
    close: "Close assistant",
    booking: "Rates and availability",
    villas: "Explore villas",
    liveSupport: "Live support",
    backToAssistant: "Back to assistant",

    privacy:
      "Please do not share card details, passwords or identity information. Replies are for general information.",

    fallback:
      "For accurate information about this topic, I recommend contacting the Minta Hills team through the Live Support option below.",

    liveSupportError:
      "Live support is currently unavailable. Please contact our team through the contact page.",

    faq: [
      {
        question: "How many guests can a villa accommodate?",
        answer:
          "Each villa accommodates up to six guests and features three bedrooms, two double beds and two single beds.",
        keywords: [
          "how many",
          "capacity",
          "guests",
          "beds",
          "people",
        ],
      },
      {
        question: "What facilities do the villas offer?",
        answer:
          "Each villa offers 145 m² of living space, three bedrooms, two bathrooms, three toilets, three balconies and a fully equipped open-plan kitchen. Air conditioning and underfloor heating are also available.",
        keywords: [
          "facilities",
          "features",
          "kitchen",
          "bathroom",
          "balcony",
          "heating",
          "air conditioning",
          "size",
        ],
      },
      {
        question: "How can I check rates and availability?",
        answer:
          "Rates and availability depend on your travel dates. Use the Rates and Availability button below to access our official booking page.",
        keywords: [
          "price",
          "rate",
          "availability",
          "booking",
          "reservation",
          "cost",
        ],
      },
      {
        question: "Where is Minta Hills located?",
        answer:
          "Minta Hills is located in Arslanbucak, Kemer, Antalya, approximately 4 km from Kemer town centre and 60 km from Antalya Airport.",
        keywords: [
          "where",
          "location",
          "address",
          "airport",
          "distance",
        ],
      },
    ],
  },

  de: {
    title: "Minta Hills Assistent",
    status: "Villa- und Buchungsberatung",

    welcome:
      "Hallo und herzlich willkommen bei Minta Hills! Entdecken Sie unsere großzügigen Villen mit 145 m² Wohnfläche für bis zu sechs Personen inmitten von Orangenhainen in Kemer. Gerne beantworte ich Ihre Fragen zur Ausstattung, Unterkunft, zu Preisen und Buchungen.",

    placeholder: "Ihre Frage...",
    send: "Senden",
    open: "Minta Hills Assistent öffnen",
    close: "Assistent schließen",
    booking: "Preise und Verfügbarkeit",
    villas: "Villen entdecken",
    liveSupport: "Live-Support",
    backToAssistant: "Zurück zum Assistenten",

    privacy:
      "Bitte teilen Sie keine Karten-, Passwort- oder Ausweisdaten. Antworten dienen der allgemeinen Information.",

    fallback:
      "Für genaue Informationen zu diesem Thema empfehlen wir Ihnen, unser Team über den Live-Support zu kontaktieren.",

    liveSupportError:
      "Der Live-Support ist derzeit nicht verfügbar. Bitte kontaktieren Sie unser Team über die Kontaktseite.",

    faq: [
      {
        question: "Für wie viele Personen sind die Villen geeignet?",
        answer:
          "Jede Villa bietet Platz für bis zu sechs Personen und verfügt über drei Schlafzimmer, zwei Doppelbetten und zwei Einzelbetten.",
        keywords: [
          "personen",
          "gäste",
          "kapazität",
          "betten",
        ],
      },
      {
        question: "Wie sind die Villen ausgestattet?",
        answer:
          "Jede Villa bietet 145 m² Wohnfläche, drei Schlafzimmer, zwei Badezimmer, drei Toiletten, drei Balkone und eine voll ausgestattete offene Küche. Klimaanlage und Fußbodenheizung sind ebenfalls vorhanden.",
        keywords: [
          "ausstattung",
          "ausgestattet",
          "küche",
          "badezimmer",
          "balkon",
          "klima",
          "heizung",
        ],
      },
      {
        question: "Wie erfahre ich Preise und Verfügbarkeit?",
        answer:
          "Preise und Verfügbarkeit hängen von Ihrem Reisezeitraum ab. Über die Schaltfläche Preise und Verfügbarkeit gelangen Sie zu unserer offiziellen Buchungsseite.",
        keywords: [
          "preis",
          "verfügbarkeit",
          "buchung",
          "reservierung",
          "kosten",
        ],
      },
      {
        question: "Wo befindet sich Minta Hills?",
        answer:
          "Minta Hills liegt in Arslanbucak, Kemer, Antalya, etwa 4 km vom Stadtzentrum Kemers und 60 km vom Flughafen Antalya entfernt.",
        keywords: [
          "wo",
          "lage",
          "adresse",
          "flughafen",
          "entfernung",
        ],
      },
    ],
  },

  ru: {
    title: "Ассистент Minta Hills",
    status: "Виллы и бронирование",

    welcome:
      "Здравствуйте! Добро пожаловать в Minta Hills. Наши просторные виллы площадью 145 м² расположены среди апельсиновых садов Кемера и вмещают до шести гостей. Я помогу вам узнать больше об оснащении вилл, проживании, ценах и бронировании.",

    placeholder: "Введите ваш вопрос...",
    send: "Отправить",
    open: "Открыть ассистент Minta Hills",
    close: "Закрыть ассистент",
    booking: "Цены и наличие",
    villas: "Посмотреть виллы",
    liveSupport: "Онлайн-поддержка",
    backToAssistant: "Вернуться к ассистенту",

    privacy:
      "Не сообщайте данные банковских карт, пароли или данные документов. Ответы носят информационный характер.",

    fallback:
      "Для получения точной информации рекомендуем связаться с командой Minta Hills через онлайн-поддержку.",

    liveSupportError:
      "Онлайн-поддержка временно недоступна. Свяжитесь с нашей командой через страницу контактов.",

    faq: [
      {
        question: "Сколько гостей может разместиться на вилле?",
        answer:
          "Каждая вилла рассчитана на проживание до шести гостей и располагает тремя спальнями, двумя двуспальными и двумя односпальными кроватями.",
        keywords: [
          "гостей",
          "человек",
          "вместимость",
          "кроват",
        ],
      },
      {
        question: "Какие удобства есть на виллах?",
        answer:
          "Каждая вилла имеет площадь 145 м², три спальни, две ванные комнаты, три туалета, три балкона и полностью оборудованную кухню. Также предусмотрены кондиционеры и тёплые полы.",
        keywords: [
          "удобства",
          "кухня",
          "ванная",
          "балкон",
          "кондиционер",
          "площадь",
          "отопление",
        ],
      },
      {
        question: "Как узнать цены и наличие свободных вилл?",
        answer:
          "Цены и наличие зависят от дат вашего проживания. Нажмите кнопку Цены и наличие, чтобы перейти на нашу официальную страницу бронирования.",
        keywords: [
          "цена",
          "цены",
          "стоимость",
          "наличие",
          "бронирование",
          "аренда",
        ],
      },
      {
        question: "Где находится Minta Hills?",
        answer:
          "Minta Hills расположен в районе Арсланбуджак, Кемер, Анталья, примерно в 4 км от центра Кемера и в 60 км от аэропорта Антальи.",
        keywords: [
          "где",
          "адрес",
          "аэропорт",
          "расстояние",
          "расположение",
        ],
      },
    ],
  },
};