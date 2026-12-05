import type { Locale } from "@/i18n/routing";

type FaqItem = {
  question: string;
  answer: string;
};

type ContentSection = {
  title: string;
  paragraphs: readonly string[];
};

type VillaOverviewContent = {
  seoTitle: string;
  metaDescription: string;
  heroTitle: string;
  introTitle: string;
  intro: string;
  summaryTitle: string;
  summaryHeaders: readonly [string, string];
  summaryRows: readonly (readonly [string, string])[];
  faqTitle: string;
  faqs: readonly FaqItem[];
  availabilityCta: string;
  rentalGuideCta: string;
  availabilityNote?: string;
};

type RentalGuideCtaContent = {
  eyebrow: string;
  title: string;
  description: string;
  linkLabel: string;
};

type RentalLandingContent = {
  seoTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  intro: string;
  imageAlt: string;
  breadcrumbLabel: string;
  home: string;
  villas: string;
  current: string;
  sections: readonly ContentSection[];
  faqTitle: string;
  faqs: readonly FaqItem[];
  availabilityCta: string;
  availabilityNote?: string;
  contactCta: string;
};

export const villaOverviewContent: Record<Locale, VillaOverviewContent> = {
  tr: {
    seoTitle: "Kemer’de Minta Hills Villaları | Yerleşim ve Konum",
    metaDescription: "Kemer’in Arslanbucak Mahallesi’ndeki Minta Hills villalarını keşfedin. Oda düzenini, bahçeye açılan balkonları ve Kemer merkezine uzaklığı inceleyin.",
    heroTitle: "Kemer’de Minta Hills villaları",
    introTitle: "Bir villaya yakından bakın",
    intro: "Minta Hills, Arslanbucak’taki bir portakal bahçesinde yer alan sekiz villadan oluşur. Grubunuz villanın içini kendine ayırır; bahçedeki havuz ise tesisin diğer misafirleriyle ortak kullanılır.",
    summaryTitle: "Bir villa sayılarla",
    summaryHeaders: ["İncelediğiniz alan", "Minta Hills’te karşılığı"],
    summaryRows: [
      ["Bir villa", "145 m², üç ayrı yatak odası, açık mutfak ve salon"],
      ["Gece düzeni", "İki çift kişilik ve iki tek kişilik yatakta en fazla altı misafir"],
      ["Islak hacimler", "İki banyo ve üç tuvalet"],
      ["Dış mekân", "Her villada üç balkon, tesiste ortak yüzme havuzu"],
      ["Konum", "Arslanbucak, Kemer ilçe merkezine 4 km"],
    ],
    faqTitle: "Minta Hills’i ilk kez inceleyenlerin soruları",
    faqs: [
      { question: "Minta Hills adı tek bir villayı mı anlatıyor?", answer: "Minta Hills, aynı bahçede yer alan sekiz villadan oluşan tesisin adıdır. Belirtilen 145 m², üç yatak odası ve altı kişilik kapasite bir villaya aittir." },
      { question: "Galerideki balkon manzarasını kendi villamdan da aynı açıyla görür müyüm?", answer: "Sekiz villa aynı iç plana sahiptir; ancak her fotoğraf belirli bir çekim noktasını gösterir. Belirli bir cephe sizin için önemliyse beğendiğiniz kareyi ekibe göndererek hangi villadan çekildiğini sorabilirsiniz." },
      { question: "Haritada Antalya yazıyor. Gezi planında hangi merkezi esas almalıyım?", answer: "Tesis Antalya ilinin Kemer ilçesindedir. Belirtilen 4 km, Arslanbucak’tan Kemer ilçe merkezine olan mesafedir; Antalya Havalimanı için verilen 60 km ayrı bir mesafedir." },
    ],
    availabilityCta: "Tarihlerinize göre müsaitliğe bakın",
    rentalGuideCta: "Villa kiralama ve rezervasyon rehberi",
  },
  en: {
    seoTitle: "Villas in Kemer, Antalya | Inside Minta Hills",
    metaDescription: "Take a closer look at the Minta Hills villas in Arslanbucak, Kemer. Explore the bedroom layout, garden balconies and the journey into Kemer town.",
    heroTitle: "The villas at Minta Hills in Kemer",
    introTitle: "A closer look at one villa",
    intro: "Minta Hills is a collection of eight villas in an orange grove in Arslanbucak. Your party has the inside of a villa to itself, while the pool in the garden is shared with guests from the rest of the property.",
    summaryTitle: "One villa at a glance",
    summaryHeaders: ["Part of your stay", "What to expect"],
    summaryRows: [
      ["Inside one villa", "145 m², three separate bedrooms and an open-plan kitchen and living room"],
      ["Sleeping space", "Two double beds and two singles for up to six guests"],
      ["Bathrooms", "Two bathrooms and three toilets"],
      ["Outdoors", "Three balconies per villa and a pool shared across the property"],
      ["Setting", "Arslanbucak, 4 km from Kemer town centre"],
    ],
    faqTitle: "First impressions of Minta Hills, explained",
    faqs: [
      { question: "Does “Minta Hills” refer to a single villa?", answer: "It is the name of the whole property, with eight villas in one garden setting. The 145 m² of space, three bedrooms and capacity for six all refer to one villa." },
      { question: "Will the view from my balcony match a particular photo?", answer: "The villas share a floor plan, while each photograph shows the view from a particular spot. If a certain outlook matters to you, send the photo to the team and ask which villa it was taken from." },
      { question: "The address says Antalya. Which town should I use to plan an evening out?", answer: "Use Kemer as your local reference point. The villas are in Antalya province, 4 km from Kemer town centre. The separate distance of 60 km refers to Antalya Airport." },
    ],
    availabilityCta: "Check availability for your dates",
    rentalGuideCta: "Villa rental and booking guide",
  },
  de: {
    seoTitle: "Villen in Kemer | Lage und Rundgang bei Minta Hills",
    metaDescription: "Entdecken Sie die Villen von Minta Hills in Arslanbucak bei Kemer. So liegen Schlafzimmer, Balkone und Gemeinschaftspool, und so weit ist es ins Zentrum.",
    heroTitle: "Die Villen von Minta Hills in Kemer",
    introTitle: "Eine Villa im Überblick",
    intro: "Minta Hills besteht aus acht Villen in einem Orangenhain in Arslanbucak. Im Inneren wohnen Sie mit Ihrer Reisegruppe; den Pool im Garten nutzen auch Gäste der anderen Villen.",
    summaryTitle: "Eine Villa in Zahlen",
    summaryHeaders: ["Bereich", "Was Sie vorfinden"],
    summaryRows: [
      ["Wohnraum", "145 m², drei separate Schlafzimmer, offener Wohnbereich mit Küche"],
      ["Schlafplätze", "Zwei Doppelbetten und zwei Einzelbetten für bis zu sechs Gäste"],
      ["Bäder", "Zwei Badezimmer und drei Toiletten"],
      ["Außenbereich", "Drei Balkone je Villa und ein gemeinsamer Pool auf dem Gelände"],
      ["Lage", "Arslanbucak, 4 km vom Zentrum von Kemer entfernt"],
    ],
    faqTitle: "Fragen beim ersten Blick auf Minta Hills",
    faqs: [
      { question: "Bezeichnet Minta Hills eine einzelne Villa?", answer: "Minta Hills ist der Name der gesamten Anlage mit acht Villen im Grünen. Die Angaben von 145 m², drei Schlafzimmern und Platz für sechs Personen beziehen sich jeweils auf eine Villa." },
      { question: "Werde ich von meinem Balkon genau den Ausblick auf einem bestimmten Foto haben?", answer: "Die Villen haben denselben Grundriss. Ein Foto zeigt jedoch immer den Blick von einem bestimmten Standort. Wenn Ihnen eine Ausrichtung besonders gefällt, schicken Sie dem Team das Bild und fragen Sie, von welcher Villa es aufgenommen wurde." },
      { question: "In der Adresse steht Antalya. Welches Zentrum ist für einen Abend in der Stadt gemeint?", answer: "Die Villen liegen in der Provinz Antalya. Das nächstgelegene Zentrum ist Kemer in 4 km Entfernung. Die Angabe von 60 km bezeichnet die Strecke zum Flughafen Antalya." },
    ],
    availabilityCta: "Verfügbarkeit im Buchungskalender prüfen",
    rentalGuideCta: "Leitfaden zur Villenmiete und Buchung",
    availabilityNote: "Der Buchungskalender wird auf Englisch geöffnet.",
  },
  ru: {
    seoTitle: "Виллы в Кемере | Планировка и расположение Minta Hills",
    metaDescription: "Познакомьтесь с виллами Minta Hills в Арсланбуджаке. Посмотрите, как устроены спальни и балконы, где находится бассейн и как далеко до центра Кемера.",
    heroTitle: "Виллы Minta Hills в Кемере",
    introTitle: "Одна вилла в цифрах",
    intro: "Minta Hills — это комплекс из восьми вилл среди апельсиновых деревьев в Арсланбуджаке. Внутри виллы живёте только вы и ваши спутники, а бассейн в саду общий для гостей комплекса.",
    summaryTitle: "Одна вилла в цифрах",
    summaryHeaders: ["Что важно знать", "Как устроена вилла"],
    summaryRows: [
      ["Внутреннее пространство", "145 м², три отдельные спальни и гостиная, объединённая с кухней"],
      ["Спальные места", "Две двуспальные и две односпальные кровати для компании до шести человек"],
      ["Ванные комнаты", "Две ванные комнаты и три туалета"],
      ["На свежем воздухе", "У каждой виллы три балкона, на общей территории один бассейн"],
      ["Расположение", "Арсланбуджак, в 4 км от центра Кемера"],
    ],
    faqTitle: "Что стоит уточнить при первом знакомстве с Minta Hills",
    faqs: [
      { question: "Название Minta Hills относится к одной вилле?", answer: "Это название всего комплекса из восьми вилл в саду. Площадь 145 м², три спальни и вместимость до шести человек указаны для одной виллы." },
      { question: "Будет ли с моего балкона точно такой же вид, как на фотографии?", answer: "Планировка у вилл одинаковая, а каждая фотография снята с определённой точки. Если для вас важен конкретный ракурс, пришлите снимок команде и уточните, с какой виллы он сделан." },
      { question: "В адресе указана Анталья. На какой город ориентироваться при выборе места для ужина?", answer: "Комплекс находится в провинции Анталья. Ближайший городской центр — Кемер, в 4 км. Расстояние 60 км отдельно указано для аэропорта Антальи." },
    ],
    availabilityCta: "Проверить свободные даты",
    rentalGuideCta: "Гид по аренде и бронированию виллы",
  },
};

