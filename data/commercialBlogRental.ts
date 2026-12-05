import type { BlogLocale } from "@/data/blog";

type RentalBlogContent = {
  seoTitle: string;
  metaDescription: string;
  title: string;
  excerpt: string;
  imageAlt: string;
  intro: string;
  sections: readonly {
    title: string;
    paragraphs: readonly string[];
  }[];
  faqTitle: string;
  faqs: readonly {
    question: string;
    answer: string;
    answerLink?: {
      label: string;
      href: "/contact";
    };
  }[];
  villasLink: string;
  contactLink: string;
  calendarNote?: string;
};

export const commercialBlogRental: Record<
  BlogLocale,
  RentalBlogContent
> = {
  tr: {
    seoTitle: "Kemer’de Villa Kiralama ve Rezervasyon | Minta Hills",
    metaDescription: "Kemer’de Minta Hills villası kiralamak için tarihlerinizi seçin. Müsaitliği kontrol edin, konaklama toplamını inceleyin ve rezervasyon adımlarını takip edin.",
    title: "Kemer’de Minta Hills villası nasıl kiralanır?",
    excerpt: "Tarihlerinizi ve kişi sayısını doğru seçin; güncel ödeme koşullarını inceleyerek rezervasyon teyidine kadar olan adımları takip edin.",
    imageAlt: "Minta Hills villaları, bahçe ve ortak yüzme havuzu",
    intro: "Minta Hills’te villa kiralamaya, giriş ve çıkış tarihlerinizi ve kaç kişi geleceğinizi belirleyerek başlayın. Tarihlerim için müsaitliği kontrol et. Takvimde uygun bir seçenek bulduğunuzda konaklama toplamını ve o seçeneğe ait ödeme koşullarını inceleyebilirsiniz.",
    sections: [
      {
        title: "Önce konaklamanızı doğru tarihlerle arayın",
        paragraphs: [
          "Örneğin cuma akşamı varıp pazartesi sabahı ayrılacaksanız giriş için cumayı, çıkış için pazartesiyi seçin. Bu seçim üç geceyi kapsar. Ardından yetişkin ve çocuk sayılarını ayrı girin. Tarihleri veya kişi sayısını değiştirirseniz yeni aramanın sonucunu esas alın.",
          "Birden fazla ailenin planını bir araya getiriyorsanız önce kimlerin aynı gün giriş ve çıkış yapacağını netleştirin. Bir villada en fazla altı kişi konaklayabilir. Daha büyük bir grup için giriş ve çıkış günlerini, toplam kişi sayısını ve kaç villaya ihtiyaç duyduğunuzu tek mesajda tesise iletebilirsiniz.",
        ],
      },
      {
        title: "Seçeneği bulunca ödeme koşullarını okuyun",
        paragraphs: [
          "Ekrandaki tutarın hangi tarihlere, kaç geceye ve kaç misafire ait olduğuna bakın. Sonra konaklama toplamı ile rezervasyon sırasında ödenecek tutarı ayrı ayrı kontrol edin. Ödemenin bir kısmı daha sonra alınacaksa kalan tutarın ne zaman ödeneceğini öğrenin. Planda değişiklik ihtimali varsa iptal veya tarih değişikliği koşullarını işlemi tamamlamadan önce okuyun.",
        ],
      },
      {
        title: "Seçimden rezervasyon teyidine",
        paragraphs: [
          "Ad ve iletişim bilgilerinizi girmeden önce seçtiğiniz tarihleri son kez kontrol edin. İşlem tamamlandığında rezervasyon teyidini saklayın. Tarihlerde veya misafir sayısında bir fark görürseniz tekrar rezervasyon oluşturmadan önce mevcut teyitle birlikte tesise ulaşın.",
        ],
      },
    ],
    faqTitle: "Kiralama sırasında akla gelen sorular",
    faqs: [
      {
        question: "Gece yarısından sonra varacaksam hangi giriş tarihini seçmeliyim?",
        answer: "Villayı hangi geceden itibaren kullanmanız gerektiğini düşünün. Cumayı cumartesiye bağlayan gece varıp hemen yerleşmek istiyorsanız saat bilgisini tesise iletin. Giriş gününü seçmeden önce o saatte teslim alabileceğinizi teyit edin.",
      },
      {
        question: "Çocukları misafir sayısına nasıl ekleyeceğim?",
        answer: "Arama ekranında yetişkinleri ve çocukları kendi alanlarına girin. Sistem yaş sorarsa çocukların konaklama tarihindeki yaşını yazın. Sonuçtaki kişi dağılımını kontrol ederek devam edin.",
      },
      {
        question: "Seçtiğim günlerde villa görünmüyorsa ne yapabilirim?",
        answer: "Seyahat planınız esnekse giriş veya çıkışı bir gün kaydırıp yeniden arayın. Tarihler sabitse tesise tarihlerinizi gönderin. Örneğin “12–15 Mayıs, üç gece, dört yetişkin ve bir çocuk için müsaitlik var mı?” diye sorabilirsiniz.",
        answerLink: {
          label: "tesise tarihlerinizi gönderin",
          href: "/contact",
        },
      },
      {
        question: "Rezervasyon sırasında alınacak tutar toplam bedelden farklıysa neye bakmalıyım?",
        answer: "İlk ödemenin hangi para biriminde alınacağını, toplamdan ne kadar düşüleceğini ve kalan ödemenin zamanını kontrol edin. Bir bilgi görünmüyorsa ödemeden önce seçtiğiniz tarih ve seçeneği belirterek tesisten açıklama isteyin.",
      },
      {
        question: "Tesise mesaj gönderdim. Villam ayrılmış sayılır mı?",
        answer: "Mesajınızı müsaitlik talebi olarak değerlendirin. Rezervasyonunuzu kesinleşmiş saymak için seçtiğiniz tarihleri ve konaklamayı gösteren bir rezervasyon teyidi alın.",
      },
    ],
    villasLink: "Villa planını ve donanımı inceleyin",
    contactLink: "Tesisle iletişime geçin",
  },
  en: {
    seoTitle: "Rent a Villa in Kemer | Minta Hills Bookings",
    metaDescription: "Planning to rent a Minta Hills villa in Kemer? Check availability for your dates, review the total for your stay and find out how to confirm your booking.",
    title: "How to rent a Minta Hills villa in Kemer",
    excerpt: "Choose the right dates and party size, review the current payment terms and follow the steps through to booking confirmation.",
    imageAlt: "Minta Hills villas, garden and shared swimming pool",
    intro: "Start with the nights you plan to stay and the number of people travelling. Check availability for my dates. Once you find an available villa, review the total for your stay and the payment terms attached to that option.",
    sections: [
      {
        title: "Search for the nights you’ll actually spend here",
        paragraphs: [
          "If you arrive on Friday evening and leave on Monday morning, enter Friday as check-in and Monday as check-out. That covers three nights. Enter adults and children separately. If you change the dates or the number of guests, use the result of the new search when comparing options.",
          "Coordinating a trip for several families? Work out who arrives and leaves on the same days before you search. One villa sleeps up to six. For a larger party, send the team your travel dates, headcount and the number of villas you need in one enquiry.",
        ],
      },
      {
        title: "Read the terms for the option you’ve selected",
        paragraphs: [
          "Check the dates, nights and guests covered by the amount on screen. Then look at the full cost of the stay and the amount payable at the time of booking. If there is a balance to pay later, check when it falls due. If your plans may change, read the cancellation and date-change conditions before you go any further.",
        ],
      },
      {
        title: "From selecting a villa to getting confirmation",
        paragraphs: [
          "Before entering your contact details, check the arrival and departure dates one last time. Keep your booking confirmation when you finish. If it shows a different date or guest count, contact the team with that confirmation before making another reservation.",
        ],
      },
    ],
    faqTitle: "Questions that come up when booking",
    faqs: [
      {
        question: "Which date should I select if I arrive after midnight?",
        answer: "Think about the first night you need access to the villa. If you land in the early hours of Saturday and want to go straight there, tell the team your expected arrival time. Confirm when you can get in before choosing the check-in date.",
      },
      {
        question: "Where should I include children in the search?",
        answer: "Use the separate fields for adults and children. If the calendar asks for ages, enter each child’s age at the time of the stay. Check the party shown in the result before continuing.",
      },
      {
        question: "What if no villa appears for my chosen dates?",
        answer: "If your plans are flexible, try moving arrival or departure by a day. Otherwise, send your dates to Minta Hills. For example, ask whether a villa is available from 12 to 15 May for three nights for four adults and one child.",
        answerLink: {
          label: "send your dates to Minta Hills",
          href: "/contact",
        },
      },
      {
        question: "What should I check if the amount due now differs from the total?",
        answer: "Check the currency, how much of the total the first payment covers and when the balance is due. If anything is unclear, ask about the particular dates and option before paying.",
      },
      {
        question: "I’ve sent an enquiry. Is the villa booked?",
        answer: "Treat your message as a request for availability. Before making plans that depend on the booking, obtain a confirmation showing your dates and the accommodation reserved for you.",
      },
    ],
    villasLink: "Explore the villa layout and facilities",
    contactLink: "Contact the property",
  },
  de: {
    seoTitle: "Villa in Kemer mieten und buchen | Minta Hills",
    metaDescription: "Prüfen Sie freie Reisetermine bei Minta Hills in Kemer. Lesen Sie, wie Sie den Gesamtpreis und die Zahlungsbedingungen prüfen und Ihre Villa buchen.",
    title: "Eine Villa bei Minta Hills in Kemer mieten",
    excerpt: "Wählen Sie Reisedaten und Gästezahl, prüfen Sie die aktuellen Zahlungsbedingungen und folgen Sie den Schritten bis zur Buchungsbestätigung.",
    imageAlt: "Minta Hills Villen, Garten und gemeinsamer Pool",
    intro: "Legen Sie zuerst fest, in welchen Nächten Sie bleiben und wie viele Personen mitreisen. Verfügbarkeit prüfen – Buchungskalender auf Englisch. Sobald Sie eine freie Villa gefunden haben, können Sie den Gesamtbetrag für Ihren Aufenthalt und die Zahlungsbedingungen des Angebots prüfen.",
    sections: [
      {
        title: "Die richtigen Übernachtungen auswählen",
        paragraphs: [
          "Wenn Sie am Freitagabend anreisen und am Montagmorgen abreisen, wählen Sie Freitag als Anreisetag und Montag als Abreisetag. Das ergibt drei Übernachtungen. Tragen Sie Erwachsene und Kinder getrennt ein. Ändert sich der Zeitraum oder die Gästezahl, führen Sie die Suche mit den neuen Angaben erneut durch.",
          "Reisen mehrere Familien gemeinsam, klären Sie vorab, wer an denselben Tagen an- und abreist. Eine Villa bietet Platz für bis zu sechs Personen. Für eine größere Reisegruppe können Sie dem Team die Reisedaten, die Personenzahl und die gewünschte Anzahl an Villen zusammen mitteilen.",
        ],
      },
      {
        title: "Den Gesamtbetrag und die Zahlungstermine prüfen",
        paragraphs: [
          "Vergleichen Sie die Reisedaten, die Zahl der Nächte und die Gästezahl mit den Angaben im Angebot. Schauen Sie dann auf den Gesamtpreis und auf den Betrag, der bei der Buchung fällig wird. Bleibt ein Restbetrag, klären Sie dessen Fälligkeit. Falls sich Ihre Reisepläne noch ändern könnten, lesen Sie vor dem Abschluss die Bedingungen für Stornierungen und Umbuchungen.",
        ],
      },
      {
        title: "Vom gewählten Angebot zur Buchungsbestätigung",
        paragraphs: [
          "Kontrollieren Sie An- und Abreise noch einmal, bevor Sie Ihre Kontaktdaten eingeben. Bewahren Sie die Buchungsbestätigung auf. Weichen die Reisedaten oder die Gästezahl darin von Ihrer Auswahl ab, wenden Sie sich mit dieser Bestätigung an das Team, bevor Sie erneut buchen.",
        ],
      },
    ],
    faqTitle: "Fragen während der Buchung",
    faqs: [
      {
        question: "Welchen Anreisetag wähle ich bei einer Ankunft nach Mitternacht?",
        answer: "Entscheidend ist, ab welcher Nacht Sie Zugang zur Villa brauchen. Landen Sie etwa in der Nacht von Freitag auf Samstag und möchten direkt einziehen, teilen Sie dem Team Ihre Ankunftszeit mit. Klären Sie die Schlüsselübergabe, bevor Sie den Anreisetag auswählen.",
      },
      {
        question: "Wo trage ich mitreisende Kinder ein?",
        answer: "Nutzen Sie die getrennten Felder für Erwachsene und Kinder. Falls das System nach dem Alter fragt, geben Sie das Alter zum Reisezeitpunkt an. Kontrollieren Sie anschließend die angezeigte Belegung.",
      },
      {
        question: "Was kann ich tun, wenn für meinen Zeitraum keine Villa angezeigt wird?",
        answer: "Bei flexiblen Plänen können Sie An- oder Abreise um einen Tag verschieben und erneut suchen. Stehen die Daten fest, fragen Sie über die deutsche Kontaktseite an. Nennen Sie etwa den 12. bis 15. Mai, drei Nächte, vier Erwachsene und ein Kind.",
        answerLink: {
          label: "fragen Sie über die deutsche Kontaktseite an",
          href: "/contact",
        },
      },
      {
        question: "Worauf achte ich, wenn die erste Zahlung vom Gesamtbetrag abweicht?",
        answer: "Prüfen Sie die Zahlungswährung, den Anteil der ersten Zahlung am Gesamtpreis und den Termin der Restzahlung. Bleibt eine Frage offen, nennen Sie dem Team vor der Zahlung das gewählte Angebot und Ihre Daten.",
      },
      {
        question: "Ich habe meine Reisedaten geschickt. Ist die Villa damit reserviert?",
        answer: "Ihre Nachricht ist zunächst eine Anfrage. Lassen Sie sich die Reservierung mit den Reisedaten und der gebuchten Unterkunft bestätigen, bevor Sie fest mit der Villa planen.",
      },
    ],
    villasLink: "Grundriss und Ausstattung der Villa ansehen",
    contactLink: "Team kontaktieren",
    calendarNote: "Der Buchungskalender wird auf Englisch geöffnet.",
  },
  ru: {
    seoTitle: "Аренда и бронирование виллы в Кемере | Minta Hills",
    metaDescription: "Проверьте свободные даты в Minta Hills в Кемере. Узнайте, как посмотреть стоимость проживания, уточнить условия оплаты и получить подтверждение бронирования.",
    title: "Как арендовать виллу Minta Hills в Кемере",
    excerpt: "Выберите даты и состав гостей, проверьте актуальные условия оплаты и пройдите все шаги до подтверждения бронирования.",
    imageAlt: "Виллы Minta Hills, сад и общий бассейн",
    intro: "Сначала определите, в какие ночи вы хотите остановиться на вилле и сколько гостей приедет. Проверить свободные даты. Когда найдёте подходящий вариант, посмотрите полную стоимость проживания и условия оплаты именно для него.",
    sections: [
      {
        title: "Укажите даты с учётом всех ночей поездки",
        paragraphs: [
          "Если вы приезжаете вечером в пятницу, а уезжаете утром в понедельник, укажите пятницу как день заезда и понедельник как день выезда. Получится три ночи. Взрослых и детей укажите отдельно. Если даты или состав гостей изменятся, повторите поиск с новыми данными.",
          "Если едут несколько семей, сначала уточните, у кого совпадают даты заезда и выезда. Одна вилла рассчитана максимум на шесть человек. Если компания больше, сообщите команде даты поездки, общее количество гостей и сколько вилл вам потребуется.",
        ],
      },
      {
        title: "Сверьте стоимость и условия оплаты",
        paragraphs: [
          "Проверьте, за какие даты, сколько ночей и какое число гостей рассчитана сумма на экране. Посмотрите отдельно стоимость всего проживания и сумму к оплате при бронировании. Если часть суммы нужно внести позднее, уточните срок. Когда планы ещё могут измениться, заранее ознакомьтесь с условиями отмены и переноса дат.",
        ],
      },
      {
        title: "От выбора виллы до подтверждения брони",
        paragraphs: [
          "Перед вводом контактных данных ещё раз проверьте даты заезда и выезда. По завершении бронирования сохраните подтверждение. Если в нём другие даты или количество гостей, обратитесь к команде с этим подтверждением, прежде чем оформлять ещё одну бронь.",
        ],
      },
    ],
    faqTitle: "Вопросы, которые возникают при бронировании",
    faqs: [
      {
        question: "Какую дату заезда выбрать, если мы приезжаем после полуночи?",
        answer: "Ориентируйтесь на первую ночь, с которой вам нужна вилла. Если вы прилетаете в ночь с пятницы на субботу и хотите заселиться сразу, сообщите команде время прибытия. До выбора даты уточните, когда можно будет попасть на виллу.",
      },
      {
        question: "Как указать детей в заявке?",
        answer: "Заполните отдельные поля для взрослых и детей. Если система запрашивает возраст, укажите, сколько лет будет каждому ребёнку во время поездки. Перед продолжением проверьте состав гостей в результате поиска.",
      },
      {
        question: "Что делать, если на нужные даты ничего не нашлось?",
        answer: "Если даты гибкие, сдвиньте заезд или выезд на день и повторите поиск. Если даты уже определены, напишите команде Minta Hills. Например, уточните, есть ли свободная вилла с 12 по 15 мая на три ночи для четырёх взрослых и одного ребёнка.",
        answerLink: {
          label: "напишите команде Minta Hills",
          href: "/contact",
        },
      },
      {
        question: "Сумма к оплате сейчас отличается от полной стоимости. Что проверить?",
        answer: "Уточните валюту, какую часть общей стоимости покрывает первый платёж и в какой срок вносится остаток. Если этой информации нет, до оплаты укажите команде даты и выбранный вариант и попросите разъяснить условия.",
      },
      {
        question: "Мы отправили запрос с датами. Вилла уже забронирована?",
        answer: "Такое сообщение — запрос о наличии мест. Прежде чем считать бронь оформленной, получите подтверждение с датами и указанием, какая вилла или категория размещения для вас забронирована.",
      },
    ],
    villasLink: "Посмотреть планировку и оснащение виллы",
    contactLink: "Связаться с командой",
  },
};

export type { RentalBlogContent };
