import type { BlogLocale } from "@/data/blog";

type VillaBlogContent = {
  seoTitle: string;
  metaDescription: string;
  title: string;
  excerpt: string;
  imageAlt: string;
  intro: string;
  summaryTitle: string;
  summaryHeaders: readonly [string, string];
  summaryRows: readonly (readonly [string, string])[];
  sections: readonly {
    title: string;
    paragraphs: readonly string[];
    link?: "gallery" | "map";
    linkLabel?: string;
  }[];
  faqTitle: string;
  faqs: readonly {
    question: string;
    answer: string;
  }[];
  availabilityCta: string;
  calendarNote?: string;
};

export const commercialBlogVilla: Record<
  BlogLocale,
  VillaBlogContent
> = {
  tr: {
    seoTitle: "Kemer’de Minta Hills Villaları | Yerleşim ve Konum",
    metaDescription: "Kemer’in Arslanbucak Mahallesi’ndeki Minta Hills villalarını keşfedin. Oda düzenini, bahçeye açılan balkonları ve Kemer merkezine uzaklığı inceleyin.",
    title: "Kemer’de Minta Hills villaları",
    excerpt: "Bir villanın oda düzenini, balkonlarını, ortak havuzunu ve Kemer çevresindeki konumunu yakından inceleyin.",
    imageAlt: "Minta Hills villa cephesi, balkonları ve bahçesi",
    intro: "Minta Hills’te sabahı villanın balkonunda geçirip akşam yemeği için Kemer merkezine inebilirsiniz. Sekiz villa, Antalya’nın Kemer ilçesinde, Arslanbucak’taki bir portakal bahçesinde yer alır. Villanın içi size ve birlikte geldiğiniz kişilere ayrılır. Bahçedeki havuzda ise tesisin diğer misafirleriyle karşılaşırsınız. Burada kalmayı düşünürken en iyi başlangıç, bir villanın içinde neler olduğunu ve kapıdan çıktığınızda sizi nasıl bir çevrenin beklediğini birlikte görmektir.",
    summaryTitle: "Bir villaya yakından bakın",
    summaryHeaders: ["İncelediğiniz alan", "Minta Hills’te karşılığı"],
    summaryRows: [
      ["Bir villa", "145 m², üç ayrı yatak odası, açık mutfak ve salon"],
      ["Gece düzeni", "İki çift kişilik ve iki tek kişilik yatakta en fazla altı misafir"],
      ["Dış mekân", "Her villada üç balkon, tesiste ortak yüzme havuzu"],
      ["Konum", "Arslanbucak, Kemer ilçe merkezine 4 km"],
    ],
    sections: [
      {
        title: "Üç yatak odasını grubunuza göre düşünün",
        paragraphs: [
          "İki çift ve ayrı yatak isteyen iki arkadaş birlikte seyahat ediyorsanız dört yatakla altı kişi yerleşebilirsiniz. Herkes ayrı yatmak istiyorsa aynı kapasite bilgisi grubunuz için farklı anlam taşır. Altı ayrı yatağa ihtiyacınız varsa planı bu ayrıntıyla değerlendirin. Oturma alanı salonda kalır, üç yatak odası da günün sonunda ayrı ayrı kullanılabilir.",
          "İki banyo ve üç tuvalet özellikle sabah hep birlikte geziye çıkarken işinize yarar. Gününüz farklı saatlerde başlıyorsa erken kalkanlar mutfağa geçebilir, diğerleri yatak odalarında kalabilir. Villayı paylaşacağınız kişilerle oda fotoğraflarına birlikte bakmak, yalnız kişi sayısı üzerinden karar vermekten daha açıklayıcıdır.",
        ],
      },
      {
        title: "Kahvaltıdan akşam yemeğine villada yaşam",
        paragraphs: [
          "Açık mutfak salona bağlanır. Biriniz kahve hazırlarken diğerleri sofrada oturabilir. Filtre kahve makinesi, buzdolabı, ocak ve fırın, sabah kahvaltısından akşam yemeğine kadar kendi düzeninizi kurmanıza yardımcı olur. Bir akşam Kemer’de yemek yemeyi, ertesi akşam alışverişinizi getirip villada birlikte pişirmeyi seçebilirsiniz.",
          "Bahçeye bakan balkonlar, aynı villayı paylaşırken gün içinde ayrı köşelere çekilme olanağı verir. Bulaşık ve çamaşır makinesi de özellikle çocuklarla yolculuk ediyorsanız veya az eşyayla gelmek istiyorsanız günlük planınızı kolaylaştırır.",
        ],
      },
      {
        title: "Villadan havuz başına geçtiğinizde",
        paragraphs: [
          "Yüzmek için tesisteki ortak havuza geçersiniz. Havuz başı fotoğrafları sekiz villanın paylaştığı alanı gösterir. Yazın havuz kullanıma açık kalır, su ısıtması kapalıdır. Isıtmanın çalıştığı dönemde bu hizmet konaklama fiyatına dahildir. Yaz sıcağında villaya döndüğünüzde her odada klima, kışın ise içeride yerden ısıtma bulunur.",
        ],
      },
      {
        title: "Fotoğraflarda hangi ayrıntılara bakmalı?",
        paragraphs: [
          "Önce galerideki geniş dış çekimlere bakın. Havuzun ve villaların birbirine göre yerini bu karelerde görebilirsiniz. Ardından balkon fotoğraflarına geçin. Açık havada otururken bahçeyi hangi açıdan gördüğünüzü düşünün. İç mekân karelerinde mutfakla salonu aynı görüntüde arayın. Böylece yemek hazırlayan biriyle salondaki diğer kişilerin alanı nasıl paylaşacağını gözünüzde canlandırabilirsiniz.",
        ],
        link: "gallery",
        linkLabel: "Fotoğraf galerisini açın",
      },
      {
        title: "Kemer’de gününüzü nerede geçirmek istersiniz?",
        paragraphs: [
          "Günün büyük kısmını villada geçirmek istiyorsanız sabah kahvaltısını hazırlayıp balkona çıkabilir, yüzmek için bahçedeki havuza geçebilirsiniz. Öğle yemeğinde yeniden kendi mutfağınızı kullanabilirsiniz. Bu düzende havlu, yiyecek ve gün içinde ihtiyaç duyacağınız eşyalar villada elinizin altında kalır.",
          "Gezmek ağırlıktaysa başlangıç noktanız Arslanbucak. Kemer ilçe merkezi 4 km, Phaselis Antik Kenti 12 km ve Antalya Havalimanı 60 km uzaklıkta. Minta Hills denize sıfır olmadığı için plaj gününüzde gidiş ve dönüşü ayrıca planlayın. Tesisin tam yerini konum haritasında açarak kendi plajınızı veya akşam gitmek istediğiniz yeri işaretleyebilirsiniz.",
        ],
        link: "map",
        linkLabel: "Konum haritasını açın",
      },
    ],
    faqTitle: "Minta Hills’i ilk kez inceleyenlerin soruları",
    faqs: [
      {
        question: "Minta Hills adı tek bir villayı mı anlatıyor?",
        answer: "Minta Hills, aynı bahçede yer alan sekiz villadan oluşan tesisin adıdır. Belirtilen 145 m², üç yatak odası ve altı kişilik kapasite bir villaya aittir.",
      },
      {
        question: "Galerideki balkon manzarasını kendi villamdan da aynı açıyla görür müyüm?",
        answer: "Sekiz villa aynı iç plana sahiptir. Galerideki bir dış çekim belirli bir bakış açısını gösterir. Belirli bir cephe sizin için önemliyse beğendiğiniz kareyi tesis ekibine gösterip hangi villadan çekildiğini sorabilirsiniz.",
      },
      {
        question: "Haritada Antalya yazıyor. Gezi planında hangi merkezi esas almalıyım?",
        answer: "Tesis Antalya ilinin Kemer ilçesinde yer alır. Belirtilen 4 km, Arslanbucak’tan Kemer ilçe merkezine olan mesafedir. Antalya Havalimanı için verilen 60 km ayrı bir mesafedir.",
      },
    ],
    availabilityCta: "Villanın planı ve konumu grubunuza uyuyorsa tarihlerinize göre müsaitliğe bakın.",
  },
  en: {
    seoTitle: "Villas in Kemer, Antalya | Inside Minta Hills",
    metaDescription: "Take a closer look at the Minta Hills villas in Arslanbucak, Kemer. Explore the bedroom layout, garden balconies and the journey into Kemer town.",
    title: "The villas at Minta Hills in Kemer",
    excerpt: "Take a closer look at one villa’s layout, balconies, shared pool and setting around Kemer.",
    imageAlt: "Minta Hills villa exterior, balconies and garden",
    intro: "You can spend the morning on your balcony and head into Kemer for dinner. Minta Hills is a collection of eight villas in an orange grove in Arslanbucak, in the Kemer district of Antalya. Your party has the inside of a villa to itself. Around the pool you’ll meet guests from the rest of the property. To picture a stay here, start with the space behind your own front door, then look at where you’ll spend the rest of the day.",
    summaryTitle: "A closer look at one villa",
    summaryHeaders: ["Part of your stay", "What to expect"],
    summaryRows: [
      ["Inside one villa", "145 m², three separate bedrooms and an open-plan kitchen and living room"],
      ["Sleeping space", "Two double beds and two singles for up to six guests"],
      ["Outdoors", "Three balconies per villa and a pool shared across the property"],
      ["Setting", "Arslanbucak, 4 km from Kemer town centre"],
    ],
    sections: [
      {
        title: "How would your group use the three bedrooms?",
        paragraphs: [
          "Two couples and two friends who each want their own bed can sleep in the bedrooms and leave the living room free. If everyone wants a separate bed, the numbers work differently. There are four beds in total, so a party of six would need to share the two doubles. A look at the bedroom photos together is a good way to settle who sleeps where.",
          "Two bathrooms and three toilets come in handy when everyone is getting ready for the same outing. If you keep different hours, an early riser can go through to the kitchen while the others stay in their rooms.",
        ],
      },
      {
        title: "From the first coffee to dinner at the villa",
        paragraphs: [
          "The open kitchen leads into the living room. You can put the filter coffee on while someone else sets the table and still carry on your conversation. With a fridge, hob and oven, it’s just as easy to bring groceries back for dinner as it is to head into Kemer for an evening meal.",
          "Three balconies give people staying together a choice of where to sit outdoors. There’s also a dishwasher for clearing up after a meal and a washing machine if you’d like to pack light or wash the children’s clothes during the stay.",
        ],
      },
      {
        title: "From your front door to the pool",
        paragraphs: [
          "The pool in the garden is shared by guests of all eight villas. It stays open in summer, when the water heating is switched off. When the heating is running, it’s included in the accommodation price. Back indoors, each room has air conditioning for summer, and underfloor heating warms the villa in winter.",
        ],
      },
      {
        title: "What to look for in the photos",
        paragraphs: [
          "Start with the wide shots in the gallery to see how the pool sits among the villas. Next, look at a balcony photo to get a sense of the garden from a seat outdoors. In the interior photos, look for the kitchen and living room in the same frame. It helps you picture whether someone preparing lunch will still feel part of what’s happening at the table.",
        ],
        link: "gallery",
        linkLabel: "Open the photo gallery",
      },
      {
        title: "A day in the garden or a day out from Kemer?",
        paragraphs: [
          "If you’re planning a day at the villa, you can make breakfast, take your coffee outside and head down to the shared pool. Come back for lunch whenever you like. Children’s changes of clothes, snacks and anything else you might need are close at hand.",
          "For a day out, start your route in Arslanbucak. Kemer town centre is 4 km away, the ancient city of Phaselis is 12 km away and Antalya Airport is 60 km from the property. Minta Hills is inland. For a day by the sea, pick a beach and plan the journey both ways. Open the property map to see where your chosen stops are in relation to the villas.",
        ],
        link: "map",
        linkLabel: "Open the property map",
      },
    ],
    faqTitle: "First impressions of Minta Hills, explained",
    faqs: [
      {
        question: "Does “Minta Hills” refer to a single villa?",
        answer: "It’s the name of the whole property, with eight villas in one garden setting. The 145 m² of space, three bedrooms and capacity for six all refer to one villa.",
      },
      {
        question: "Will the view from my balcony match a particular photo?",
        answer: "The villas share a floor plan, while each photograph shows the view from a particular spot. If a certain outlook matters to you, send the photo to the team and ask which villa it was taken from.",
      },
      {
        question: "The address says Antalya. Which town should I use to plan an evening out?",
        answer: "Use Kemer as your local reference point. The villas are in Antalya province, 4 km from Kemer town centre. The separate distance of 60 km refers to Antalya Airport.",
      },
    ],
    availabilityCta: "If the setting and layout suit your group, check availability for your dates.",
  },
  de: {
    seoTitle: "Villen in Kemer | Lage und Rundgang bei Minta Hills",
    metaDescription: "Entdecken Sie die Villen von Minta Hills in Arslanbucak bei Kemer. So liegen Schlafzimmer, Balkone und Gemeinschaftspool, und so weit ist es ins Zentrum.",
    title: "Die Villen von Minta Hills in Kemer",
    excerpt: "Sehen Sie sich Grundriss, Balkone, Gemeinschaftspool und die Lage einer Villa bei Kemer genauer an.",
    imageAlt: "Minta Hills Villa mit Balkonen und Garten",
    intro: "Morgens einen Kaffee auf dem eigenen Balkon trinken, abends zum Essen nach Kemer fahren: Bei Minta Hills lässt sich beides gut verbinden. Die acht Villen liegen in einem Orangenhain in Arslanbucak im Bezirk Kemer, Provinz Antalya. Im Inneren der Villa wohnen Sie mit Ihrer Reisegruppe. Am Pool im Garten treffen Sie auch Gäste der anderen Villen. Für einen ersten Eindruck lohnt sich ein Blick auf den Grundriss und auf die Umgebung vor der Haustür.",
    summaryTitle: "Eine Villa im Überblick",
    summaryHeaders: ["Bereich", "Was Sie vorfinden"],
    summaryRows: [
      ["Wohnraum", "145 m², drei separate Schlafzimmer, offener Wohnbereich mit Küche"],
      ["Schlafplätze", "Zwei Doppelbetten und zwei Einzelbetten für bis zu sechs Gäste"],
      ["Außenbereich", "Drei Balkone je Villa und ein gemeinsamer Pool auf dem Gelände"],
      ["Lage", "Arslanbucak, 4 km vom Zentrum von Kemer entfernt"],
    ],
    sections: [
      {
        title: "Wie teilen Sie die drei Schlafzimmer auf?",
        paragraphs: [
          "Zwei Paare und zwei weitere Personen, die jeweils ein eigenes Bett wünschen, kommen mit den vier Betten gut zurecht. Der Wohnraum bleibt dann auch nachts frei. Falls alle sechs Personen einzeln schlafen möchten, lohnt es sich, die Bettenaufteilung schon vor der Reise miteinander zu besprechen. Die Bilder der Schlafzimmer sind dafür ein guter Ausgangspunkt.",
          "Zwei Badezimmer und drei Toiletten sind besonders praktisch, wenn alle morgens gleichzeitig zu einem Ausflug aufbrechen. Wer früher aufsteht, kann in der Küche das Frühstück vorbereiten, während die anderen noch in ihren Zimmern bleiben.",
        ],
      },
      {
        title: "Vom ersten Kaffee bis zum Abendessen",
        paragraphs: [
          "Küche und Wohnzimmer gehen ineinander über. Während der Kaffee durchläuft oder jemand das Mittagessen vorbereitet, bleibt man mit den anderen am Tisch im Gespräch. Kühlschrank, Kochfeld und Backofen machen es leicht, nach einem Abend im Restaurant am nächsten Tag wieder gemeinsam in der Villa zu kochen.",
          "Die drei Balkone bieten auch einer größeren Reisegruppe verschiedene Sitzplätze im Freien. Nach dem Essen übernimmt der Geschirrspüler den Abwasch. Wer mit Kindern oder wenig Gepäck reist, kann die Waschmaschine in der Villa nutzen.",
        ],
      },
      {
        title: "Der Weg von der Villa zum Pool",
        paragraphs: [
          "Der Pool im Garten steht den Gästen aller acht Villen zur Verfügung. Im Sommer bleibt er geöffnet, die Wasserheizung ist dann ausgeschaltet. Während der Heizperiode ist die Poolheizung im Übernachtungspreis enthalten. In der Villa selbst sind im Sommer alle Zimmer klimatisiert. Im Winter sorgt die Fußbodenheizung für Wärme.",
        ],
      },
      {
        title: "Woran Sie sich beim Rundgang durch die Galerie orientieren können",
        paragraphs: [
          "Auf den Außenaufnahmen in der Fotogalerie erkennen Sie zuerst, wie der Pool zwischen den Villen liegt. Schauen Sie sich anschließend den Garten aus der Perspektive eines Balkons an. Für den Innenraum ist ein Bild aufschlussreich, das Küche und Wohnzimmer zusammen zeigt. So lässt sich abschätzen, wie sich Kochen, Essen und Zusammensitzen für Ihre Gruppe anfühlen würden.",
        ],
        link: "gallery",
        linkLabel: "Fotogalerie öffnen",
      },
      {
        title: "Ein Tag im Garten oder ein Ausflug ab Arslanbucak?",
        paragraphs: [
          "Für einen ruhigen Tag können Sie auf dem Balkon frühstücken, anschließend zum Pool gehen und mittags in Ihrer Küche etwas zubereiten. Wechselkleidung für die Kinder, Getränke und Proviant bleiben in der Villa in Reichweite.",
          "Für einen Ausflug liegt das Zentrum von Kemer 4 km entfernt. Bis zur antiken Stadt Phaselis sind es 12 km, zum Flughafen Antalya 60 km. Die Anlage liegt im Landesinneren. Wenn Sie einen Strandtag planen, sehen Sie sich auch den Hin- und Rückweg an. Auf der Karte mit dem Standort der Anlage können Sie den gewünschten Strand oder Ihr Restaurant zum Abendessen einordnen.",
        ],
        link: "map",
        linkLabel: "Standortkarte öffnen",
      },
    ],
    faqTitle: "Fragen beim ersten Blick auf Minta Hills",
    faqs: [
      {
        question: "Bezeichnet Minta Hills eine einzelne Villa?",
        answer: "Minta Hills ist der Name der gesamten Anlage mit acht Villen im Grünen. Die Angaben von 145 m², drei Schlafzimmern und Platz für sechs Personen beziehen sich jeweils auf eine Villa.",
      },
      {
        question: "Werde ich von meinem Balkon genau den Ausblick auf einem bestimmten Foto haben?",
        answer: "Die Villen haben denselben Grundriss. Ein Foto zeigt allerdings immer den Blick von einem bestimmten Standort aus. Wenn Ihnen eine Ausrichtung besonders gefällt, schicken Sie dem Team das Bild und fragen Sie, von welcher Villa es aufgenommen wurde.",
      },
      {
        question: "In der Adresse steht Antalya. Welches Zentrum ist für einen Abend in der Stadt gemeint?",
        answer: "Die Villen liegen in der Provinz Antalya. Das nächstgelegene hier angegebene Ortszentrum ist Kemer in 4 km Entfernung. Die Angabe von 60 km bezeichnet die Strecke zum Flughafen Antalya.",
      },
    ],
    availabilityCta: "Passen Lage und Grundriss zu Ihren Plänen? Verfügbarkeit im englischsprachigen Buchungskalender prüfen.",
    calendarNote: "Der Buchungskalender wird auf Englisch geöffnet.",
  },
  ru: {
    seoTitle: "Виллы в Кемере | Планировка и расположение Minta Hills",
    metaDescription: "Познакомьтесь с виллами Minta Hills в Арсланбуджаке. Посмотрите, как устроены спальни и балконы, где находится бассейн и как далеко до центра Кемера.",
    title: "Виллы Minta Hills в Кемере",
    excerpt: "Посмотрите планировку, балконы, общий бассейн и расположение одной виллы рядом с Кемером.",
    imageAlt: "Вилла Minta Hills с балконами и садом",
    intro: "Утро можно провести с чашкой кофе на своём балконе, а вечером отправиться ужинать в Кемер. Восемь вилл Minta Hills стоят среди апельсиновых деревьев в Арсланбуджаке, в районе Кемера провинции Анталья. Внутри виллы живёте только вы и ваши спутники. У бассейна в саду можно встретить гостей соседних вилл. Чтобы представить себе отдых, посмотрите сначала, как устроена одна вилла, а затем — что находится вокруг неё.",
    summaryTitle: "Одна вилла в цифрах",
    summaryHeaders: ["Что важно знать", "Как устроена вилла"],
    summaryRows: [
      ["Внутреннее пространство", "145 м², три отдельные спальни и гостиная, объединённая с кухней"],
      ["Спальные места", "Две двуспальные и две односпальные кровати для компании до шести человек"],
      ["На свежем воздухе", "У каждой виллы три балкона, на общей территории один бассейн"],
      ["Расположение", "Арсланбуджак, в 4 км от центра Кемера"],
    ],
    sections: [
      {
        title: "Как распределить три спальни между гостями?",
        paragraphs: [
          "Если едут две пары и двое друзей, которым нужны отдельные кровати, все шестеро разместятся в спальнях. Гостиная останется свободной. Если же каждый из шести гостей хочет спать на своей кровати, учтите, что кроватей всего четыре. По фотографиям спален удобно заранее обсудить, кому какое место подойдёт.",
          "Две ванные комнаты и три туалета особенно удобны утром, когда всей компании нужно одновременно собраться на экскурсию. Если вы встаёте в разное время, тот, кто проснулся первым, может приготовить завтрак на кухне, пока остальные ещё в своих комнатах.",
        ],
      },
      {
        title: "От утреннего кофе до ужина на вилле",
        paragraphs: [
          "Кухня открывается в гостиную. Пока варится кофе или кто-то готовит обед, можно разговаривать с теми, кто уже сидит за столом. В холодильнике удобно оставить продукты на завтрак, а плитой и духовкой можно воспользоваться в тот вечер, когда захочется поужинать на вилле после прогулки по Кемеру.",
          "Три балкона позволяют выбрать разные уголки для отдыха даже большой компании. После ужина пригодится посудомоечная машина, а в поездке с детьми или небольшим багажом — стиральная машина на вилле.",
        ],
      },
      {
        title: "Из виллы к бассейну в саду",
        paragraphs: [
          "Бассейн в саду общий для гостей всех восьми вилл. Летом он открыт, подогрев воды в это время выключен. В период, когда подогрев работает, он входит в стоимость проживания. Внутри виллы летом можно включить кондиционер в каждой комнате, а зимой помещения обогревают тёплые полы.",
        ],
      },
      {
        title: "На что обратить внимание в фотогалерее",
        paragraphs: [
          "Сначала откройте общие планы территории в фотогалерее. На них видно, как расположены бассейн и соседние виллы. Затем посмотрите, как выглядит сад с балкона. Среди фотографий интерьера найдите кадр, где одновременно видны кухня и гостиная. Так легче понять, удобно ли будет готовить и общаться с теми, кто отдыхает за столом.",
        ],
        link: "gallery",
        linkLabel: "Открыть фотогалерею",
      },
      {
        title: "День в саду или поездка из Кемера?",
        paragraphs: [
          "Если хочется провести день на вилле, можно позавтракать на балконе, спуститься к бассейну и вернуться на обед на свою кухню. Напитки, перекус и сменная одежда для детей останутся под рукой.",
          "Для выездного дня отправной точкой будет Арсланбуджак. До центра Кемера 4 км, до древнего города Фаселис 12 км, до аэропорта Антальи 60 км. Комплекс расположен в стороне от моря. Выберите пляж и заранее продумайте дорогу туда и обратно. На карте с расположением вилл можно также посмотреть, где находится ресторан, в котором вы хотите поужинать.",
        ],
        link: "map",
        linkLabel: "Открыть карту комплекса",
      },
    ],
    faqTitle: "Что стоит уточнить при первом знакомстве с Minta Hills",
    faqs: [
      {
        question: "Название Minta Hills относится к одной вилле?",
        answer: "Это название всего комплекса из восьми вилл в саду. Площадь 145 м², три спальни и вместимость до шести человек указаны для одной виллы.",
      },
      {
        question: "Будет ли с моего балкона точно такой же вид, как на понравившейся фотографии?",
        answer: "Планировка у вилл одинаковая, а на фотографии вид снят с определённой точки. Если для вас важен конкретный ракурс, пришлите снимок команде Minta Hills и уточните, с какой виллы он сделан.",
      },
      {
        question: "В адресе указана Анталья. На какой город ориентироваться при выборе места для ужина?",
        answer: "Комплекс находится в провинции Анталья. До ближайшего из указанных городских центров, центра Кемера, — 4 км. Расстояние 60 км указано отдельно для аэропорта Антальи.",
      },
    ],
    availabilityCta: "Если расположение и планировка вам подходят, проверьте свободные даты.",
  },
};

export type { VillaBlogContent };
