import type { BlogLocale } from "@/data/blog";

export type CommercialBlogInline = {
  text: string;
  href?: string;
};

export type CommercialBlogTextBlock = {
  type: "h2" | "h3" | "h4" | "h5" | "p" | "link";
  text?: string;
  href?: string;
  segments?: readonly CommercialBlogInline[];
};

export type CommercialBlogTableBlock = {
  type: "table";
  headers: readonly string[];
  rows: readonly (readonly string[])[];
};

export type CommercialBlogBlock =
  | CommercialBlogTextBlock
  | CommercialBlogTableBlock;

export type CommercialBlogAction = {
  type: "link";
  text: string;
  href: string;
};

export type VillaBlogContent = {
  seoTitle: string;
  metaDescription: string;
  title: string;
  excerpt: string;
  imageAlt: string;
  intro: string;
  primaryAction: CommercialBlogAction;
  blocks: readonly CommercialBlogBlock[];
  faqTitle: string;
faqs: readonly {
  question: string;
  answer: string;
  answerSegments?: readonly CommercialBlogInline[];
}[];
  closingTitle: string;
  closingParagraphs: readonly string[];
  closingLinks?: readonly CommercialBlogAction[];
  closingAction: CommercialBlogAction;
};

export const commercialBlogVilla = {
  "tr": {
    "seoTitle": "Kemer Villa Seçenekleri ve Aile Konaklaması – Minta Hills",
    "metaDescription": "Kemer Arslanbucak’ta üç yatak odalı Minta Hills villalarını keşfedin. Altı kişilik yerleşimi, bahçeyi ve ulaşımı inceleyin, tarihleriniz için müsaitliğe bakın.",
    "imageAlt": "Minta Hills villa cephesi, balkonları ve bahçesi",
    "title": "Kemer Villa Seçenekleri ve Minta Hills’te Ailece Konaklama",
    "excerpt": "Kemer Arslanbucak’ta üç yatak odalı Minta Hills villalarını keşfedin. Altı kişilik yerleşimi, bahçeyi ve ulaşımı inceleyin, tarihleriniz için müsaitliğe bakın.",
    "intro": "Kemer villa seçeneklerini incelerken önce birlikte nasıl bir gün geçirmek istediğinizi düşünün. Sabah biriniz kahve hazırlarken çocuklar hâlâ uyuyacak mı? Denize gitmek için hep birlikte mi çıkacaksınız, yoksa bazı günleri bahçede mi geçireceksiniz? Minta Hills, Türkiye’nin Antalya iline bağlı Kemer’de, Arslanbucak Mahallesi’nde sekiz villadan oluşuyor. Her villada üç yatak odası, açık mutfak ve altı kişiye kadar konaklama alanı var. Burayı seçmenin en güzel gerekçesi, aynı evde kalırken herkesin kendi tatil saatini belirleyebilmesi.",
    "primaryAction": {
      "type": "link",
      "text": "Müsaitliği kontrol et",
      "href": "https://minta-hills-kemer.rezervasyonal.com/?language=tr"
    },
    "blocks": [
      {
        "type": "h2",
        "text": "Kemer’de villa tatili size uygun mu?"
      },
      {
        "type": "p",
        "text": "Sabah kahvaltısının saatine siz karar vermek istiyorsanız villada konaklamak güzel bir başlangıç. Evden erkenden çıkacak iki kişi mutfakta kendine bir şeyler hazırlayabilir. Geç kalkanlar aynı masayı öğlene doğru kurabilir. Akşam yemeği için dışarı çıkmaya karar verdiğinizde de gününüzü önceden seçilmiş bir öğüne göre düzenlemeniz gerekmez. Özellikle farklı yaşlardan insanların bir arada olduğu tatillerde bu küçük serbestlik, herkesin gün boyunca ne kadar rahat edeceğini belirler."
      },
      {
        "type": "p",
        "text": "Kemer’deki villalar arasında seçim yaparken haritada iki ayrı noktaya bakın. Biri evin kapısı, diğeri her gün gitmek isteyeceğiniz yer. Minta Hills’in adresi Arslanbucak Mahallesi, 282. Sokak, No. 10. Tesis Kemer ilçe merkezine yaklaşık dört kilometre mesafe bildiriyor. Kahvaltıyı bahçe tarafında yapıp öğleden sonra merkeze inmek isteyen biri için bu anlamlı bir konum. Kapıdan çıkar çıkmaz kumsala basmak sizin için vazgeçilmezse, kıyıya günlük ulaşımı kararınızın başında değerlendirin."
      },
      {
        "type": "p",
        "text": "Bir villanın büyüklüğü kadar yatakların dağılımı da önemli. Altı kişilik iki arkadaş grubu aynı sayıyı verebilir, fakat birbirinden farklı uyku düzenlerine ihtiyaç duyabilir. Kemer’de villa konaklamasını karşılaştırırken önce herkesin nerede yatacağını düşünün. Sonra yemek yiyeceğiniz yere, duş sayısına ve dışarı çıkmadan vakit geçirebileceğiniz alanlara bakın. Fotoğraflar bu sırayla incelendiğinde bir evin güzel görünmesinin dışında sizin için neden uygun olduğu da ortaya çıkar."
      },
      {
        "type": "h2",
        "text": "Minta Hills villalarının içinde nasıl bir düzen var?"
      },
      {
        "type": "p",
        "text": "Bir Minta Hills villası 145 metrekare kullanım alanına sahip. Sekiz villa da aynı plana göre düzenlenmiş. Oturma alanı açık mutfakla birleşiyor, üç yatak odası ise birbirinden bağımsız. Evin içinde iki banyo ve üç tuvalet bulunuyor. Üç balkon, günün farklı saatlerinde dışarıda oturmayı sevenlere seçenek veriyor. Salonda sohbet sürerken yatak odasına çekilebilmek akşamları kıymetli. Tek eve yerleşiyorsunuz ama herkesin aynı saatte uyuması gerekmiyor."
      },
      {
        "type": "h3",
        "text": "Altı kişi aynı eve nasıl yerleşir?"
      },
      {
        "type": "p",
        "text": "Yatak düzeni iki çift kişilik ve iki tek kişilik yataktan oluşuyor. Örneğin büyükanne ve büyükbaba bir çift kişilik yatağı, ebeveynler diğerini, iki kardeş de tek kişilik yatakları kullanabilir. Dört yetişkin arkadaşın her biri ayrı yatak istediğinde de aynı düzen işe yarayabilir. Herkesin ayrı oda istediği bir yolculukta ise evde üç yatak odası olduğunu dikkate alın. Bu ayrımı konaklama kararını birlikte verecek kişilerle paylaşmak sonradan oda değiştirmenin önüne geçer."
      },
      {
        "type": "p",
        "text": "Ortak bir geziye iki aile katılıyorsa her çocuğun yaşı ve uyku alışkanlığı da önemli. Biri erken uyurken diğeri anne babasıyla oturmak isteyebilir. Geceleri odaya girip çıkacak yetişkinleri, gündüz uyuyan çocukları ve sabah ilk kalkan kişiyi birlikte düşünün. Bebek yatağı gibi belirleyici bir ihtiyacınız varsa müsaitlik talebinize bunu ekleyin. Böylece yalnızca bir villanın boş olup olmadığını değil, sizin ailenizin o evde nasıl yerleşeceğini de öğrenirsiniz."
      },
      {
        "type": "h3",
        "text": "Mutfak ve banyo düzeni günlük yaşamı nasıl etkiler?"
      },
      {
        "type": "p",
        "text": "Uzun bir plaj gününün ardından herkesin sırayla duş aldığı zamanı düşünün. İki banyo bu hazırlığı paylaşmaya imkân verir. Evde üç tuvalet bulunması da birinin duş aldığı sırada diğerlerinin günlük düzenini kolaylaştırır. Banyolarda saç kurutma makinesi, evde ütü ve ütü masası bulunur. Akşam için masayı ayırttıysanız tüm hazırlığı son yarım saate bırakmak yerine biriniz yemek öncesi meyve hazırlarken diğerleri dönüşümlü hazırlanabilir."
      },
      {
        "type": "p",
        "text": "Açık mutfakta fırın, mikrodalga, elektrikli ocak, buzdolabı ve bulaşık makinesi bulunuyor. Filtre kahve makinesi, çay makinesi ve su ısıtıcısı da var. İlk gün için uzun bir alışveriş listesine ihtiyacınız yok. Kahvaltıda ne içtiğinizi, çocukların sabah ilk olarak ne yediğini ve yoldan dönerken kolayca hazırlayabileceğiniz bir öğünü düşünmek yeterli. Ertesi gün Kemer’de yemek isterseniz dolapta tüketemeyeceğiniz kadar malzeme kalmaz."
      },
      {
        "type": "link",
        "text": "Villa planını ve donanımı incele",
        "href": "/tr/villalar"
      },
      {
        "type": "h2",
        "text": "Kemer aile villaları arasında seçim yaparken"
      },
      {
        "type": "p",
        "text": "Çocuklu bir aile için iyi bir villa, yetişkinlerin dinlenebildiği kadar çocukların alıştıkları düzeni sürdürebildiği bir evdir. Bir gün denizden erken dönmek istediğinizde yemek hazırlayabileceğiniz bir mutfağın olması işinizi kolaylaştırır. Bir çocuk uyurken diğerinin oturma alanında resim yapabilmesi de en az oda sayısı kadar değerlidir. Minta Hills’te ailece villa konaklamasını değerlendirirken evin bu iki bölümünü, yani ortak alanı ve kapısı kapanan odaları birlikte düşünün."
      },
      {
        "type": "h3",
        "text": "Küçük çocuklarla ilk akşam"
      },
      {
        "type": "p",
        "text": "Uçak veya araba yolculuğunun ardından ilk akşamı boş bırakmak rahatlatıcı olabilir. Önce çocukların uyuyacağı yeri hazırlayın, suyu ve ertesi sabah kullanacağınız kahvaltılıkları yerleştirin. Sonra balkonları ve bahçeye açılan kapıları bir yetişkinle birlikte tanıyın. Çocuğunuzun yaşına göre merdiven, eşik veya balkon düzeni kararınızı etkiliyorsa bunlara ait güncel bir fotoğraf isteyin. Evde kullanacağınız özel ekipmanı sormak için en doğru zaman yolculuğa çıkmadan öncedir."
      },
      {
        "type": "p",
        "text": "Yanınıza alacağınız oyuncakları da evin kullanımına göre seçebilirsiniz. Ortak masada tamamlanacak bir yapboz birkaç güne yayılabilir. Çocuklardan biri resmini bitirirken bir yetişkin akşam yemeğini aynı alanda hazırlayabilir. Dışarıda yapılacak bir etkinliği kaçırma kaygısı olmadan evde kalabilmek aile tatilinin güzel taraflarından biri. Bir sonraki gün herkes erken kalkarsa aynı esneklik bu kez Phaselis’e gitmek için zaman kazandırır."
      },
      {
        "type": "h3",
        "text": "Üç kuşak birlikte geliyorsanız"
      },
      {
        "type": "p",
        "text": "Birlikte seyahat eden büyükanne ve büyükbabalar için güzel bir manzara kadar oturup dinlenme imkânı da önem taşır. Gününüzü planlarken herkesin aynı gezinin tamamına katılması gerektiğini düşünmeyin. Sabah birlikte kahvaltı edip öğleden sonra ayrı programlar yapabilirsiniz. Bir kısmınız merkezde oyalanırken diğerleri eve dönüp balkonda dinlenebilir. Akşama tek bir buluşma saati koymak, grubu sürekli telefondan takip etme ihtiyacını azaltır."
      },
      {
        "type": "p",
        "text": "Hareket kolaylığı konusunda belirli bir ihtiyacı olan misafirler için en yararlı bilgiler somuttur. Araçtan indikten sonra girişe kadar basamak var mı? Kullanılacak yatak odasıyla banyo aynı katta mı? Duş alanına giriş nasıl? Bunlardan hangisi sizin için belirleyiciyse ekibimize o soruyu iletin. Aynı şekilde katlanır bebek arabasının evin girişinden salona nasıl taşınacağını öğrenmek de tek başına bir genişlik ölçüsünden daha açıklayıcı olabilir."
      },
      {
        "type": "h2",
        "text": "Bahçede, balkonda ve havuz başında bir gün"
      },
      {
        "type": "p",
        "text": "Minta Hills, Beydağları manzaralı bir portakal bahçesinde yer alıyor. Tesise ait alan yaklaşık yirmi bin metrekare. Sabah yürüyüşe çıkmak isteyen biri için güne başlamak kapıdan çıkmak kadar kolay. Balkonda kalmayı tercih edenler kahvelerini alıp dağlara dönen ışığı seyredebilir. Fotoğraf çekmeyi seviyorsanız aynı manzaraya sabah ve akşam bir daha bakın. Ön plandaki ağaçlarla arkadaki dağların renkleri arasındaki fark, aynı yerden iki ayrı kare verir."
      },
      {
        "type": "p",
        "text": "Tesisin yüzme havuzu yaz ayları için tanıtılıyor. Havuza girmeyi planladığınız gün ile sahile ayırdığınız gün birbirinden farklı geçebilir. Havuz başında kısa bir moladan sonra eve dönüp yemek hazırlamak kolaydır. Sahile çıktığınızda ise havlu, su ve dönüş yolunu birlikte düşünürsünüz. Yüzme imkânı seyahatinizin temel nedeni ise özellikle yaz dışındaki tarihler için kullanım takvimini ekibimizden öğrenin. Bahçedeki havuzu gösteren fotoğrafları incelerken villanın kendi iç alanının nerede başlayıp bittiğini de görebilirsiniz."
      },
      {
        "type": "p",
        "text": "Tesiste bir kafeterya da bulunuyor. Evde hazırlayacağınız kahvaltıyla dışarıda yiyeceğiniz akşam yemeği arasına kısa bir mola koymak isterseniz güncel servis saatlerini sorun. Bir öğünü özellikle burada geçirmek isteyenler o gün sunulan seçenekleri öğrenebilir. Küçük çocukların erken acıktığı bir gezide mutfağa birkaç pratik yiyecek ayırmak da işe yarar. Böylece bütün grubun yemeğe hazır olmasını beklemeden balkonda kısa bir öğle arası verebilirsiniz."
      },
      {
        "type": "h2",
        "text": "Antalya Kemer’de konum ve ulaşım"
      },
      {
        "type": "p",
        "text": "Antalya kelimesi bazen şehir merkezini, bazen de bütün ili anlatmak için kullanılıyor. Minta Hills’in bulunduğu yer Antalya ilinin Kemer ilçesi. Navigasyonunuza yalnızca Antalya yazdığınızda farklı bir noktaya yönelmeniz mümkün. Yola çıkarken tesis adını Arslanbucak Mahallesi ile birlikte arayın ve sonuçtaki sokak numarasını kontrol edin. Ayrı araçlarla gelenlere aynı harita bağlantısını göndermek özellikle ilk akşam herkesin aynı kapıda buluşmasını kolaylaştırır."
      },
      {
        "type": "p",
        "text": "Tesisin paylaştığı yaklaşık mesafeler Antalya Havalimanı için altmış, Kemer merkezi için dört, Phaselis Antik Kenti için on iki kilometre. Bu sayılar nerede kalacağınıza karar verirken anlamlıdır. Yola çıkış saatinizi belirlerken ise uçuş, bagaj teslimi, yol trafiği ve varsa aracınızı teslim alacağınız noktayı ayrıca düşünün. Geç saatte inecekseniz ilk kahvaltının alışverişini ne zaman yapabileceğinizi ve giriş düzenini önceden konuşmak işe yarar."
      },
      {
        "type": "h3",
        "text": "Araçla veya araçsız gelirken"
      },
      {
        "type": "p",
        "text": "Kendi aracınızla geliyorsanız bir gün içinde birkaç durak birleştirmek isteyebilirsiniz. Sabah Phaselis’e gidip dönüşte alışveriş yapmak böyle bir plan. Sahile gidilecek gün ise önce kullanacağınız kıyı noktasını seçin. En yakın görünen nokta, küçük çocuklarla eşyaları taşıma açısından en rahat seçenek olmayabilir. Aracınız için park düzeni veya eşya indirme yeri konusunda özel bir ihtiyacınız varsa bunu yolculuktan önce ekibimize sorun."
      },
      {
        "type": "p",
        "text": "Araçsız konaklama düşünenler için en önemli karar dönüş yoludur. Sabah merkezden bir araç bulmakla akşam aynı güzergâhtan eve dönmek aynı koşulları taşımayabilir. Gitmek istediğiniz sahili veya restoranı belirledikten sonra oraya ulaşım ve geri dönüş seçeneklerini aynı anda araştırın. Grubun bir kısmı erkenden dönecekse iki ayrı yolculuğun bütçesini hesaba katın. Villanın konumu böylece haritadaki tek bir noktadan çıkıp gerçek günlük planınızın parçası olur."
      },
      {
        "type": "p",
        "text": "Minta Hills’in 07-3022 numaralı konut izin belgesi tesisin iletişim sayfasında da belirtiliyor."
      },
      {
        "type": "link",
        "text": "Haritada konumu ve yol tarifini aç",
        "href": "/tr/iletisim"
      },
      {
        "type": "h2",
        "text": "Kemer’de villadan çıkacağınız günler"
      },
      {
        "type": "h3",
        "text": "Phaselis’te antik limanların izinde"
      },
      {
        "type": "p",
        "text": "Phaselis’i özel kılan ayrıntılardan biri üç limanlı bir kent olması. Ören yerinde yürürken antik caddenin limanlar arasında nasıl uzandığına ve su kemerinin kente nasıl su taşıdığına bakabilirsiniz. Çocuklarla giderseniz her kalıntının adını öğrenmeye çalışmak yerine basit bir soru sorun. Denizden gelen bir tüccar yükünü şehrin içine hangi yoldan götürmüş olabilir? Yol üzerinde gördüğünüz taşlar bu küçük keşfi herkesin katılabildiği bir oyuna dönüştürür."
      },
      {
        "type": "p",
        "segments": [
          {
            "text": "Phaselis gezisini tek başına bir sabah programı olarak düşünmek de mümkün. Çıkmadan önce "
          },
          {
            "text": "ören yerinin güncel ziyaret bilgilerine",
            "href": "https://muze.gov.tr/muze-detay?distId=PHS&sectionId=PHS01"
          },
          {
            "text": " bakın, dönüş saatini grubunuzdaki en yavaş yürüyen kişiye göre belirleyin. Öğleden sonrayı boş bırakırsanız geziden döndüğünüzde bir kısmınız dinlenirken diğerleri yemek hazırlayabilir. Akşam yemeğinde telefondaki yüzlerce kareyi açmak yerine herkesin gün içinden seçtiği tek fotoğrafa bakmak daha güzel bir sohbet başlatır."
          }
        ]
      },
      {
        "type": "h3",
        "text": "Merkez, dağ manzarası ve Çıralı"
      },
      {
        "type": "p",
        "text": "Kemer merkezine gideceğiniz günü uzun bir geziye dönüştürmeniz gerekmez. Bazıları bir kahve içip çevreyi izlemek isterken bazıları sahile uğramayı veya alışveriş yapmayı tercih edebilir. Ayrılırken haritada kolay bulunan tek bir buluşma noktası seçin. Akşam yemeğini dışarıda yemeye karar verirseniz dönüşünüzü ona göre düzenleyin. Eve erken dönmek isterseniz de açık mutfak ve balkonlar birlikte vakit geçirebileceğiniz bir alternatif sunar."
      },
      {
        "type": "p",
        "text": "Daha uzak bir gezi düşünüyorsanız tesisin verdiği yaklaşık mesafe Olympos Teleferik için on sekiz, Çıralı Yanartaş için otuz beş kilometre. Bu iki yeri aynı güne sıkıştırmadan önce neleri görmek istediğinizi konuşun. Dağ manzarası için hava ve işletme koşullarına, Çıralı için dönüş rotasına bakın. Tatilinizin yalnızca birkaç günü varsa tek bir geziye yeterli zaman ayırmak kalan günlerde evin ve bahçenin tadını çıkarmanızı kolaylaştırır."
      },
      {
        "type": "h2",
        "text": "Kısa ve uzun konaklamalar için iki ayrı plan"
      },
      {
        "type": "h3",
        "text": "Bir hafta sonuna neler sığar?"
      },
      {
        "type": "p",
        "text": "İki gecelik bir kaçamakta eve yerleşerek geçirdiğiniz ilk saat değerlidir. Çantaları açtıktan sonra çekmecelere her şeyi yerleştirmek yerine ertesi gün kullanacaklarınızı ayırın. Akşam yemeğini evde mi dışarıda mı yiyeceğinize o anda karar verin. Cumartesi sabahı balkon kahvaltısını uzatmak istiyorsanız uzun geziyi bir başka ziyarete bırakabilirsiniz. Güne erken başlamak hoşunuza gidiyorsa Phaselis’te geçireceğiniz bir sabahın ardından öğleden sonra villada dinlenmek dengeli bir seçenek."
      },
      {
        "type": "p",
        "text": "Kısa konaklamayı en çok zorlaştıran şey son sabaha fazla plan yüklemek. Çıkış saatinizi ve anahtar teslimini önceden öğrenirseniz son kahvenize ne kadar zaman ayırabileceğinizi de bilirsiniz. Dönüş yolunda bir yerde durmak istiyorsanız bagajla ne yapacağınızı hesaba katın. Tek bir iyi planlanmış akşam ve aceleye gelmeyen bir sabah, iki günlük bir Kemer seyahatinden akılda kalan en güzel anlar olabilir."
      },
      {
        "type": "h3",
        "text": "Bir hafta aynı villada kalırsanız"
      },
      {
        "type": "p",
        "text": "İlk alışverişinizi hafta boyunca evde yapacağınız öğünlere göre bölün. Her akşam aynı masada yemek zorunda değilsiniz. Bir akşam fırında sebze hazırlayın, başka bir akşam Kemer merkezde yeni bir yer deneyin. Bulaşık ve çamaşır makinesi günlük işlerinizi kolaylaştırır. Bavula yedi günün her biri için ayrı kıyafet koymak yerine konaklamanın ortasında bir yıkama günü ayırabilirsiniz. Evin sunduğu imkân böylece daha hafif bir bavula dönüşür."
      },
      {
        "type": "p",
        "text": "Bir haftalık tatilde herkesin seçtiği bir etkinliğe yer açmayı deneyin. Bir çocuk havuz başında kalmak, bir yetişkin eski kentte daha uzun yürümek, bir diğeri sabah balkonda kitap okumak isteyebilir. Birlikte kalmanın rahatlığı, herkesin bütün gün aynı şeyi yapması gerekmemesinde saklı. Hangi akşam sofrayı birlikte kuracağınızı en baştan kararlaştırırsanız günün geri kalanını ayrı geçirdiğinizde bile paylaşacağınız belirli bir zaman kalır."
      },
      {
        "type": "h2",
        "text": "Fotoğraflarla size uygun villayı değerlendirin"
      },
      {
        "type": "p",
        "text": "Galeride ilk olarak genel görünümü açın. Villaların bahçe, havuz ve birbirleriyle ilişkisini bu karelerden okumak daha kolay. Ardından tek bir evin içinde ilerler gibi salona, mutfağa, yatak odalarına ve balkona bakın. Fotoğrafta gördüğünüz masanın sizin kahvaltı alışkanlığınıza, oturma alanının ise birlikte geçireceğiniz akşamlara nasıl uyacağını düşünün. Aynı evi arkadaşınızla inceliyorsanız en çok ilgilendiğiniz iki kareyi birbirinize göndermek beklentilerinizi anlamak için iyi bir başlangıçtır."
      },
      {
        "type": "p",
        "text": "Belirli bir manzara, gün ışığının yönü veya banyo ile oda arasındaki erişim önemliyse hangi ayrıntıyı aradığınızı açıkça yazın. Örneğin tek kişilik yatakların bulunduğu odanın güncel bir fotoğrafını istemek, genel olarak daha fazla görsel istemekten daha hızlı sonuç verir. Sekiz villa aynı plana sahip olsa da tatilinizde en sık kullanacağınız köşeyi siz bilirsiniz. Fotoğraflara o gözle bakmak tercihlerinizi gereksiz tahminlerden kurtarır."
      },
      {
        "type": "link",
        "text": "Villaların fotoğraflarını gör",
        "href": "/tr/galeri"
      },
      {
        "type": "h2",
        "text": "Kimlerle geliyorsunuz? Aynı ev için üç farklı kullanım"
      },
      {
        "type": "h3",
        "text": "İki çift ve iki arkadaş için"
      },
      {
        "type": "p",
        "text": "Aynı tatil için yola çıkan altı yetişkinin öncelikleri birbiriyle örtüşmeyebilir. İki çift ve iki arkadaş birlikte geliyorsa yatak düzeni ilk bakışta uygun görünür. Yine de iki arkadaşın tek kişilik yatakların bulunduğu odayı paylaşmak isteyip istemediğini konuşun. Ardından grubun evi nasıl kullanacağını düşünün. Her akşam birlikte yemek mi yenecek, yoksa dışarı çıkanlar döndüğünde diğerleri çoktan uyumuş mu olacak? Bu iki soruya verdiğiniz cevap, ortak salonu nasıl kullanacağınızı oda sayısından daha iyi anlatır. Ortak tatil bütçesini hesaplarken evde yenilecek öğünlerle dışarıda yapılacak harcamaları ayrı düşünmek işleri kolaylaştırır. Kahve, su, kahvaltılık gibi herkesin kullanacağı malzemeleri ilk akşam birlikte alabilirsiniz. Özel beslenen bir arkadaşınız varsa onun tercihlerini bu alışverişe baştan dahil edin. Her öğüne herkesin katılması beklenmediğinde grup içindeki harcama farklarını yönetmek kolaylaşır. Bir akşam yemek yapmak isteyen kişi mutfağı kullanırken diğerleri masayı hazırlayabilir. Tatilin en güzel akşamı bazen hiç kimsenin özel bir etkinlik planlamadığı akşamdır."
      },
      {
        "type": "h3",
        "text": "İki yetişkin ve çocukları için"
      },
      {
        "type": "p",
        "text": "Küçük bir aile daha geniş bir ev seçtiğinde fazladan oda farklı amaçlara hizmet edebilir. Bir odada erken yatan çocuğunuz uyurken büyük kardeşi salonda biraz daha kalabilir. Sabah kimseyi uyandırmadan kahvaltı hazırlamak veya dışarı çıkacakların çantalarını ortak alanda toplamak mümkün olur. Çocukların birbirinden farklı saatlerde acıktığı günlerde mutfağın salona açılması özellikle kullanışlıdır. Bir yandan tavada yumurta hazırlarken diğer yandan masanın başındaki sohbeti sürdürebilirsiniz."
      },
      {
        "type": "p",
        "text": "Tatil öncesinde çocuğunuzla galeriye beraber bakmayı deneyin. Nerede uyuyacağını, sabah kahvaltıyı kimin hazırlayacağını, dışarıda ne göreceğini konuşabilirsiniz. Yeni bir yerde ilk geceyi geçirmekten çekinen bir çocuk için tanıdık bir yastık kılıfı veya sevdiği ince battaniye de yardımcı olabilir. Ertesi günün planını ona tek bir seçimle bırakmak güzel bir başlangıçtır. Kahvaltıdan sonra önce bahçeyi mi dolaşacaksınız, yoksa odanıza dönüp birlikte bir hikâye mi okuyacaksınız?"
      },
      {
        "type": "h3",
        "text": "İki kişi daha uzun kalmak istiyorsa"
      },
      {
        "type": "p",
        "text": "Villanın genişliği yalnızca kalabalık grupların işine yaramaz. İki kişi uzun süre konakladığınızda eşyaları ortak yaşam alanından kaldırabileceğiniz bir yer olması ve gün içinde başka bir köşeye geçebilmek fark yaratır. Sabah dışarı çıkan kişi döndüğünde diğeri hâlâ kitap okuyor olabilir. Hava serinlediğinde salona geçebilir, akşam yemeğini hazırlarken günün fotoğraflarına beraber bakabilirsiniz. Evi her gün baştan toplama ihtiyacı duymadan kendinize bir düzen kurabilirsiniz."
      },
      {
        "type": "p",
        "text": "Konaklamaya birkaç çalışma günü eklemeniz gerekiyorsa kullanacağınız alanı ayrıca değerlendirin. Önemli bir görüşme yapacak kişi için internet bağlantısının odadaki durumu, masanın konumu ve diğer kişinin aynı saatlerde mutfağı kullanıp kullanmayacağı önemli olabilir. Bu ihtiyaç sizin için belirleyiciyse bağlantı ve çalışma yüzeyi hakkında güncel bilgi isteyin. İşiniz bitince aynı sandalyede oturmaya devam etmek yerine balkona geçmek, tatilde çalışmaya ayırdığınız saatlerin günün geri kalanına taşmasını önleyebilir."
      },
      {
        "type": "h2",
        "text": "Hangi mevsimde nasıl bir Kemer tatili?"
      },
      {
        "type": "p",
        "text": "Yazın gününüz deniz etrafında şekilleniyorsa sabah erken çıkmak ve öğleye doğru eve dönmek isteyebilirsiniz. Mutfakta soğuk içeceklerinizi hazır bırakmak, döndüğünüzde yemek için hemen yeniden dışarı çıkma ihtiyacını azaltır. Odalardaki klima öğleden sonra dinlenmek isteyenlere kendi saatini seçme olanağı verir. Akşamı merkezde geçirmek de mümkün, sofrayı evde kurup ertesi günkü sahili seçmek de. Yaz planında bütün günün tek bir etkinliğe ayrılması gerekmez."
      },
      {
        "type": "p",
        "text": "Bahar aylarında ziyaretinizin ağırlığı değişebilir. Bir gün antik kentte daha uzun yürümek, başka bir gün sahile inip yalnızca denizi seyretmek isteyebilirsiniz. Hava durumuna bakarak yer değiştirebileceğiniz iki yarım günlük plan hazırlayın. Örneğin açık havaya ayırdığınız sabah yağışlı geçerse kahvaltıyı uzatır, çıkışınızı öğleden sonraya alırsınız. Seyahate yalnızca yüzmek için gelmiyorsanız evin içindeki alanın rahatlığı bu esnekliğin bir parçası olur."
      },
      {
        "type": "p",
        "text": "Kış döneminde ise iyi bir tatil planı dışarı çıkacağınız saatler kadar evde kalacağınız saatleri de içerir. Yerden ısıtılan bir evde, alışverişten getirdiğiniz malzemelerle yemek hazırlamak başlı başına bir akşam programı olabilir. Uzun konaklayacaksanız yemek yapmayı sevenlerle masayı toplamayı üstlenenler arasında kendiliğinden bir düzen kurulur. Bir müze veya ören yerini listenize eklediğinizde ziyaret saatlerini gideceğiniz gün kontrol edin. Erken döndüğünüz bir günün geri kalanını evde geçirmek de bu tatil biçiminin bir parçasıdır."
      },
      {
        "type": "h2",
        "text": "Seçtiğiniz tarih için teklifi nasıl okuyabilirsiniz?"
      },
      {
        "type": "p",
        "text": "Aynı evi karşılaştırırken önce giriş ve çıkış tarihlerine, ardından gece sayısına bakın. Cuma girip pazar çıkacağınız konaklama iki gecedir. Cuma akşamı ile pazar sabahını iki tam kullanım günü gibi düşünürseniz yemek ve gezi planınız sıkışabilir. Teklifte görünen kişi bilgilerini de kontrol edin. Çocukların yaşlarına göre girilmesi gereken bir alan varsa bunları gerçek konaklama tarihine göre doldurun. İki farklı teklifi ancak bu temel bilgiler aynı olduğunda anlamlı biçimde karşılaştırabilirsiniz."
      },
      {
        "type": "p",
        "text": "Toplam tutarı değerlendirirken ödeme zamanını, değişiklik ve iptal koşullarını da aynı anda okuyun. Uçuşu henüz kesinleşmeyen bir aile için tarih değişikliği, araçla gelecek bir arkadaş grubu için ise giriş saatindeki esneklik daha önemli olabilir. Seçtiğiniz konaklama koşulunda açıkça yazmayan bir ayrıntı kararınızı etkileyecekse onu ödeme yapmadan önce netleştirin. Onay bilgisini gruptan bir kişinin telefonuna bırakmak yerine varışta ihtiyaç duyacak kişilerle paylaşın."
      },
      {
        "type": "p",
        "text": "İki villa düşünenlerin ayrıca fiziki konumu konuşması iyi olur. Birlikte yemek yemeyi planlayan iki ev için birbirine yakınlık öncelikli olabilir. Bir grubun erkenden dinlenmek istediği yolculukta ise herkes için aynı yakınlık gerekmeyebilir. İsteğinizi ekibe iletirken hangi tarihlerde iki eve ihtiyaç duyduğunuzu ve aradaki mesafenin sizin için ne kadar önemli olduğunu belirtin. Müsait ev sayısı ile belirli iki evin yan yana tahsis edilebilmesi farklı konulardır."
      },
      {
        "type": "h3",
        "text": "İlk mesajınıza ne yazabilirsiniz?"
      },
      {
        "type": "p",
        "text": "Şöyle bir mesajla başlayabilirsiniz. “Dört yetişkin ve iki çocuk olarak cuma akşamı gelip pazartesi sabahı ayrılmayı düşünüyoruz. İki çocuk tek kişilik yataklarda uyuyacak. Geç varışta anahtarı nasıl alabileceğimizi ve bu tarihler için toplam konaklama bedelini öğrenebilir miyiz?” Mesajınıza gün ve ayı da eklediğinizde ekip hem müsaitliği hem varış düzenini aynı yanıt içinde ele alabilir. Ailece karar vermek için ihtiyaç duyduğunuz bilgileri bu şekilde bir arada görürsünüz."
      },
      {
        "type": "p",
        "text": "Kimi zaman tarihiniz netleşmiştir ama tatile kimlerin katılacağı belli olmamıştır. Bu durumda asgari ve olası en yüksek kişi sayısını yazın. Kişi sayısı değişirse hangi koşulların geçerli olacağını önceden öğrenmek son dakika telaşını azaltır. Yolculuğunuz iki ayrı uçuşla başlıyorsa eve ilk kimin ulaşacağını da belirtin. Böylece anahtarı kimin alacağı ve diğerlerinin nerede buluşacağı ilk akşam tartışılacak konular arasından çıkar."
      },
      {
        "type": "h2",
        "text": "İlk Kemer sofranızda Antalya’dan ne olsun?"
      },
      {
        "type": "p",
        "text": "Kemer’de dışarıda yiyeceğiniz bir öğünü evdeki sofrayla buluşturmanın güzel bir yolu yöresel bir lezzet seçmek. Örneğin Antalya piyazını deneyebilirsiniz. Küçük taneli fasulyeyi tahinli taratorla buluşturan bu yemek, alıştığınız sirkeli piyazdan farklı bir tat verir. Ailede herkes başka bir şey sipariş etmek istiyorsa ortaya bir porsiyon söyleyip tadına bakabilirsiniz. Beğendiğiniz bir yemeği hatırlamanın en iyi yollarından biri de ertesi akşam villanın mutfağında kendi yorumunuzu denemek."
      },
      {
        "type": "p",
        "text": "Hibeş böyle bir deneme için güzel bir meze. Tahin, limon ve sarımsakla hazırlanan karışımı, sevdiğiniz acılık ve kıvama göre ayarlayabilirsiniz. Ekmekle tadabilir veya haşlanmış patatesin yanında sunabilirsiniz. Çocuklar da sofraya katılacaksa baharatı sonradan eklemek herkesin aynı yemekten kendi sevdiği şekilde yemesini kolaylaştırır. Yemekle arası iyi olan bir misafir için villada kalmanın zevki bazen tam da bu küçük denemelerde saklıdır."
      },
      {
        "type": "p",
        "text": "Sabah için bir kavanoz turunç reçeli alırsanız ilk gün tadına sade ekmekle bakın. Ertesi sabah yanına sevdiğiniz bir peynir koyun. Geri götürmek isteyeceğiniz lezzetin hangisi olduğuna tatil bitmeden karar vermiş olursunuz. Böylece Antalya’dan eve döndüğünüzde de kurabileceğiniz, size bu bahçedeki kahvaltıyı hatırlatacak küçük bir sofra fikriniz olur."
      }
    ],
    "faqTitle": "Kemer villa konaklaması hakkında sık sorulan sorular",
    "faqs": [
      {
        "question": "Minta Hills Kemer’in hangi mahallesinde?",
        "answer": "Arslanbucak Mahallesi’nde, 282. Sokak üzerinde bulunuyor. Tesisin verdiği mesafeye göre Kemer ilçe merkezi yaklaşık dört kilometre uzaklıkta. Adresi bir sürücüyle paylaşacaksanız Minta Hills adını ve 10 numaralı kapıyı belirtin. Merkezde yemeğe çıkacağınız akşam için gidiş ve dönüşü beraber planlayabilirsiniz."
      },
      {
        "question": "Bir villada kaç kişi kalabilir?",
        "answer": "Her villa en fazla altı kişilik. İki çift kişilik ve iki tek kişilik yatak üç yatak odasına dağılıyor. Uyku yerlerini önceden konuşmak özellikle arkadaş grupları için önemli. Altı kişiden fazlaysanız tarihlerinizi ve kişi dağılımını paylaşarak aynı dönemde ikinci bir villanın müsaitliğini sorabilirsiniz."
      },
      {
        "question": "Kemer’de ailece villada yemek hazırlayabilir miyiz?",
        "answer": "Evet. Açık mutfakta elektrikli ocak, fırın, mikrodalga ve buzdolabı bulunuyor. Filtre kahve makinesi ve çay makinesi de kahvaltı düzeninizi evden tanıdık kılabilir. Yanınıza özellikle belirli bir kap veya mutfak gereci almanız gerekip gerekmediğini öğrenmek isterseniz yolculuktan önce sorabilirsiniz."
      },
      {
        "question": "Minta Hills denize sıfır mı?",
        "answer": "Minta Hills Arslanbucak’ta, kıyıdan içeride yer alıyor. Sabah bahçede kahvaltı ettikten sonra denize gitmek için seçeceğiniz plaja ayrı bir yolculuk planlamanız gerekir. Her gün farklı yere gitmek isteyenler için bir avantaj da plaj gününü merkez veya alışveriş durağıyla birleştirebilme esnekliği."
      },
      {
        "question": "Yaz dışında evin içi nasıl ısınıyor?",
        "answer": "Villalarda kış konaklamaları için yerden ısıtma, yaz ayları için odalarda klima bulunuyor. Seyahat tarihinizde özellikle kullanmak istediğiniz açık alanları da ekibimize sorabilirsiniz. Kışın evde daha fazla zaman geçirmeyi düşünüyorsanız salon ve mutfak fotoğrafları karar verirken en çok işinize yarayacak kareler olabilir."
      },
      {
        "question": "Tarihlerimiz esnekse müsaitliği nasıl sorabiliriz?",
        "answer": "İlk tercihinizi ve size uyan ikinci bir tarih aralığını belirtin. Yetişkin ve çocuk sayılarını ayrı yazın. Birden fazla ev gerekiyorsa hangi kişilerin aynı evde kalacağını da ekleyin. Böylece ekibimiz talebinizi bir bütün olarak değerlendirir ve gelen yanıtı grubunuzla kolayca paylaşabilirsiniz."
      }
    ],
    "closingTitle": "Minta Hills’te konaklamanızı planlayın",
    "closingParagraphs": [
      "Bir Kemer villasında aradığınız şey aynı sofrada buluşmak, günü dağ manzarasıyla açmak ve Antalya kıyılarını kendi temponuzda keşfetmekse ilk adım tarihlerinizi seçmek. Minta Hills’in güncel müsaitliğini inceleyebilir veya konaklamanızı belirleyecek ayrıntıyı doğrudan ekibimize sorabilirsiniz. Bazen doğru evi seçmek için tek ihtiyaç, yatakların nasıl dağıldığını gösteren bir fotoğraf veya ilk akşam nasıl ulaşacağınızı anlatan açık bir yol tarifidir."
    ],
    "closingAction": {
      "type": "link",
      "text": "Tarihlerimi kontrol et",
      "href": "https://minta-hills-kemer.rezervasyonal.com/?language=tr"
    }
  },
  "en": {
    "seoTitle": "Villas in Kemer for Families – Minta Hills, Antalya",
    "metaDescription": "Explore three-bedroom villas for up to six in Arslanbucak, Kemer. See the sleeping layout, orange grove and routes to the coast, then check your dates.",
    "imageAlt": "Minta Hills villa exterior, balconies and garden",
    "title": "Villas in Kemer for Family Holidays at Minta Hills",
    "excerpt": "Explore three-bedroom villas for up to six in Arslanbucak, Kemer. See the sleeping layout, orange grove and routes to the coast, then check your dates.",
    "intro": "The best way to picture a stay at Minta Hills is to imagine the first morning. Someone is making filter coffee in the kitchen. The children are still asleep behind a bedroom door. Outside, the orange trees give way to a view of the Bey Mountains. Our eight villas in Kemer are in Arslanbucak, inland from the coast in Antalya, Turkey. Each has three bedrooms, space for up to six guests and a kitchen where you can start breakfast whenever your family wakes up.",
    "primaryAction": {
      "type": "link",
      "text": "Check availability for your dates",
      "href": "https://minta-hills-kemer.rezervasyonal.com/en/?language=en"
    },
    "blocks": [
      {
        "type": "h2",
        "text": "Where in Kemer will you be staying?"
      },
      {
        "type": "p",
        "text": "Look for Arslanbucak when you open the map. Kemer belongs to Antalya province, so a search for Antalya alone covers a much larger area than the town where you will stay. Our address is 282. Sokak, No. 10, Arslanbucak, Kemer. The property puts Kemer town centre about four kilometres away. This suits a holiday where an evening in town is part of the plan and the place you come back to has a different pace."
      },
      {
        "type": "p",
        "text": "It also helps to picture the journey to the water. You will set out from an orange grove for a day at the coast. Put your preferred beach into the map as a second point, and look at the route from the villa door. If someone in your party likes an early swim while everyone else sleeps, work out how they will get there on their own. If you all prefer to leave together after breakfast, decide how much beach equipment you want to take."
      },
      {
        "type": "p",
        "text": "The hills are one reason to choose this particular part of Kemer. A morning can have a sense of occasion before anyone has found their car keys. Take your tea onto a balcony, look towards the mountains and make plans once the last person has joined you. If the group cannot agree between a walk and a leisurely morning, there is room for both. Lunch at the house makes an easy time to meet again."
      },
      {
        "type": "h2",
        "text": "A closer look at the house"
      },
      {
        "type": "p",
        "text": "Each Minta Hills villa has 145 square metres of living space. The eight houses follow the same layout, with an open kitchen and sitting area, three separate bedrooms, two bathrooms, three toilets and three balconies. For a family, the detail that matters most may be a door that closes between the sitting room and a sleeping child. For friends sharing a house, it might be having another bathroom available when several people are getting ready to go out."
      },
      {
        "type": "h3",
        "text": "How six guests can share three bedrooms"
      },
      {
        "type": "p",
        "text": "There are two double beds and two single beds in each villa. A couple travelling with two children and two grandparents could give the children the singles and the two couples a double each. Four friends who want their own beds can also see how the arrangement might work. Six friends who each want a separate bed will have different needs. Deciding where everyone would sleep is a better first step than dividing the floor area by the number of people."
      },
      {
        "type": "p",
        "text": "A second consideration is bedtime. Perhaps the children go to sleep early while two adults want to sit up talking. Perhaps one guest likes to be out taking photographs before breakfast. Separate bedrooms make those differences easier to accommodate. If a particular room position or a step between rooms affects your choice, tell us which two spaces you need to see together. A photograph of the route between them can answer more than a general description of the house."
      },
      {
        "type": "h3",
        "text": "What is in the kitchen?"
      },
      {
        "type": "p",
        "text": "The kitchen has an electric hob, an oven, a microwave, a refrigerator and a dishwasher. A kettle, a tea maker and a filter coffee machine cover different breakfast habits. Think about the food you actually enjoy making on holiday. You might only want fruit and coffee before a morning out, followed by bread, tomatoes and eggs when everyone is back. With two people preparing lunch, the open layout keeps the cook in the conversation taking place at the table."
      },
      {
        "type": "p",
        "text": "For the first shop, buy for the next breakfast and one easy supper. A late arrival feels different when the only decision is whether to eat now or after unpacking. Later in the week you can choose ingredients around meals out in Kemer, with less left in the refrigerator on departure day. Families with a favourite breakfast or particular cooking equipment can check what they need in advance. The equipment list is especially helpful if you are considering a longer stay."
      },
      {
        "type": "link",
        "text": "See the villa layout and equipment",
        "href": "/en/villas"
      },
      {
        "type": "h2",
        "text": "Family villas in Kemer for different generations"
      },
      {
        "type": "p",
        "text": "A family holiday can mean a first journey with a baby, a week with teenage children or a reunion with grandparents who live far away. The same house will work differently for each. When comparing family villas in Kemer, try describing an ordinary evening to each other. Who wants to cook, who needs a quiet place before dinner, and who is likely to want to go back into town? The answers tell you how much the shared room, balconies and location will matter."
      },
      {
        "type": "h3",
        "text": "With a baby or a younger child"
      },
      {
        "type": "p",
        "text": "On your first evening, set up the sleeping space before unpacking the rest of the luggage. Put familiar things within reach and take a short look around the house together. While one adult deals with supper, another can show an older sibling where breakfast will be and which door leads outside. When children wake in an unfamiliar place, knowing where to find the rest of the family can make the morning much easier."
      },
      {
        "type": "p",
        "text": "If a cot, high chair or particular stair arrangement is essential, include it in your availability enquiry. Say how old the child will be at the time of travel. An answer about a particular piece of equipment or the entrance to the house is more useful than a general assurance about family holidays. Think about your days out in the same way. The beach you would choose with two adults may be different from the one you would choose while carrying a tired child and a bag of wet towels."
      },
      {
        "type": "h3",
        "text": "With teenagers or grandparents"
      },
      {
        "type": "p",
        "text": "Teenagers may want to sleep through the early outing that their parents have been looking forward to. A kitchen they can use later and a clear plan for meeting again can turn that into an easy decision. A shared dinner gives the family something to come back to at the end of the day. Let someone choose the music, someone else pick the menu and leave space for a story from whichever part of Kemer each person explored."
      },
      {
        "type": "p",
        "text": "For an older relative, the route from where a car can stop to a bedroom or bathroom may matter more than the overall size of the house. Ask about steps, thresholds and the floor on which the room you need is located. If walking long distances is tiring, consider a shorter outing with an agreed place to rest. It is perfectly possible for one part of the family to spend the afternoon at the villa while another stays out until dinner."
      },
      {
        "type": "h2",
        "text": "Life around the orange grove"
      },
      {
        "type": "p",
        "text": "Minta Hills occupies about twenty thousand square metres of grounds among orange trees at the foot of the mountains. There are eight villas on the property. The land figure describes the setting for the whole group of houses. For a sense of the part you will use most often, look at photographs of the balconies and living space alongside the wider views of the grove. The distance from a seat indoors to a spot outside is often what makes a slow morning feel special."
      },
      {
        "type": "p",
        "text": "There is a swimming pool on the grounds, which the property features as a summer amenity. If swimming is the focus of your trip, check arrangements for your particular dates before fixing your travel plans. On a pool day, it is easy to break for lunch back at the house. On a beach day, it makes more sense to think about food, shade and the journey home before setting out. Giving the two days different plans means you can enjoy each on its own terms."
      },
      {
        "type": "p",
        "text": "The on-site café is another option when people want a break at different times. Ask about the menu and service hours during your stay if you have a meal in mind. A simple home lunch also works well between outings. Bring back something you would like to try, put everything on the table and let lunch last until the conversation runs out. The kitchen is close at hand if someone decides the meal calls for another pot of tea."
      },
      {
        "type": "h2",
        "text": "Getting to the villa and around Antalya province"
      },
      {
        "type": "p",
        "text": "The distance published by Minta Hills for Antalya Airport is approximately sixty kilometres. Use it to place the property on the map, then check the route for your actual arrival. A flight landing time leaves baggage collection, meeting a driver or picking up a car still to come. If members of the group arrive separately, send them the same map pin and street address. Agree who will contact the team about access to the house, especially if the later flight arrives in the evening."
      },
      {
        "type": "p",
        "text": "For guests travelling without a car, the most worthwhile piece of advance planning is often the return journey. A lift into town at lunchtime does not settle how everyone will get home after dinner. Choose the place you want to visit, ask about the options for both directions and keep the address somewhere accessible offline. If one parent may return with a younger child before the rest of the group, allow for two separate journeys in the afternoon."
      },
      {
        "type": "p",
        "text": "If you find a property with a similar name, compare the address before making arrangements. Minta Hills in Arslanbucak lists its tourism residence permit number as 07-3022 on the contact page. Saving that page with your booking confirmation gives everyone in the group the same location to refer to."
      },
      {
        "type": "link",
        "text": "Find Minta Hills on the map",
        "href": "/en/contact"
      },
      {
        "type": "h3",
        "text": "A morning among the harbours of Phaselis"
      },
      {
        "type": "p",
        "text": "Phaselis lies about twelve kilometres from Minta Hills according to the property. The ancient city was built around three harbours. Its street and the remains of the water supply give visitors something tangible to look for. Ask a child to imagine arriving with goods by sea and choosing a route from the harbour into town. Looking at the stones with a question in mind brings the place closer than trying to remember a date at each stop."
      },
      {
        "type": "p",
        "segments": [
          {
            "text": "Check "
          },
          {
            "text": "visiting hours for your day",
            "href": "https://muze.gov.tr/muze-detay?distId=PHS&sectionId=PHS01"
          },
          {
            "text": " before making the journey. If you have a group with very different interests, agree on one part to explore together and a meeting point afterwards. The keen photographer can stop for details while someone else enjoys a shorter visit. Leave the afternoon open if you can. Back at the villa, it is pleasant to have nowhere else to be while the family shares its favourite pictures over a late lunch."
          }
        ]
      },
      {
        "type": "h3",
        "text": "Kemer town, mountain views and a longer outing"
      },
      {
        "type": "p",
        "text": "You can keep an afternoon in town lightly planned. Have a meal, look around the waterfront or give everyone time to choose something to take home. Set a meeting point you can recognise without relying on a shop being open. The four kilometres back to the property make it worth deciding in advance who wants to stay for dinner. If a guest prefers a quiet night at the house, arrange their return before the group separates."
      },
      {
        "type": "p",
        "text": "For a different sort of day, Minta Hills lists the Olympos cable car at around eighteen kilometres and the Chimaera at Çıralı at around thirty-five. Pick the experience that suits the group and the conditions. Check the operator's arrangements for a mountain outing and think about the journey back from Çıralı. A single destination often gives you more time to look around than a list of stops that has everyone watching the clock by midafternoon."
      },
      {
        "type": "h2",
        "text": "What a short break or a full week could look like"
      },
      {
        "type": "h3",
        "text": "Two nights in the foothills"
      },
      {
        "type": "p",
        "text": "On a short break, choose the thing you came for before you fill the rest of the diary. If that is a visit to Phaselis, leave the first evening free, eat at the house and set out after breakfast. If that is time with relatives you rarely see, take an unhurried first morning and agree on a short afternoon outing instead. Staying in the same house means the first proper conversation can start in the kitchen while someone unpacks the groceries."
      },
      {
        "type": "p",
        "text": "Think about the last morning when you plan the first. A family with an early flight may prefer to pack most things after dinner and leave only the breakfast essentials out. Travellers driving on to another part of Antalya might have time for a final coffee before handing over the keys. Ask about arrival and departure arrangements for your dates. They shape a two-night stay more than they would a fortnight away."
      },
      {
        "type": "h3",
        "text": "A week with friends or family"
      },
      {
        "type": "p",
        "text": "A week gives you the chance to leave whole afternoons undecided. Put a coastal day and a historical visit on different days, with a morning at the house in between. Take turns choosing supper. On one evening go into Kemer together, on another give the kitchen to the person who loves cooking. The dishwasher and washing machine are useful here. Being able to do a small wash midway through the stay can make a surprisingly large difference to the size of a family's luggage. If two households are travelling together, talk about the shared shopping before anyone goes to the till. Everyday things such as drinking water, coffee and breakfast food are easy to arrange together. Let people make their own plans for meals when they will be out separately. The point of a shared house is that there is a place to come back together. Guests can have very different days and still find themselves happily around the same table at night."
      },
      {
        "type": "h3",
        "text": "A day shaped by the season"
      },
      {
        "type": "p",
        "text": "In summer, families who enjoy an early start might go to the coast first and return to the air- conditioned bedrooms for an afternoon rest. On a cooler visit the house plays a larger part in the trip. There is underfloor heating for winter stays. Make a long lunch, leave a book on the balcony ready for a bright spell and keep an alternative to the outdoor excursion you had in mind. Ask separately about any seasonal facility you particularly want to use."
      },
      {
        "type": "p",
        "text": "Where you spend the evening is another way to choose your season. If being outside until dinner matters enormously, look at the forecast close to your dates. If the holiday you have in mind is a few days of walking, cooking and catching up, look as closely at the living room as you do at the swimming pool. A villa that works for your actual evenings is a better fit than one chosen entirely for a single striking photograph."
      },
      {
        "type": "h2",
        "text": "Choosing a villa in Kemer from photographs and floor plans"
      },
      {
        "type": "p",
        "text": "Start with a wide photograph so you understand the relationship between the houses, the pool and the grove. Then move through the pictures as you would move through a real day. Find the kitchen where you would make breakfast, the balcony where you would drink your coffee, the room a child would use for a nap and the living area where everyone could meet after dinner. By the end you should know what you would like a closer look at."
      },
      {
        "type": "p",
        "text": "An enquiry is a good place to be specific. Ask where the twin beds are, how the entrance relates to the rooms you plan to use, or whether a feature visible in a picture applies to the house available on your dates. If someone hopes to work for part of the trip, ask about connectivity where they expect to sit. A photograph shows light and layout, while an answer from the team can address a practical need unique to your party."
      },
      {
        "type": "link",
        "text": "Explore the Minta Hills photo gallery",
        "href": "/en/gallery"
      },
      {
        "type": "h2",
        "text": "Bringing a little of Antalya back to the table"
      },
      {
        "type": "p",
        "text": "A kitchen gives you another way into the place you are visiting. Look out for Antalya piyazı when you eat in town. The local bean dish has a dressing made with tahini, which gives it a creamy texture and quite a different character from a bean salad dressed with oil and vinegar alone. Order some for the table and see what everyone thinks. Then choose one ingredient to take back and use in your own supper at the house."
      },
      {
        "type": "p",
        "text": "Hibeş is another local dish worth looking for if you like sesame. Tahini, lemon, garlic and spices come together in a dip that can also accompany potatoes. Put a bowl on the table with bread while the vegetables for dinner are in the oven. People who have spent the day in different places can start eating and swapping stories without waiting for the whole meal to be ready. A simple dinner in the villa suddenly has a connection to the town you explored that morning."
      },
      {
        "type": "p",
        "text": "For breakfast, look for bitter orange preserve, known locally as turunç reçeli. Buy a small jar first if it is new to you. The next morning you could try it with bread and a little cheese, with filter coffee for one person and tea for another. Even a morning when nobody has agreed where to go next can begin with something particular to Antalya. You might find that the food you remember most is something you opened yourself at the breakfast table."
      },
      {
        "type": "h3",
        "text": "Travelling as two households"
      },
      {
        "type": "p",
        "text": "For a trip with cousins or another family, decide which decisions have to be made together. Booking the house and agreeing on the sleeping arrangements are shared decisions. Breakfast times and a second visit to the beach do not have to be. Say in advance if one household prefers to do a large shop while the other expects to eat in town most nights. A short conversation about that difference leaves much more room for spontaneous invitations to dinner."
      },
      {
        "type": "p",
        "text": "If more people decide to join, check the capacity again before changing flights or adding a night. Ask about a second house for the nights when both families overlap, especially if someone will be staying on after everyone else leaves. Explain whether proximity between houses matters more than using the same house throughout. Write down the arrangement by date and send it to the person organising each household. It is a much easier way to spot a gap than counting names in a long exchange of messages."
      }
    ],
    "faqTitle": "Questions about villa accommodation in Kemer",
    "faqs": [
      {
        "question": "Is Minta Hills on the beach?",
        "answer": "Minta Hills is inland in Arslanbucak. The grounds are an orange grove with a mountain backdrop. Treat a beach visit as an outing from the house and choose the stretch of coast that suits you. The town centre is around four kilometres away, which is a separate reference point from the particular beach you choose."
      },
      {
        "question": "Can we prepare our own breakfast and dinner?",
        "answer": "Yes. Each house has an open kitchen with a hob, oven, microwave, refrigerator and dishwasher. There is equipment for tea and filter coffee too. You can eat breakfast before setting off or prepare a late supper after a day outside. Check with the team if a particular piece of cooking equipment is essential for your family."
      },
      {
        "question": "How many villas would a party of seven need?",
        "answer": "The stated capacity is up to six guests per villa. If seven people are coming, ask about availability for two houses over the same dates and explain the sleeping arrangements you need. If it is important to be close to one another, include that as a specific request when the team checks availability."
      },
      {
        "question": "What information should we send about our stay?",
        "answer": "Share your arrival and departure dates, the number of adults, the number and ages of the children, and any requirement that determines whether the house works for you. For example, two adults arriving before everyone else may want to know how to collect the keys. If you are flexible, give a second possible date range so the team can consider both."
      },
      {
        "question": "How do we compare offers for the same holiday?",
        "answer": "Use the same dates and party details for both searches. Read the total price, the currency, the payment schedule and the cancellation terms attached to the option you select. If something important is missing, ask before confirming. Save the booking details somewhere the person arriving first can find them without having to contact another member of the group."
      }
    ],
    "closingTitle": "Plan your stay at Minta Hills",
    "closingParagraphs": [
      "Choose dates that allow time for the part of Kemer you most want to experience. It might be a long conversation over breakfast, a visit to the ancient harbours or a week when grandparents and children can share an ordinary evening under one roof. View availability for your whole party, open the villa photographs together and get in touch about the details that will make the house feel right for you."
    ],
    "closingAction": {
      "type": "link",
      "text": "View availability at Minta Hills",
      "href": "https://minta-hills-kemer.rezervasyonal.com/en/?language=en"
    }
  },
  "ru": {
    "seoTitle": "Виллы в Кемере для семейного отдыха — Minta Hills",
    "metaDescription": "Виллы Minta Hills в районе Арсланбуджак, Кемер. Три спальни, до шести гостей и апельсиновый сад. Посмотрите планировку и проверьте свободные даты.",
    "imageAlt": "Вилла Minta Hills с балконами и садом",
    "title": "Виллы в Кемере для семейного отдыха в Minta Hills",
    "excerpt": "Виллы Minta Hills в районе Арсланбуджак, Кемер. Три спальни, до шести гостей и апельсиновый сад. Посмотрите планировку и проверьте свободные даты.",
    "intro": "Три отдельные спальни, кухня, где можно приготовить завтрак в любое время, и балкон с видом в сторону гор. Так устроена жизнь в Minta Hills, небольшом комплексе из восьми вилл в районе Арсланбуджак в Кемере, в провинции Анталья на юге Турции. В каждом доме могут остановиться до шести человек. Утром отсюда можно поехать к морю или остаться среди апельсиновых деревьев. Особенно приятно иметь такой выбор, когда одни приехали ради поездок по побережью, а другие мечтали наконец выспаться.",
    "primaryAction": {
      "type": "link",
      "text": "Проверить свободные даты",
      "href": "https://minta-hills-kemer.rezervasyonal.com/ru/?language=ru"
    },
    "blocks": [
      {
        "type": "h2",
        "text": "Где находятся виллы Minta Hills"
      },
      {
        "type": "p",
        "text": "На карте ищите не просто Анталью, а Кемер и район Arslanbucak. Название провинции совпадает с названием большого города, поэтому для поездки удобнее сохранить точную отметку дома. Адрес для навигатора или водителя пишется так: Arslanbucak Mahallesi, 282. Sokak, No. 10, Kemer. По данным комплекса, до центра Кемера около четырёх километров. Вы можете провести вечер в городе, а утром позавтракать в саду у подножия гор Бейдаглары."
      },
      {
        "type": "p",
        "text": "Чтобы понять, подходит ли вам такое расположение, представьте не день приезда, а обычное утро в середине отпуска. Если вы хотите сначала искупаться, выберите пляж и посмотрите маршрут до него от самых ворот. Если вам приятнее долго пить чай с семьёй, изучите фотографии балконов и кухни. Тем, кто любит гулять по городу до позднего вечера, полезнее заранее понять, как возвращаться домой. Для каждого путешественника одна и та же точка на карте означает немного разное."
      },
      {
        "type": "p",
        "text": "Побережье и горы легко вписываются в одну поездку, когда между ними есть место для передышки. Можно выделить целое утро на море, а после обеда никуда не спешить. Можно отправиться в город только к ужину и спокойно провести первую половину дня дома. Если вы едете с детьми или родителями, которым подходят разные нагрузки, такая свобода часто оказывается важнее количества мест, отмеченных в списке достопримечательностей."
      },
      {
        "type": "h2",
        "text": "Как устроен дом и кто в нём поместится"
      },
      {
        "type": "p",
        "text": "Площадь каждой виллы составляет 145 квадратных метров. Планировка восьми домов одинакова. Внутри есть общая гостиная с открытой кухней, три независимые спальни, две ванные комнаты, три туалета и три балкона. При выборе дома стоит представить, как вы будете пользоваться этими помещениями одновременно. Кто-то вернётся с пляжа и пойдёт в душ, ребёнок ляжет спать, а остальные смогут собраться за столом. В семейном отпуске именно такие простые вещи определяют, удобно ли вам вместе."
      },
      {
        "type": "h3",
        "text": "Две двуспальные и две односпальные кровати"
      },
      {
        "type": "p",
        "text": "Для семьи из шести человек возможен такой вариант: родители занимают одну двуспальную кровать, бабушка с дедушкой другую, а дети спят на двух отдельных. Четверо друзей, каждому из которых нужна своя кровать, тоже могут рассмотреть такую планировку, если им удобно делить комнаты. При этом шесть отдельных спальных мест для шести взрослых, которые хотят спать порознь, уже другая задача. До выбора дат стоит решить, кто с кем будет жить."
      },
      {
        "type": "p",
        "text": "С семьёй полезно обсудить и распорядок. Кому нужно спать днём? Кто просыпается очень рано и начинает собираться, пока в остальных комнатах тихо? Если для вас важно конкретное расположение кровати или путь от спальни до ванной, напишите об этом команде. Фотография интересующего вас участка дома иногда даёт больше информации, чем длинное описание. Детскую кроватку или другое необходимое оборудование также стоит заранее запросить на ваш период проживания."
      },
      {
        "type": "h3",
        "text": "Гостиная, ванные и кухня"
      },
      {
        "type": "p",
        "text": "После моря сразу несколько человек могут захотеть освежиться и переодеться к ужину. Две ванные позволяют распределить это время, а три туалета особенно удобны для большой семьи. В доме есть фен, утюг и гладильная доска. Если вечером у вас столик в Кемере, можно договориться, кто первым идёт в душ, а кто пока готовит лёгкую закуску. Так вечер начинается ещё дома и никому не приходится торопить остальных у закрытой двери."
      },
      {
        "type": "p",
        "text": "На кухне есть электрическая варочная поверхность, духовка, микроволновая печь, холодильник и посудомоечная машина. Для горячих напитков предусмотрены фильтр- кофеварка, чайник и прибор для приготовления чая. Первую закупку удобно сделать небольшой. Возьмите продукты для завтрака, воду и что-нибудь простое на вечер. Потом станет ясно, сколько раз за неделю вам захочется поесть дома, а сколько вечеров провести в городе. Это удобно, если у детей и взрослых разный режим питания."
      },
      {
        "type": "link",
        "text": "Посмотреть планировку и оснащение вилл",
        "href": "/ru/villy"
      },
      {
        "type": "h2",
        "text": "Семейные виллы в Кемере для разных поколений"
      },
      {
        "type": "p",
        "text": "Семейный отдых может означать первую поездку с малышом или встречу родственников, которые весь год живут в разных городах. Одной семье нужны тихое утро и возможность быстро приготовить знакомую еду. Другой важнее общая гостиная, чтобы после прогулок все могли собраться и поговорить. Выбирая варианты вилл в Кемере, попробуйте договориться о том, как вы хотите проводить вечера. Ответ подскажет, какие фотографии смотреть и о каких деталях спрашивать в первую очередь."
      },
      {
        "type": "h3",
        "text": "Если вы путешествуете с маленькими детьми"
      },
      {
        "type": "p",
        "text": "В первый вечер удобно сначала устроить спальное место ребёнка и только потом разбирать остальные вещи. Положите рядом любимую книжку, приготовьте то, что обычно нужно после пробуждения, покажите, где находится гостиная. Пока один взрослый занимается едой, другой может вместе с ребёнком познакомиться с новым домом. Привычный утренний завтрак и понятное место для игрушек помогают освоиться даже в короткой поездке, когда на привыкание нет отдельного дня."
      },
      {
        "type": "p",
        "text": "Для семьи с коляской значение имеют вполне конкретные вещи. Есть ли ступени от места высадки до входа? Как пройти с ребёнком от спальни до ванной? Как устроены двери на балкон? Если какой-то ответ влияет на выбор, напишите нам заранее. Вопрос о конкретном пороге гораздо проще прояснить, чем общее пожелание, чтобы дом подходил детям. То же касается отдельного стула для кормления или другого предмета, которым вы пользуетесь каждый день."
      },
      {
        "type": "h3",
        "text": "Если едут подростки и старшие родственники"
      },
      {
        "type": "p",
        "text": "Подросткам нравится возможность завтракать позже и самим выбирать занятие на часть дня. Родителям может быть интересна ранняя поездка в Фаселис, а бабушке с дедушкой приятнее провести утро на балконе. Можно заранее выбрать только одно время, когда все вновь собираются вместе. Например, ближе к вечеру каждый возвращается домой, двое готовят ужин, а остальные накрывают стол. Такой простой договор оставляет всем участникам поездки собственное свободное время."
      },
      {
        "type": "p",
        "text": "Если старшему родственнику трудно долго ходить, заранее расспросите о пути от автомобиля до комнаты и о доступе в душ. Особенно важны этаж, наличие ступеней и возможность сделать остановку во время прогулки. В поездке удобно выбрать короткую общую часть маршрута, а затем разделиться по интересам. Любители истории смогут задержаться у руин, а тем, кто устал, не придётся ждать, пока остальные прочитают последнюю табличку. О месте встречи хорошо договориться до начала прогулки."
      },
      {
        "type": "h2",
        "text": "Апельсиновый сад, балконы и бассейн"
      },
      {
        "type": "p",
        "text": "Восемь вилл расположены на территории апельсинового сада площадью около двадцати тысяч квадратных метров. Эта цифра описывает весь комплекс. Чтобы представить пространство у своего дома, откройте несколько фотографий подряд. Сначала общий вид, затем балконы, потом гостиную и выход в сторону сада. На общих снимках заметно положение домов относительно бассейна, а на крупных планах проще выбрать уголок, где вам хотелось бы читать утром или пить чай, пока дети заканчивают завтрак."
      },
      {
        "type": "p",
        "text": "Бассейн на территории представлен комплексом как возможность для летнего отдыха. Если поездка приходится на другой сезон и вы особенно рассчитываете плавать, уточните условия на ваши даты. День у бассейна удобно сочетать с обедом дома, тогда как для дня на побережье лучше продумать дорогу и место для еды заранее. Оставьте в плане оба варианта. После насыщенной экскурсии семье иногда хочется провести следующее утро поближе к дому и решать всё на месте."
      },
      {
        "type": "p",
        "text": "На территории есть кафе. Когда вы собираетесь сделать там остановку между прогулками, стоит узнать актуальное расписание и предложение на день. Кухня в доме остаётся удобным вариантом, если кто-то из детей проголодался раньше остальных. Можно подать небольшой обед на двоих, а чуть позже снова собраться всем вместе. На отдыхе такая мелочь позволяет провести больше времени за разговором и меньше времени за попытками подстроить друг под друга шесть разных расписаний."
      },
      {
        "type": "h2",
        "text": "Как добраться и передвигаться без лишней спешки"
      },
      {
        "type": "p",
        "text": "Комплекс указывает расстояние до аэропорта Антальи около шестидесяти километров. Это ориентир для выбора места проживания. При расчёте времени учитывайте получение багажа, встречу с водителем или получение автомобиля и дорожную обстановку. Если вы прилетаете разными рейсами, сохраните одинаковую отметку в картах на обоих телефонах. Сообщите, кто прибудет первым. При позднем приезде заранее уточните порядок получения ключей, чтобы решить этот вопрос ещё до выезда из аэропорта."
      },
      {
        "type": "p",
        "text": "Если собственной машины не будет, начинайте планировать вечер с обратной дороги. Доехать в центр днём и вернуться после позднего ужина могут быть два разных по организации путешествия. Выберите место, которое хотите посетить, и узнайте варианты для обоих направлений. Когда в семье маленькие дети, полезно предусмотреть возможность уехать с одним из них пораньше. Остальные смогут остаться на прогулке, а взрослым не придётся разбираться с транспортом в момент, когда ребёнок уже хочет спать."
      },
      {
        "type": "p",
        "text": "Если вы сравниваете несколько объектов с похожими названиями, сохраните страницу с адресом в Арсланбуджаке. Комплекс указывает на ней номер разрешения для туристического проживания 07-3022. Отправьте ссылку родственнику, который первым встретится с водителем. Турецкое написание названия района и номер дома помогут сразу выбрать нужную точку. Фотографию входа можно заранее сохранить в телефоне и держать рядом с данными о заезде, чтобы при встрече на месте всем было легче сориентироваться."
      },
      {
        "type": "link",
        "text": "Открыть адрес и схему проезда",
        "href": "/ru/kontakty"
      },
      {
        "type": "h3",
        "text": "Полдня в древнем Фаселисе"
      },
      {
        "type": "p",
        "text": "От Minta Hills до античного города Фаселис около двенадцати километров по данным комплекса. Город интересен своими тремя гаванями и сохранившимися следами водоснабжения. Предложите детям представить корабль с грузом и найти путь, по которому товары могли попадать с берега в город. Взрослым интересно проследить, как дорога связывала гавани и как сюда поступала вода. Тогда за разрозненными каменными фрагментами становится видна жизнь людей, когда-то гулявших по той же улице."
      },
      {
        "type": "p",
        "segments": [
          {
            "text": "Перед выездом проверьте "
          },
          {
            "text": "часы посещения на нужный день",
            "href": "https://muze.gov.tr/muze-detay?distId=PHS&sectionId=PHS01"
          },
          {
            "text": ". Заложите время на то, чтобы задержаться там, где вам особенно понравится, и не назначайте следующую экскурсию вплотную. После прогулки можно вернуться к позднему обеду и обсудить, что кому запомнилось. Выберите по одной фотографии от каждого. Иногда детский снимок детали, мимо которой прошли остальные, рассказывает о поездке больше, чем десятки общих видов, сделанных с одной точки."
          }
        ]
      },
      {
        "type": "h3",
        "text": "Прогулка по Кемеру и поездка в горы"
      },
      {
        "type": "p",
        "text": "Для поездки в центр необязательно придумывать сложную программу. Часть семьи может прогуляться у воды, а другая присмотреть место для ужина. Выберите ориентир, который все легко найдут, и договоритесь, в какое время встретитесь. Если кому-то захочется уехать домой раньше, обсудите обратную дорогу заранее. Из дома удобно выходить и только на вечер, особенно когда первую половину дня вы решили оставить для бассейна, чтения или неторопливого домашнего обеда. Для более дальнего выезда комплекс указывает ещё два ориентира. До канатной дороги Olympos около восемнадцати километров, до Янарташа в районе Чыралы около тридцати пяти. Перед поездкой в горы проверьте режим работы подъёмника и условия на день. Для Чыралы подумайте об обратном маршруте и о том, как поздно вы готовы возвращаться. Если у вас всего несколько дней, приятнее выбрать одно место и спокойно его осмотреть, чем провести большую часть времени между двумя остановками."
      },
      {
        "type": "h2",
        "text": "Идеи для короткого отпуска и целой недели"
      },
      {
        "type": "h3",
        "text": "Как провести выходные"
      },
      {
        "type": "p",
        "text": "Когда вы приезжаете вечером в пятницу и уезжаете утром в воскресенье, в вашем распоряжении один полный день. Сначала решите, чему хочется его посвятить. Любителям истории подойдёт утро в Фаселисе с возвращением домой после прогулки. Для семьи, которая давно не собиралась вместе, главным событием может стать завтрак без необходимости смотреть на часы. Тогда поездку в город лучше перенести на вторую половину дня и выбрать для неё одну простую цель."
      },
      {
        "type": "p",
        "text": "Последнее утро имеет смысл продумать ещё до приезда. Узнайте условия выезда и передачи ключей, посмотрите маршрут до аэропорта или следующего места остановки. Если предстоит ранняя дорога, большую часть вещей можно собрать после ужина. А если время позволяет, оставьте на утро хотя бы чашку кофе на балконе. Именно такая небольшая пауза часто завершает короткий отдых лучше, чем попытка перед самым отъездом успеть ещё на одну прогулку."
      },
      {
        "type": "h3",
        "text": "Что меняется, если остановиться на неделю"
      },
      {
        "type": "p",
        "text": "За неделю вы успеете увидеть побережье и оставить свободные дни между выездами. Выберите один день для моря, другой для древнего города, а между ними устройте утро без определённого расписания. Дома есть стиральная машина, поэтому в середине поездки можно постирать одежду и взять с собой меньше вещей. Особенно заметно это на семье с детьми, когда несколько дополнительных комплектов способны занять целый чемодан, а пользоваться ими одновременно никто не будет."
      },
      {
        "type": "p",
        "text": "Если вместе живут две семьи, один раз обсудите покупки на общий стол. Воду, чай, хлеб и фрукты удобно брать вместе. При этом необязательно планировать каждый обед для всех участников. Одна семья может перекусить у моря, а другая вернуться домой. Для совместного вечера выберите блюдо, в приготовлении которого всем найдётся небольшая роль. Время у плиты и за столом тогда становится частью отпуска, а не обязанностью, оставшейся одному человеку."
      },
      {
        "type": "h3",
        "text": "В какое время года ехать?"
      },
      {
        "type": "p",
        "text": "Летом в комнатах есть кондиционеры, зимой в домах предусмотрено напольное отопление. Если вы едете в прохладные месяцы, обратите внимание на гостиную, кухню и количество отдельных комнат. Возможно, именно там вы будете проводить большую часть вечера. В тёплое время, когда хочется выходить на улицу чаще, посмотрите, как расположены балконы относительно жилого пространства. Вопрос о работе бассейна в конкретный период можно задать отдельно при выборе дат."
      },
      {
        "type": "p",
        "text": "Весной или осенью удобно держать в запасе два плана на половину дня. В ясное утро отправляйтесь на прогулку, а если погода изменилась, побудьте дома и решите вопрос после обеда. Для поездки на несколько ночей это особенно удачная схема. Вы всё равно сможете провести время вместе, даже если горная панорама скроется за облаками. В такой день хороший завтрак, интересная книга и просторная гостиная неожиданно оказываются главным достоинством выбранного дома."
      },
      {
        "type": "h2",
        "text": "Как сравнить варианты вилл в Кемере"
      },
      {
        "type": "p",
        "text": "Вначале рассмотрите общие фотографии, а затем мысленно пройдите через дом по своему обычному распорядку. Удобно ли будет готовить утром, где окажется ребёнок, который рано ложится спать, хватит ли мест для вечернего разговора? Отправьте родственникам по две фотографии и попросите объяснить, что именно им понравилось. Возможно, один человек думает о тишине утром, а другой о возможности вместе готовить. Когда ожидания сформулированы, проще выбрать подходящее проживание на вилле в Кемере."
      },
      {
        "type": "p",
        "text": "Для сравнения предложений задайте одинаковые даты, состав гостей и количество ночей. Посмотрите на итоговую сумму, валюту, порядок оплаты и условия изменения поездки. Если встречаете формулировку, от которой зависит решение, задайте вопрос заранее. Одной семье важно, можно ли получить ключи после позднего рейса. Для другой определяющим обстоятельством окажется расположение двух свободных домов относительно друг друга. А если вы планируете работать часть недели, узнайте о связи именно в том месте, где будете сидеть."
      },
      {
        "type": "link",
        "text": "Посмотреть фотогалерею Minta Hills",
        "href": "/ru/galereya"
      },
      {
        "type": "h2",
        "text": "Что попробовать в Кемере и приготовить в доме"
      },
      {
        "type": "p",
        "text": "Если вы любите узнавать новое место через кухню, начните с простого блюда, которое удобно заказать на всех. Анталийский пияз готовят из небольшой белой фасоли с соусом на основе тахини. Сочетание даёт совсем другой вкус, чем привычная фасоль с маслом и уксусом. Попробуйте небольшую порцию за обедом в городе. Вечером можно приготовить в доме собственный вариант с тем количеством лимона и чеснока, которое нравится вашей семье. Так у обычного ужина появляется история, связанная с поездкой."
      },
      {
        "type": "p",
        "text": "Ещё один местный вкус называется хибеш. Это закуска из кунжутной пасты с лимоном, чесноком и специями. Её можно подать с хлебом или положить немного рядом с отварным картофелем. Идея особенно удобна вечером, когда одни гости уже хотят есть, а другие ещё разбирают вещи после пляжа. Сначала поставьте на стол небольшую закуску, затем спокойно займитесь горячим. Если дети пока не любят острое, добавьте специи отдельно в ту часть, которую будут пробовать взрослые."
      },
      {
        "type": "p",
        "text": "На завтрак присмотрите маленькую банку варенья из горького апельсина. По-турецки оно называется turunç reçeli. Сначала попробуйте его просто с хлебом, а в следующее утро добавьте немного сыра и сравните вкус. Человеку, который дома первым ставит чайник, приятно увезти с собой хотя бы одну такую привычку. Запишите название на местном языке, если захотите ещё раз купить то варенье, которое открыли за первым семейным завтраком в Арсланбуджаке."
      },
      {
        "type": "h3",
        "text": "Если каждый завтракает по-своему"
      },
      {
        "type": "p",
        "text": "У одной семьи отпуск начинается с большой сковородки на всех, у другой каждый просыпается в своё время и выбирает что-нибудь лёгкое. До первой покупки спросите у каждого всего одну вещь, которую он действительно хотел бы съесть утром. Список получится короче, чем набор продуктов на всякий случай. Пусть старшие дети отвечают за свою часть завтрака, например нарежут хлеб или поставят чашки. Тогда взрослому за плитой не придётся в одиночку заниматься всей компанией в день отдыха."
      },
      {
        "type": "p",
        "text": "Еду перед выездом тоже можно планировать по людям, а не только по дням. Если утром двое уходят фотографировать, оставьте им небольшую порцию, которую легко съесть раньше общего завтрака. Когда младшие дети ложатся спать после обеда, запасите что- нибудь для лёгкого перекуса после пробуждения. Один вечер в неделю оставьте совершенно свободным от домашних дел и поужинайте там, где понравилось по пути через Кемер. Вернувшись, можно сразу расположиться в гостиной и обсудить планы на завтра."
      },
      {
        "type": "h2",
        "text": "Если семья собирается по частям"
      },
      {
        "type": "p",
        "text": "Иногда дети с родителями проводят на побережье целую неделю, а бабушка с дедушкой приезжают только на несколько дней. Бывает и наоборот: часть компании отправляется дальше по Турции, а остальные остаются в Кемере. Для такого путешествия удобно составить короткий список по ночам. Возле каждой даты отметьте, кто живёт в доме и кому нужна отдельная кровать. При выборе жилья значение имеет и та единственная ночь, когда все участники оказываются вместе, даже если потом большинство уедет."
      },
      {
        "type": "p",
        "text": "Если одновременно вас больше шести, укажите точные даты, на которые нужна вторая вилла. Сообщите, обязательно ли жить рядом и кто останется после отъезда второй семьи. Когда получите ответ, покажите его каждому, кто отвечает за свою часть поездки. Так проще заметить, что кто-то по ошибке указал дату вылета вместо даты последней ночи. Сохраните данные о заезде у двух взрослых, особенно если у них разные рейсы. Тогда вопросы по ключам решает тот, кто первым приехал к дому."
      },
      {
        "type": "h3",
        "text": "Что взять с собой на разную часть поездки"
      },
      {
        "type": "p",
        "text": "При перелёте с детьми удобно сложить одежду для первого вечера в одну небольшую сумку. После дороги вам не придётся открывать все чемоданы в поисках пижамы, пока кто-то готовит еду. Наутро разберите остальное и решите, где будут лежать вещи для поездок к морю. Если гости добираются отдельно, пусть каждый возьмёт самое необходимое на свою первую ночь. Тогда задержка одного рейса не изменит планы людей, которые уже находятся в доме."
      },
      {
        "type": "p",
        "text": "Для выезда к побережью соберите общую сумку и оставьте в ней только то, что нужно именно для этого дня. Прогулке по древнему городу и обеду в центре требуется разный багаж. Если хочется соединить два занятия, заранее договоритесь, кто сможет вернуться в дом с вещами или ребёнком, который устал. Иногда разумнее сделать две короткие поездки в разные дни: вы меньше несёте с собой и можете в любой момент изменить продолжительность каждой."
      },
      {
        "type": "h3",
        "text": "Когда в поездке есть рабочее утро"
      },
      {
        "type": "p",
        "text": "Вилла подойдёт для сочетания отдыха с делами только в том случае, если вам подходят конкретные условия работы. Для длинного видеозвонка уточните качество связи в выбранной комнате и посмотрите, можно ли сесть отдельно от тех, кто готовит завтрак. Для короткой переписки, возможно, будет достаточно свободного места за столом после еды. Скажите близким, во сколько закончите, и заранее договоритесь о встрече. Тогда рабочее утро останется только частью дня, а не ощущением, что вы всё время на связи."
      },
      {
        "type": "p",
        "text": "Хороший вариант для семьи с разными планами выглядит просто. Пока один взрослый занят, остальные отправляются на прогулку без дальних переездов. В условленное время все собираются дома, обедают и только потом решают, куда поехать вечером. Составлять отдельную программу на каждый час не требуется. Достаточно знать, когда освободится тот, кто работает, и когда младшему ребёнку нужен отдых. Остальное время спокойно распределяется между кухней, прогулкой и разговором с теми, с кем вы приехали."
      }
    ],
    "faqTitle": "Частые вопросы о семейном размещении на вилле",
    "faqs": [
      {
        "question": "Сколько человек может жить в одном доме?",
        "answer": "Каждая вилла рассчитана максимум на шесть гостей. В трёх спальнях размещены две двуспальные и две односпальные кровати. Если вас больше, запросите наличие двух домов на одни и те же даты. Если важно жить рядом, сообщите об этом отдельно и уточните, какое размещение доступно именно для вашей группы."
      },
      {
        "question": "Находится ли Minta Hills на первой линии?",
        "answer": "Комплекс расположен в глубине района Арсланбуджак, среди апельсиновых деревьев. Для купания в море вы выбираете пляж и планируете отдельную дорогу. Расстояние до центра Кемера, которое составляет около четырёх километров, служит другим ориентиром. Удобство ежедневных поездок лучше оценивать по маршруту до конкретного побережья, куда вы хотите отправляться."
      },
      {
        "question": "Можно ли завтракать и ужинать дома?",
        "answer": "Да. В открытой кухне можно приготовить горячую еду, заварить чай или сделать фильтр- кофе. Есть холодильник для продуктов и посудомоечная машина. Если в вашей семье кто- то пользуется определённой кухонной принадлежностью, уточните её наличие заранее. Тогда станет понятнее, что действительно стоит положить в багаж."
      },
      {
        "question": "Подойдёт ли вилла гостям с ограниченной подвижностью?",
        "answer": "Это зависит от конкретных потребностей. Напишите, важен ли вход без ступеней, спальня на определённом этаже, ширина прохода или устройство душа. Попросите описание и фотографию нужного участка. По этим данным вы сможете принять решение именно для своего случая и заранее представить путь от места высадки до комнаты."
      },
      {
        "question": "Как запросить свободные даты?",
        "answer": "Укажите даты заезда и выезда, количество взрослых, число и возраст детей. Добавьте одно или два условия, без которых дом вам не подойдёт. Если возможны другие даты, напишите и их. Для компании, которая прилетает разными рейсами, полезно сразу уточнить, кто получает ключи и когда доберутся остальные гости."
      }
    ],
    "closingTitle": "Спланируйте отдых в Minta Hills",
    "closingParagraphs": [
      "Выберите вечера, которые хотелось бы провести вместе, и оставьте в расписании место для простого утра дома. Отсюда можно поехать в древний город, провести день у моря или остаться в саду с видом на горы. Проверьте даты для всего состава вашей семьи. Если для решения нужны фотография конкретной комнаты или сведения о дороге, свяжитесь с нами до подтверждения поездки.",
      "Когда поездка близится к завершению, оставьте время на маленькое семейное дело. Например, запишите по одному месту, куда каждому хотелось бы вернуться, и по одному блюду, которое вы попробовали дома или в городе. В следующий раз этот короткий список подскажет, на какое время планировать отпуск, кому доверить первый ужин и какой день оставить свободным. Вместо общего впечатления от Антальи у вас останутся конкретные воспоминания о нескольких днях, проведённых вместе в Кемере."
    ],
    "closingAction": {
      "type": "link",
      "text": "Посмотреть наличие мест на мои даты",
      "href": "https://minta-hills-kemer.rezervasyonal.com/ru/?language=ru"
    }
  },
  "de": {
    "seoTitle": "Villen in Kemer für Familien – Minta Hills, Antalya",
    "metaDescription": "Entdecken Sie die Villen von Minta Hills in Arslanbucak bei Kemer. Drei Schlafzimmer für bis zu sechs Gäste, Orangenhain und Infos zur Anreise. Termine anfragen.",
    "imageAlt": "Minta Hills Villa mit Balkonen und Garten",
    "title": "Villen in Kemer für den Familienurlaub bei Minta Hills",
    "excerpt": "Entdecken Sie die Villen von Minta Hills in Arslanbucak bei Kemer. Drei Schlafzimmer für bis zu sechs Gäste, Orangenhain und Infos zur Anreise. Termine anfragen.",
    "intro": "Wer nach Villen in Kemer sucht, hat oft schon eine Vorstellung vom ersten Morgen. Einer setzt Kaffee auf, zwei schlafen noch, auf dem Balkon ist Platz für die erste Tasse. Bei Minta Hills wohnen Sie in Arslanbucak, einem Ortsteil von Kemer in der Provinz Antalya in der Türkei. Acht Häuser stehen hier in einem Orangenhain vor der Kulisse des Beygebirges. Jede Villa hat drei Schlafzimmer, eine offene Küche und Platz für bis zu sechs Personen. Zum Meer unternehmen Sie von hier aus einen Ausflug.",
    "primaryAction": {
      "type": "link",
      "text": "Verfügbarkeit prüfen",
      "href": "https://minta-hills-kemer.rezervasyonal.com/en/?language=en"
    },
    "blocks": [
      {
        "type": "h2",
        "text": "Wo liegt Minta Hills in Kemer?"
      },
      {
        "type": "p",
        "text": "Geben Sie für die Anreise Arslanbucak Mahallesi, 282. Sokak, Hausnummer 10, Kemer ein. Die Ortsangabe Antalya allein führt leicht zu einem falschen Eindruck von der Lage, weil sie sowohl die Stadt als auch die Provinz bezeichnen kann. Vom Grundstück bis ins Zentrum von Kemer sind es nach Angaben des Hauses etwa vier Kilometer. Wer gerne abends im Ort essen geht und morgens zwischen Bäumen frühstückt, kann beides gut in denselben Urlaub einbauen."
      },
      {
        "type": "p",
        "text": "Überlegen Sie bei einem Blick auf die Karte, welchen Weg Sie tatsächlich jeden Tag zurücklegen möchten. Eine Familie verbringt den Vormittag gern am Strand und kehrt zum Mittagessen ins Haus zurück. Eine andere fährt erst am späten Nachmittag in den Ort und bleibt bis nach dem Abendessen. Für die erste Familie zählt die Strecke zum gewählten Strand. Für die zweite ist die Rückfahrt am Abend wichtiger. Beides lässt sich leichter beurteilen, wenn man vom Eingang der Villa aus plant."
      },
      {
        "type": "p",
        "text": "Die Lage am Fuß der Berge prägt auch die Tage, an denen Sie gar nicht losfahren. Beim Frühstück lässt sich beobachten, wie sich das Licht auf den Berghängen verändert. Kinder können mit einem Erwachsenen die Umgebung des Hauses erkunden, während jemand am Tisch die Karte für morgen ausbreitet. Wenn Ihnen solche Stunden wichtig sind, schauen Sie sich die Gartenbilder ebenso sorgfältig an wie die Schlafzimmer. Sie zeigen den Teil Ihrer Unterkunft, den Sie mit keinem Ausflug erreichen müssen."
      },
      {
        "type": "h2",
        "text": "Wie ist eine Villa bei Minta Hills aufgeteilt?"
      },
      {
        "type": "p",
        "text": "Jedes der acht Häuser hat denselben Grundriss mit 145 Quadratmetern Wohnfläche. Küche und Wohnbereich gehen ineinander über. Hinzu kommen drei getrennte Schlafzimmer, zwei Badezimmer, drei Toiletten und drei Balkone. Bei der Wahl einer Unterkunft in Kemer hilft es, sich die Räume in der Reihenfolge eines Ferientages vorzustellen. Wo frühstücken Sie, wo zieht sich ein müdes Kind zurück, und wo sitzen die Erwachsenen, wenn am Abend noch lange niemand schlafen möchte?"
      },
      {
        "type": "h3",
        "text": "Welche Betten stehen zur Verfügung?"
      },
      {
        "type": "p",
        "text": "In einer Villa gibt es zwei Doppelbetten und zwei Einzelbetten. Für Eltern mit zwei Kindern und zwei Großeltern ergibt sich daraus eine naheliegende Verteilung. Die Erwachsenen nutzen die Doppelbetten, die Kinder die beiden Einzelbetten. Vier Freunde können ebenfalls jeweils ein eigenes Bett haben, sofern die Zimmeraufteilung zu ihnen passt. Sechs Erwachsene mit dem Wunsch nach sechs einzelnen Betten haben einen anderen Bedarf. Besprechen Sie deshalb vor der Anfrage, wer mit wem ein Zimmer teilen möchte."
      },
      {
        "type": "p",
        "text": "Die Lage der Schlafplätze kann ebenso wichtig sein wie ihre Zahl. Wenn ein Familienmitglied nachts häufiger aufsteht, interessiert eher der Weg zum Bad. Wer morgens als Erster aufbricht, möchte vielleicht wissen, wie die Schlafzimmer zum Wohnraum liegen. Fragen Sie nach einem Foto des konkreten Übergangs, falls das für Ihre Entscheidung wichtig ist. Bei einem Aufenthalt mit Kleinkind lohnt es sich außerdem, ein benötigtes Kinderbett ausdrücklich für den gewählten Reisezeitraum anzufragen."
      },
      {
        "type": "h3",
        "text": "Was kann man in der Küche zubereiten?"
      },
      {
        "type": "p",
        "text": "Das elektrische Kochfeld, der Backofen und die Mikrowelle lassen Ihnen die Wahl zwischen einem schnellen Frühstück und einem gekochten Abendessen. Zum Kühlen stehen ein Kühlschrank und für den Abwasch eine Spülmaschine bereit. Wer gern Filterkaffee trinkt, findet eine entsprechende Maschine. Für Tee gibt es einen Teebereiter und einen Wasserkocher. Am ersten Tag genügt oft ein Einkauf für den Abend und den nächsten Morgen. Danach wissen Sie bereits, wie häufig Sie überhaupt zu Hause essen wollen."
      },
      {
        "type": "p",
        "text": "Ein langer Tischabend beginnt manchmal mit sehr wenig Aufwand. Jemand schneidet Tomaten auf, ein anderer wärmt Brot auf, die Kinder suchen die Bilder vom Ausflug heraus. Durch die offene Küche können Sie an der Unterhaltung teilnehmen, während das Essen fertig wird. Falls Sie auf einen bestimmten Küchengegenstand angewiesen sind, fragen Sie das Team vor der Abreise danach. So nehmen Sie nur das mit, was Sie für die eigenen Gewohnheiten tatsächlich brauchen."
      },
      {
        "type": "link",
        "text": "Ausstattung und Bilder der Wohnräume ansehen",
        "href": "/de/villen"
      },
      {
        "type": "h2",
        "text": "Familienvillen in Kemer für kleine und große Reisegruppen"
      },
      {
        "type": "p",
        "text": "Die passende Familienvilla erkennen Sie am ehesten an einem ganz normalen Nachmittag. Ein Kind schläft, ein anderes möchte etwas essen, die Großeltern würden sich gerne eine Weile unterhalten. In einem Haus mit getrennten Schlafzimmern und gemeinsamem Wohnbereich lässt sich dafür Platz finden. Am Abend treffen sich alle wieder zum Essen. Gerade wenn die Familie sonst in verschiedenen Städten lebt, kann ein solcher Nachmittag mehr bedeuten als ein weiterer Punkt auf dem Ausflugsprogramm."
      },
      {
        "type": "h3",
        "text": "Unterwegs mit jüngeren Kindern"
      },
      {
        "type": "p",
        "text": "Nach einer langen Anreise hilft ein einfacher erster Abend. Richten Sie den Schlafplatz ein und legen Sie die Dinge bereit, die Ihr Kind morgens sucht. Erkunden Sie anschließend gemeinsam, welche Türen zum Balkon und welche in die Schlafzimmer führen. Ein vertrautes Buch oder ein Spiel am Küchentisch gibt dem Ankommen eine kleine Struktur. Für aufwendige Unternehmungen bleibt am nächsten Tag Zeit, wenn alle wissen, wie die neue Umgebung aussieht. Benötigen Sie Angaben zu Treppen, Schwellen, Balkontüren oder einem Hochstuhl, beschreiben Sie möglichst genau, was Ihnen wichtig ist. Die Frage, ob ein Kinderwagen vom Ausstieg am Auto bis zum Wohnraum getragen werden muss, ist leichter konkret zu beantworten als die allgemeine Frage nach der Eignung für Familien. Planen Sie auch Strandtage mit demselben Blick. Wer nachmittags ein schlafendes Kind trägt, wird den Rückweg anders beurteilen als ein Paar mit leichtem Gepäck."
      },
      {
        "type": "h3",
        "text": "Ferien mit Jugendlichen und Großeltern"
      },
      {
        "type": "p",
        "text": "Bei einer Reise mit mehreren Generationen darf der gemeinsame Teil des Tages klein sein. Ein langes Frühstück oder ein fest vereinbartes Abendessen schafft einen verlässlichen Treffpunkt. Dazwischen gehen zwei Personen ans Meer, jemand bleibt mit einem Buch auf dem Balkon, und die Jugendlichen entscheiden später, ob sie mit in den Ort kommen. Für einen solchen Urlaub ist die eigene Küche wertvoll, weil ein spätes Frühstück den Tagesplan der anderen kaum berührt."
      },
      {
        "type": "p",
        "text": "Ist ein Angehöriger auf kurze Wege angewiesen, klären Sie die Lage des benötigten Schlafzimmers und Badezimmers vorab. Fragen Sie nach dem Zugang zum Haus, möglichen Stufen und der Gestaltung des Duscheinstiegs. Für einen Ausflug setzen Sie am besten einen Treffpunkt fest, an dem auch jemand warten kann, der früher zurück möchte. So entscheidet jede Person selbst, wie weit sie mitgeht, und das gemeinsame Essen findet trotzdem wie geplant statt."
      },
      {
        "type": "h2",
        "text": "Der Orangenhain und die Zeit im Freien"
      },
      {
        "type": "p",
        "text": "Zum Gelände von Minta Hills gehören rund zwanzigtausend Quadratmeter mit Orangenbäumen. Diese Fläche umfasst die Anlage mit ihren acht Villen. Für die Nutzung einer einzelnen Villa sind die Balkone besonders interessant. Hier können Sie morgens kurz mit der ersten Tasse Tee nach draußen gehen oder sich später zurückziehen, wenn drinnen gekocht wird. In der Galerie vermitteln die Übersichtsaufnahmen ein Gefühl dafür, wie die Häuser zum Garten und zum Schwimmbecken liegen."
      },
      {
        "type": "p",
        "text": "Das Schwimmbecken auf dem Gelände wird für die Sommermonate beschrieben. Fragen Sie für Ihren Aufenthalt nach den aktuellen Nutzungszeiten, wenn Sie Ihre Reise vor allem zum Schwimmen planen. Ein Tag am Becken passt gut zu einem ruhigen Mittagessen im Haus. Am Strand werden Essen, Schatten und die Fahrt zurück etwas anders organisiert. Wer zwischen beiden Tagen abwechselt, erlebt die Küste und hat zugleich Gelegenheit, den Garten zu genießen, für den er diese Lage ausgesucht hat."
      },
      {
        "type": "p",
        "text": "In der Anlage gibt es auch eine Cafeteria. Erkundigen Sie sich nach Angebot und Öffnungszeiten, wenn Sie dort zu einer bestimmten Zeit essen oder eine Pause einlegen möchten. Manchmal passt eine kleine Mahlzeit in der Villa besser. Gerade mit Kindern ist es angenehm, etwas zubereiten zu können, sobald jemand Hunger bekommt. Wer später aus Kemer zurückkehrt, kann sich an den Tisch dazusetzen, ohne dass der ganze Nachmittag auf eine gemeinsame Uhrzeit zugeschnitten werden muss."
      },
      {
        "type": "h2",
        "text": "Anreise vom Flughafen und Wege vor Ort"
      },
      {
        "type": "p",
        "text": "Für die Strecke vom Flughafen Antalya gibt Minta Hills ungefähr sechzig Kilometer an. Die tatsächliche Fahrzeit hängt unter anderem von der Route und der Verkehrslage ab. Rechnen Sie bei der Ankunft außerdem Zeit für das Gepäck und gegebenenfalls die Fahrzeugübernahme ein. Reisen zwei Teile der Familie mit verschiedenen Flügen an, sollten beide dieselbe Adresse und denselben Kartenpunkt erhalten. Klären Sie, wer zuerst ankommt und wie die Schlüsselübergabe für den betreffenden Abend vorgesehen ist."
      },
      {
        "type": "p",
        "text": "Ohne eigenes Fahrzeug empfiehlt es sich, Hinweg und Rückweg gemeinsam zu betrachten. Eine Fahrt ins Zentrum am Vormittag beantwortet noch nicht die Frage, wie Sie nach dem Abendessen wieder zur Villa gelangen. Legen Sie zuerst das konkrete Ziel fest und erkundigen Sie sich dann nach den Möglichkeiten für beide Richtungen. Wenn ein Elternteil mit einem Kind eher zurückfahren möchte, können Sie diese zusätzliche Fahrt gleich bei der Planung berücksichtigen."
      },
      {
        "type": "p",
        "text": "Bewahren Sie neben der Buchungsbestätigung auch die Kontaktdaten des Hauses auf. Auf der Kontaktseite finden Sie die Anschrift in Arslanbucak und die Genehmigungsnummer 07-3022. Wenn ein Fahrer nach dem Ziel fragt oder ein Familienmitglied später nachkommt, können Sie diese Seite weitergeben. Das ist besonders hilfreich, wenn bei der Suche auf der Karte mehrere ähnlich klingende Namen erscheinen und Sie den richtigen Eingang am Abend bei Dunkelheit finden möchten."
      },
      {
        "type": "link",
        "text": "Lage und Wegbeschreibung aufrufen",
        "href": "/de/kontakt"
      },
      {
        "type": "h3",
        "text": "Phaselis zwischen antiker Straße und Hafen"
      },
      {
        "type": "p",
        "text": "Minta Hills nennt für die antike Stadt Phaselis eine Entfernung von etwa zwölf Kilometern. Dort lässt sich nachvollziehen, wie drei Häfen das Leben einer Handelsstadt geprägt haben. Suchen Sie beim Spaziergang die Verbindung zwischen Hafen und Straße oder schauen Sie sich an, wie das Wasser über ein Aquädukt in die Stadt gelangte. Kinder finden oft leichter Zugang, wenn sie sich vorstellen, mit einem Schiff anzukommen und ihre Waren durch die Stadt zu tragen."
      },
      {
        "type": "p",
        "segments": [
          {
            "text": "Informieren Sie sich vor dem Aufbruch über "
          },
          {
            "text": "die Besuchszeiten für den jeweiligen Tag",
            "href": "https://muze.gov.tr/muze-detay?distId=PHS&sectionId=PHS01"
          },
          {
            "text": ". Wenn Ihre Gruppe unterschiedlich schnell unterwegs ist, vereinbaren Sie ein Stück des Weges als gemeinsame Runde und lassen den Rest offen. Wer fotografiert, kann länger an einem Detail verweilen. Wer schon genug gesehen hat, kann sich mit den anderen am vereinbarten Ort treffen. Zurück im Haus ist dann noch Zeit für ein spätes Mittagessen und die Frage, welches Bild alle als Erinnerung behalten möchten."
          }
        ]
      },
      {
        "type": "h3",
        "text": "Ein Abend in Kemer oder ein Tag in den Bergen"
      },
      {
        "type": "p",
        "text": "Ein Besuch im Zentrum braucht kein ausführliches Programm. Sie können etwas essen, am Wasser entlanggehen und den Kindern Zeit für einen eigenen kleinen Wunsch lassen. Fahren mehrere Personen gemeinsam los, vereinbaren Sie einen leicht erkennbaren Treffpunkt. Das ist besonders praktisch, wenn sich ein Teil der Familie schon für ein Restaurant entschieden hat und der andere noch ein wenig durch den Ort gehen möchte. Die Rückfahrt nach Arslanbucak können Sie danach gemeinsam antreten."
      },
      {
        "type": "p",
        "text": "Für einen anderen Ausflug nennt die Unterkunft die Olympos-Seilbahn in ungefähr achtzehn Kilometern Entfernung und die Feuer von Yanartaş bei Çıralı in etwa fünfunddreißig Kilometern. Prüfen Sie für eine Bergfahrt den Betrieb am Reisetag. Bei einem späteren Besuch in Çıralı spielt vor allem die Rückfahrt eine Rolle. Wenn nur ein Tag frei ist, wählen Sie das Ziel, das Sie wirklich interessiert. Dann müssen Sie einen schönen Moment unterwegs nicht wegen des nächsten Termins abbrechen."
      },
      {
        "type": "h2",
        "text": "Ein Wochenende oder eine Woche in der Villa"
      },
      {
        "type": "h3",
        "text": "Eine Idee für zwei Übernachtungen"
      },
      {
        "type": "p",
        "text": "Wer am Freitagabend ankommt und am Sonntag wieder fährt, hat vor allem den Samstag zur freien Verfügung. Entscheiden Sie gemeinsam, wie Sie diesen Tag am liebsten beginnen würden. Vielleicht möchten Sie ausgiebig frühstücken und später nach Kemer fahren. Vielleicht steht Phaselis im Mittelpunkt und das Frühstück fällt zuerst klein aus. In beiden Fällen lässt sich der Nachmittag als Zeit im Haus freihalten. Dann bleibt aus einem kurzen Aufenthalt auch die Erinnerung an den Ort, an dem Sie gewohnt haben."
      },
      {
        "type": "p",
        "text": "Erkundigen Sie sich früh nach den Zeiten und dem Ablauf für Ankunft und Abreise. Bei einer kurzen Reise beeinflussen diese Angaben die Tagesplanung besonders stark. Wenn am Sonntag ein früher Flug wartet, können Sie nach dem Abendessen fast alles einpacken und nur die Frühstückssachen bereitlegen. Fahren Sie mit dem Auto weiter, lohnt sich ein Blick auf die geplante Strecke, bevor Sie sich für einen zusätzlichen Halt entscheiden. Auf diese Weise endet der Urlaub so ruhig, wie er begonnen hat."
      },
      {
        "type": "h3",
        "text": "Eine Woche gemeinsam wohnen"
      },
      {
        "type": "p",
        "text": "Bei einer ganzen Woche können Sie Ausflüge verteilen. Ein Vormittag in Phaselis, ein Abend im Zentrum und ein Tag an der Küste müssen nicht aufeinander folgen. Dazwischen bleibt die Möglichkeit, die Einkäufe in Ruhe zu erledigen oder einfach bis zum späten Frühstück zu lesen. Die Waschmaschine im Haus kann bei einem längeren Aufenthalt das Gepäck verkleinern. Wer in der Wochenmitte einmal wäscht, braucht für Kinder und Erwachsene weniger Wechselkleidung mitzunehmen."
      },
      {
        "type": "p",
        "text": "Teilen sich zwei Haushalte die Villa, sprechen Sie kurz über gemeinsame Einkäufe. Wasser, Obst, Brot, Tee und Kaffee lassen sich meist unkompliziert zusammen besorgen. Für Ausflüge, an denen nur ein Teil der Gruppe teilnimmt, kann jeder seine eigenen Mahlzeiten planen. Ein fester Abend, an dem alle zusammen kochen, ist oft schöner als die Erwartung, täglich zur gleichen Zeit am Tisch zu sitzen. Jemand darf sich ein Gericht wünschen und jemand anderes am nächsten Tag das Ausflugsziel bestimmen."
      },
      {
        "type": "h3",
        "text": "Welche Jahreszeit passt zu Ihren Plänen?"
      },
      {
        "type": "p",
        "text": "Im Sommer haben die Zimmer eine Klimaanlage. Das ist praktisch, wenn Sie früh an die Küste fahren und nachmittags eine Ruhepause in der Villa einlegen möchten. Im Winter gibt es eine Fußbodenheizung im Haus. Für eine Reise in der kühleren Jahreszeit lohnt es sich daher, auch die Bilder von Wohnraum und Küche in die Entscheidung einzubeziehen. Wer lange Abendessen und Spaziergänge plant, wird diese Räume wahrscheinlich häufiger nutzen als während eines klassischen Badeurlaubs."
      },
      {
        "type": "p",
        "text": "Für einen Aufenthalt im Frühling oder Herbst können Sie zwei halbe Tage entwerfen, die sich ohne Aufwand tauschen lassen. An einem klaren Vormittag unternehmen Sie den Ausflug, an einem anderen bleiben Sie länger im Haus. Wenn ein bestimmtes Erlebnis über die Reise entscheidet, klären Sie seine Verfügbarkeit für Ihre Daten einzeln. Die Ausstattung eines Hauses und die Betriebszeiten eines Angebots draußen beantworten zwei unterschiedliche Fragen, auch wenn beides auf denselben Urlaubsfotos erscheint."
      },
      {
        "type": "h2",
        "text": "So lesen Sie die Bilder und Angebote"
      },
      {
        "type": "p",
        "text": "Beginnen Sie mit der Übersichtsaufnahme der Anlage und gehen Sie dann in Gedanken durch einen einzigen Tag. Sehen Sie sich den Frühstücksplatz an, danach den Raum für eine Mittagspause und schließlich den Wohnbereich für einen gemeinsamen Abend. Wer eine Unterkunft mit anderen auswählt, kann jedem zwei Lieblingsbilder schicken und nach dem Grund fragen. Oft wird schon dabei deutlich, dass eine Person vor allem Ruhe sucht, während der anderen die räumliche Nähe zur Küche wichtig ist."
      },
      {
        "type": "p",
        "text": "Bei einem konkreten Angebot sollten Reisezeitraum, Zahl der Nächte und Personenzahl übereinstimmen, bevor Sie Preise vergleichen. Achten Sie auf die angegebene Währung, den Gesamtbetrag und die Bedingungen für Zahlung und Änderungen. Ist ein Detail für Ihre Entscheidung ausschlaggebend, stellen Sie dazu eine einzelne, klare Frage. Für zwei Familien könnte das die Lage zweier verfügbarer Villen zueinander sein. Für ein Paar mit später Ankunft ist vielleicht nur wichtig, wie es an diesem Abend ins Haus kommt."
      },
      {
        "type": "link",
        "text": "Fotogalerie der Villen ansehen",
        "href": "/de/galerie"
      },
      {
        "type": "h2",
        "text": "Ein Stück Antalya auf dem eigenen Tisch"
      },
      {
        "type": "p",
        "text": "Wenn Sie sich gern über das Essen mit einem Ort vertraut machen, beginnen Sie in Kemer mit einem Gericht zum Teilen. Antalya Piyazı besteht aus kleinen Bohnen mit einer besonderen Sauce auf Tahinbasis. Wer Bohnensalat vor allem mit Öl und Essig kennt, wird die cremige Konsistenz sofort bemerken. Bestellen Sie zum Kennenlernen eine Portion für mehrere Personen. Vielleicht entdecken Sie dabei genau die Zutat, die Sie für das nächste Abendessen in der Villa mitnehmen möchten."
      },
      {
        "type": "p",
        "text": "Ein weiterer Geschmack aus Antalya ist Hibeş. Dafür werden unter anderem Sesampaste, Zitrone und Knoblauch verwendet. Die gewürzte Mischung passt als Vorspeise auf den Tisch oder zu gekochten Kartoffeln. Sie können das zum Anlass für ein unkompliziertes gemeinsames Essen nehmen. Jemand kümmert sich um die Kartoffeln, jemand anderes schneidet das Brot, und die Kinder dürfen zuerst probieren. Bereiten Sie eine milde Variante zu und geben Sie den schärferen Teil separat auf den Tisch, wenn Ihre Familie unterschiedliche Vorlieben hat."
      },
      {
        "type": "p",
        "text": "Für den nächsten Morgen können Sie nach Turunç Reçeli Ausschau halten, einer Konfitüre aus Bitterorangen. Ein kleines Glas reicht zum Kennenlernen. Probieren Sie etwas davon auf Brot und beim zweiten Frühstück zusammen mit einem Stück Käse. So holen Sie sich einen Geschmack der Region ins Haus, der auch an einem ruhigen Morgen ohne Ausflugsprogramm zu diesem Ort passt. Und wenn später jemand zu Hause fragt, was in Kemer besonders war, haben Sie vielleicht eine andere Antwort als nur das Wetter oder den Strand."
      },
      {
        "type": "h3",
        "text": "Der erste Einkauf nach der Ankunft"
      },
      {
        "type": "p",
        "text": "Fliegen die ersten Familienmitglieder schon am Nachmittag ein, während die anderen erst abends eintreffen, können sie den ersten Einkauf übernehmen. Dafür braucht es keine lange Liste. Fragen Sie jeden Haushalt nach einem Frühstückswunsch und legen Sie eine einfache Mahlzeit für den Ankunftstag fest. So füllt sich der Kühlschrank mit Dingen, die tatsächlich gegessen werden. Wer später mit müden Kindern ankommt, kann gleich etwas auf den Tisch stellen, statt im unbekannten Ort noch ein ganzes Abendessen organisieren zu müssen."
      },
      {
        "type": "p",
        "text": "Für die restlichen Tage lassen Sie im Einkaufsplan Platz. Vielleicht entdecken Sie auf dem ersten Ausflug etwas, das Sie am nächsten Abend zu Hause ausprobieren möchten. Vielleicht gefällt allen das Abendessen im Ort so gut, dass die Gruppe dort ein zweites Mal essen will. Im Haus stehen Ihnen beide Möglichkeiten offen. Ein kleiner Bestand an haltbaren Zutaten und ein paar frische Einkäufe nach Bedarf passen oft besser zu einem Urlaub als ein Großeinkauf für jeden einzelnen Tag."
      },
      {
        "type": "h2",
        "text": "Wenn zwei Familien unterschiedlich lange bleiben"
      },
      {
        "type": "p",
        "text": "Nicht alle gemeinsamen Reisen beginnen und enden am selben Tag. Vielleicht kommen die Großeltern für ein langes Wochenende, während Eltern und Kinder eine ganze Woche bleiben. Oder zwei Freunde stoßen erst zur Mitte der Reise dazu. Schreiben Sie kurz auf, wie viele Personen in jeder Nacht im Haus schlafen und welche Betten sie brauchen. Dann können Sie genau diese Belegung anfragen. Wichtig ist vor allem der Zeitraum, in dem alle gleichzeitig vor Ort sind, auch wenn es nur eine einzige Nacht betrifft."
      },
      {
        "type": "p",
        "text": "Braucht Ihre Gruppe zeitweise ein zweites Haus, nennen Sie die betreffenden Daten einzeln. Erklären Sie, ob die Häuser möglichst nah beieinander liegen sollen und wer auch nach dem Teilaufenthalt der anderen bleibt. So kann das Team nach den passenden Möglichkeiten schauen. Teilen Sie die Antwort anschließend mit beiden Haushalten. Jeder weiß dann, für wann er die Bestätigung aufbewahren und mit wem er sich am Eingang treffen soll."
      },
      {
        "type": "p",
        "text": "Wenn Sie für einen Teil der Reise arbeiten möchten, denken Sie auch an die gemeinsamen Räume. Wo würden Sie während eines Gesprächs sitzen, und könnte die Familie währenddessen die Küche nutzen? Fragen Sie nach der Verbindung an dem Platz, den Sie im Sinn haben. Legen Sie für wichtige Termine ein Zeitfenster fest und halten Sie sich danach einen Spaziergang oder ein gemeinsames Essen frei. So bleibt der Arbeitstag überschaubar, auch wenn Laptop und Urlaubsbuch im selben Koffer liegen."
      }
    ],
    "faqTitle": "Häufige Fragen zum Aufenthalt in Kemer",
    "faqs": [
      {
        "question": "Liegt Minta Hills direkt am Meer?",
        "answer": "Minta Hills liegt im Ortsteil Arslanbucak im Landesinneren. Sie wohnen zwischen Orangenbäumen mit Blick in Richtung Berge. Für den Strand planen Sie eine Fahrt ein. Die Entfernung von rund vier Kilometern bezieht sich auf das Zentrum von Kemer. Die Strecke zum Wasser richtet sich danach, welchen Strand Sie für den Tag wählen."
      },
      {
        "question": "Gibt es in jedem Haus ein eigenes Bad für jedes Schlafzimmer?",
        "answer": "In jeder Villa verteilen sich zwei Badezimmer und drei Toiletten auf ein Haus mit drei Schlafzimmern. Wenn mehrere Personen am selben Abend ausgehen möchten, können zwei Badezimmer gleichzeitig genutzt werden. Sind ein besonders kurzer Weg oder ein bestimmter Zugang wichtig, erkundigen Sie sich vor der Buchung nach der genauen Lage im Haus."
      },
      {
        "question": "Wie fragen wir für mehr als sechs Personen an?",
        "answer": "Ein Haus ist für bis zu sechs Gäste vorgesehen. Teilen Sie dem Team für eine größere Gruppe mit, wie viele Erwachsene und Kinder reisen und welche Personen zusammen wohnen sollen. Fragen Sie nach zwei Villen für dieselben Nächte. Wünschen Sie eine bestimmte Lage zueinander, nennen Sie das bei der Anfrage ausdrücklich."
      },
      {
        "question": "Können wir unsere Mahlzeiten selbst zubereiten?",
        "answer": "Ja. Jedes Haus hat eine offene Küche mit Kochfeld, Backofen, Mikrowelle und Kühlschrank. Kaffee und Tee lassen sich ebenfalls zubereiten. Bei einer Lebensmittelunverträglichkeit oder einem besonderen Bedarf an Kochgeschirr können Sie vorab gezielt nachfragen. So wissen Sie, welche Ihrer gewohnten Dinge Sie für den Aufenthalt selbst mitbringen möchten."
      },
      {
        "question": "Welche Angaben braucht das Team für eine Anfrage?",
        "answer": "Nennen Sie das Datum der Anreise, das Datum der Abreise sowie Anzahl und Alter der mitreisenden Kinder und die Zahl der Erwachsenen. Ergänzen Sie Wünsche, die für die Auswahl entscheidend sind. Wenn Sie bei den Reisetagen flexibel sind, schreiben Sie auch den zweiten möglichen Zeitraum auf. Eine gemeinsame Antwort lässt sich leichter mit allen Beteiligten besprechen."
      }
    ],
    "closingTitle": "Ihren Aufenthalt bei Minta Hills planen",
    "closingParagraphs": [
      "Ein Haus in Kemer kann der Ausgangspunkt für antike Hafenstädte und Tage an der Küste sein. Es kann ebenso gut der Ort sein, an dem drei Generationen endlich einmal wieder zusammen frühstücken. Wählen Sie die Tage, die zu Ihrer Reise passen, und teilen Sie uns mit, wer mitkommt. Gemeinsam können wir die offenen Fragen klären, vom passenden Schlafplatz bis zur Ankunft in Arslanbucak."
    ],
    "closingAction": {
      "type": "link",
      "text": "Freie Reisetermine prüfen – Buchungskalender auf Englisch",
      "href": "https://minta-hills-kemer.rezervasyonal.com/en/?language=en"
    }
  }
} as const satisfies Record<BlogLocale, VillaBlogContent>;