export const rentalGuideCtaContent: Record<Locale, RentalGuideCtaContent> = {
  tr: {
    eyebrow: "KONAKLAMANIZI PLANLAYIN",
    title: "Kemer’de villa konaklamanızı planlayın",
    description: "Doğru tarihleri seçme, kişi sayısını girme, güncel ödeme koşullarını kontrol etme ve rezervasyon teyidi alma adımlarını inceleyin.",
    linkLabel: "Villa kiralama ve rezervasyon rehberi",
  },
  en: {
    eyebrow: "PLAN YOUR STAY",
    title: "Plan your villa stay in Kemer",
    description: "See how to choose the right dates, enter your party, review the current payment terms and obtain a booking confirmation.",
    linkLabel: "Villa rental and booking guide",
  },
  de: {
    eyebrow: "AUFENTHALT PLANEN",
    title: "Planen Sie Ihren Villenaufenthalt in Kemer",
    description: "Erfahren Sie, wie Sie Reisedaten und Gäste eingeben, die aktuellen Zahlungsbedingungen prüfen und eine Buchungsbestätigung erhalten.",
    linkLabel: "Leitfaden zur Villenmiete und Buchung",
  },
  ru: {
    eyebrow: "СПЛАНИРУЙТЕ ПРОЖИВАНИЕ",
    title: "Спланируйте проживание на вилле в Кемере",
    description: "Узнайте, как выбрать даты, указать состав гостей, проверить актуальные условия оплаты и получить подтверждение бронирования.",
    linkLabel: "Гид по аренде и бронированию виллы",
  },
};

export const rentalLandingContent: Record<Locale, RentalLandingContent> = {
  tr: {
    seoTitle: "Kemer’de Villa Kiralama ve Rezervasyon | Minta Hills",
    metaDescription: "Kemer’de Minta Hills villası kiralamak için tarihlerinizi seçin. Müsaitliği kontrol edin, konaklama toplamını inceleyin ve rezervasyon adımlarını takip edin.",
    eyebrow: "VİLLA KİRALAMA",
    title: "Kemer’de Minta Hills villası nasıl kiralanır?",
    intro: "Giriş ve çıkış tarihlerinizi, yetişkin ve çocuk sayısını belirleyerek başlayın. Uygun bir seçenek bulduğunuzda güncel konaklama toplamını ve o seçeneğe ait ödeme koşullarını rezervasyon ekranında inceleyin.",
    imageAlt: "Minta Hills villaları, bahçe ve ortak yüzme havuzu",
    breadcrumbLabel: "Sayfa yolu", home: "Ana Sayfa", villas: "Villalar", current: "Villa kiralama ve rezervasyon",
    sections: [
      { title: "Önce konaklamanızı doğru tarihlerle arayın", paragraphs: ["Cuma akşamı varıp pazartesi sabahı ayrılacaksanız giriş için cumayı, çıkış için pazartesiyi seçin. Bu seçim üç geceyi kapsar. Yetişkin ve çocuk sayılarını ayrı girin.", "Bir villada en fazla altı kişi konaklayabilir. Daha büyük bir grup için tarihleri, toplam kişi sayısını ve ihtiyaç duyduğunuz villa sayısını tek mesajda tesise iletin."] },
      { title: "Seçeneği bulunca ödeme koşullarını okuyun", paragraphs: ["Ekrandaki tutarın hangi tarihlere, kaç geceye ve kaç misafire ait olduğunu kontrol edin. Konaklama toplamı ile rezervasyon sırasında ödenecek tutarı ayrı değerlendirin. İptal ve tarih değişikliği koşullarında rezervasyon motorundaki güncel bilgiler geçerlidir."] },
      { title: "Seçimden rezervasyon teyidine", paragraphs: ["İletişim bilgilerinizi girmeden önce tarihleri ve misafir sayısını son kez kontrol edin. İşlem tamamlandığında rezervasyon teyidini saklayın. Bir fark görürseniz yeni işlem oluşturmadan önce teyitle birlikte tesise ulaşın."] },
    ],
    faqTitle: "Kiralama sırasında akla gelen sorular",
    faqs: [
      { question: "Gece yarısından sonra varacaksam hangi giriş tarihini seçmeliyim?", answer: "Villayı hangi geceden itibaren kullanmanız gerektiğini düşünün. Gece varıp hemen yerleşmek istiyorsanız saat bilgisini tesise iletin ve giriş gününü seçmeden önce teslim saatini teyit edin." },
      { question: "Çocukları misafir sayısına nasıl ekleyeceğim?", answer: "Arama ekranında yetişkinleri ve çocukları ayrı alanlara girin. Sistem yaş sorarsa çocukların konaklama tarihindeki yaşını yazın ve sonuçtaki kişi dağılımını kontrol edin." },
      { question: "Seçtiğim günlerde villa görünmüyorsa ne yapabilirim?", answer: "Planınız esnekse giriş veya çıkışı bir gün kaydırıp yeniden arayın. Tarihler sabitse tarih, gece, yetişkin ve çocuk sayısıyla birlikte tesise müsaitlik sorun." },
      { question: "Rezervasyon sırasında alınacak tutar toplam bedelden farklıysa neye bakmalıyım?", answer: "İlk ödemenin para birimini, toplamdan ne kadar düşüleceğini ve kalan ödemenin zamanını kontrol edin. Bilgi görünmüyorsa ödeme yapmadan önce tesisten açıklama isteyin." },
      { question: "Tesise mesaj gönderdim. Villam ayrılmış sayılır mı?", answer: "Mesajınızı müsaitlik talebi olarak değerlendirin. Rezervasyonun kesinleşmesi için tarihleri ve konaklamayı gösteren bir rezervasyon teyidi alın." },
    ],
    availabilityCta: "Müsaitliği kontrol et", contactCta: "Tesise ulaşın",
  },
  en: {
    seoTitle: "Rent a Villa in Kemer | Minta Hills Bookings",
    metaDescription: "Planning to rent a Minta Hills villa in Kemer? Check availability for your dates, review the total for your stay and find out how to confirm your booking.",
    eyebrow: "VILLA RENTAL",
    title: "How to rent a Minta Hills villa in Kemer",
    intro: "Start with the nights you plan to stay and the number of adults and children travelling. When you find an available option, review the current total and the payment terms shown in the booking calendar.",
    imageAlt: "Minta Hills villas, garden and shared swimming pool",
    breadcrumbLabel: "Breadcrumb", home: "Home", villas: "Villas", current: "Villa rental and booking",
    sections: [
      { title: "Search for the nights you’ll actually spend here", paragraphs: ["If you arrive on Friday evening and leave on Monday morning, enter Friday as check-in and Monday as check-out. That covers three nights. Enter adults and children separately.", "One villa sleeps up to six. For a larger party, send the team your dates, headcount and the number of villas you need in one enquiry."] },
      { title: "Read the terms for the option you’ve selected", paragraphs: ["Check the dates, nights and guests covered by the amount on screen. Compare the full cost with the amount payable at booking. The current cancellation, payment and date-change terms shown by the booking engine apply."] },
      { title: "From selecting a villa to getting confirmation", paragraphs: ["Before entering your contact details, check the arrival and departure dates and guest count one last time. Keep the booking confirmation. If anything differs, contact the team with that confirmation before making another reservation."] },
    ],
    faqTitle: "Questions that come up when booking",
    faqs: [
      { question: "Which date should I select if I arrive after midnight?", answer: "Think about the first night you need access to the villa. If you want to go straight there after a late arrival, tell the team your expected time and confirm access before choosing the check-in date." },
      { question: "Where should I include children in the search?", answer: "Use the separate fields for adults and children. If the calendar asks for ages, enter each child’s age at the time of the stay and check the party shown in the result." },
      { question: "What if no villa appears for my chosen dates?", answer: "If your plans are flexible, move arrival or departure by a day. Otherwise, send the dates, number of nights and party details to Minta Hills." },
      { question: "What should I check if the amount due now differs from the total?", answer: "Check the currency, how much of the total the first payment covers and when the balance is due. Ask the team before paying if anything is unclear." },
      { question: "I’ve sent an enquiry. Is the villa booked?", answer: "Treat your message as a request for availability. Obtain a confirmation showing your dates and reserved accommodation before considering the booking complete." },
    ],
    availabilityCta: "Check availability", contactCta: "Contact the team",
  },
  de: {
    seoTitle: "Villa in Kemer mieten und buchen | Minta Hills",
    metaDescription: "Prüfen Sie freie Reisetermine bei Minta Hills in Kemer. Lesen Sie, wie Sie den Gesamtpreis und die Zahlungsbedingungen prüfen und Ihre Villa buchen.",
    eyebrow: "VILLA MIETEN",
    title: "Eine Villa bei Minta Hills in Kemer mieten",
    intro: "Legen Sie zuerst die Reisedaten sowie die Zahl der Erwachsenen und Kinder fest. Prüfen Sie anschließend den aktuellen Gesamtbetrag und die Zahlungsbedingungen im englischsprachigen Buchungskalender.",
    imageAlt: "Minta Hills Villen, Garten und gemeinsamer Pool",
    breadcrumbLabel: "Brotkrümelnavigation", home: "Startseite", villas: "Villen", current: "Villa mieten und buchen",
    sections: [
      { title: "Die richtigen Übernachtungen auswählen", paragraphs: ["Bei einer Anreise am Freitagabend und Abreise am Montagmorgen wählen Sie Freitag als Anreise und Montag als Abreise. Das ergibt drei Übernachtungen. Tragen Sie Erwachsene und Kinder getrennt ein.", "Eine Villa bietet Platz für bis zu sechs Personen. Für größere Gruppen teilen Sie dem Team Reisedaten, Personenzahl und die gewünschte Zahl der Villen mit."] },
      { title: "Den Gesamtbetrag und die Zahlungstermine prüfen", paragraphs: ["Vergleichen Sie Reisedaten, Nächte und Gästezahl mit dem Angebot. Prüfen Sie Gesamtpreis und den bei der Buchung fälligen Betrag getrennt. Es gelten die aktuellen Zahlungs-, Stornierungs- und Umbuchungsbedingungen des Buchungssystems."] },
      { title: "Vom gewählten Angebot zur Buchungsbestätigung", paragraphs: ["Kontrollieren Sie Anreise, Abreise und Gästezahl vor Eingabe Ihrer Kontaktdaten. Bewahren Sie die Buchungsbestätigung auf und wenden Sie sich bei Abweichungen damit an das Team, bevor Sie erneut buchen."] },
    ],
    faqTitle: "Fragen während der Buchung",
    faqs: [
      { question: "Welchen Anreisetag wähle ich bei einer Ankunft nach Mitternacht?", answer: "Entscheidend ist, ab welcher Nacht Sie Zugang zur Villa brauchen. Teilen Sie dem Team Ihre Ankunftszeit mit und klären Sie die Übergabe, bevor Sie den Anreisetag auswählen." },
      { question: "Wo trage ich mitreisende Kinder ein?", answer: "Nutzen Sie die getrennten Felder für Erwachsene und Kinder. Falls das System nach dem Alter fragt, geben Sie das Alter zum Reisezeitpunkt an." },
      { question: "Was kann ich tun, wenn für meinen Zeitraum keine Villa angezeigt wird?", answer: "Bei flexiblen Plänen verschieben Sie An- oder Abreise um einen Tag. Andernfalls senden Sie Reisedaten, Nächte und Belegung über die deutsche Kontaktseite." },
      { question: "Worauf achte ich, wenn die erste Zahlung vom Gesamtbetrag abweicht?", answer: "Prüfen Sie Zahlungswährung, Anteil der ersten Zahlung und Termin der Restzahlung. Fragen Sie vor der Zahlung nach, wenn etwas unklar bleibt." },
      { question: "Ich habe meine Reisedaten geschickt. Ist die Villa damit reserviert?", answer: "Ihre Nachricht ist zunächst eine Anfrage. Erst eine Bestätigung mit Reisedaten und Unterkunft macht die Reservierung verbindlich." },
    ],
    availabilityCta: "Verfügbarkeit prüfen", availabilityNote: "Der Buchungskalender wird auf Englisch geöffnet.", contactCta: "Team kontaktieren",
  },
  ru: {
    seoTitle: "Аренда и бронирование виллы в Кемере | Minta Hills",
    metaDescription: "Проверьте свободные даты в Minta Hills в Кемере. Узнайте, как посмотреть стоимость проживания, уточнить условия оплаты и получить подтверждение бронирования.",
    eyebrow: "АРЕНДА ВИЛЛЫ",
    title: "Как арендовать виллу Minta Hills в Кемере",
    intro: "Сначала укажите даты заезда и выезда, количество взрослых и детей. Когда найдёте вариант, проверьте актуальную полную стоимость и условия оплаты в системе бронирования.",
    imageAlt: "Виллы Minta Hills, сад и общий бассейн",
    breadcrumbLabel: "Навигационная цепочка", home: "Главная", villas: "Виллы", current: "Аренда и бронирование",
    sections: [
      { title: "Укажите даты с учётом всех ночей поездки", paragraphs: ["Если вы приезжаете вечером в пятницу, а уезжаете утром в понедельник, укажите пятницу как день заезда и понедельник как день выезда. Получится три ночи. Взрослых и детей укажите отдельно.", "Одна вилла рассчитана максимум на шесть человек. Для большой компании сообщите команде даты, число гостей и необходимое количество вилл."] },
      { title: "Сверьте стоимость и условия оплаты", paragraphs: ["Проверьте даты, количество ночей и гостей. Смотрите отдельно полную стоимость и сумму к оплате при бронировании. Действуют актуальные условия оплаты, отмены и переноса дат, указанные в системе бронирования."] },
      { title: "От выбора виллы до подтверждения брони", paragraphs: ["Перед вводом контактных данных ещё раз проверьте даты и число гостей. Сохраните подтверждение. Если в нём есть расхождения, обратитесь с ним к команде до оформления новой брони."] },
    ],
    faqTitle: "Вопросы, которые возникают при бронировании",
    faqs: [
      { question: "Какую дату заезда выбрать, если мы приезжаем после полуночи?", answer: "Ориентируйтесь на первую ночь, с которой вам нужна вилла. Сообщите команде время прибытия и уточните доступ до выбора даты заезда." },
      { question: "Как указать детей в заявке?", answer: "Заполните отдельные поля для взрослых и детей. Если система запрашивает возраст, укажите возраст каждого ребёнка на момент поездки." },
      { question: "Что делать, если на нужные даты ничего не нашлось?", answer: "Если даты гибкие, сдвиньте заезд или выезд на день. В противном случае отправьте команде даты, количество ночей и состав гостей." },
      { question: "Сумма к оплате сейчас отличается от полной стоимости. Что проверить?", answer: "Уточните валюту, долю первого платежа и срок оплаты остатка. Если информации недостаточно, попросите разъяснение до оплаты." },
      { question: "Мы отправили запрос с датами. Вилла уже забронирована?", answer: "Такое сообщение — запрос о наличии мест. Получите подтверждение с датами и указанием забронированного размещения." },
    ],
    availabilityCta: "Проверить свободные даты", contactCta: "Связаться с командой",
  },
};

export type {
  FaqItem,
  VillaOverviewContent,
  RentalLandingContent,
  RentalGuideCtaContent,
};
