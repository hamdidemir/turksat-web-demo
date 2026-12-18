// Service-specific content for the Features tab. Keep these keys aligned with categories.ts.
export type FeatureCard = [heading: string, description: string];
export interface ServiceFeatureContent {
  intro: string;
  features: FeatureCard[];
  planning: string;
  section: { title: string; items: FeatureCard[] };
  uses: FeatureCard[];
}

export const serviceFeatureContent: Record<string, ServiceFeatureContent> = {
  "TürksatNet Ka-Bant İnternet": {
    "intro": "Ka-Bant uydu kapasitesiyle evler, işletmeler ve uzak sahalar için internet erişimi.",
    "features": [
      [
        "Spot hüzme kapasitesi",
        "Frekansların farklı hüzmelerde yeniden kullanılması, bölgesel kapasitenin verimli değerlendirilmesini sağlar."
      ],
      [
        "DVB-S2X erişimi",
        "Uyumlu modemlerde adaptif modülasyon ve kodlama, değişen RF koşullarına göre taşıyıcı verimliliğini destekler."
      ],
      [
        "Yağış etkisi",
        "Ka-Bant bağlantılarında yağış zayıflaması ve hedef kullanılabilirlik anten ve güç seçiminde dikkate alınır."
      ],
      [
        "Adaptif bağlantı",
        "Uyumlu platformlarda adaptif modülasyon ve kodlama, değişen sinyal koşullarında bağlantının korunmasına yardımcı olur."
      ],
      [
        "Kapasite paylaşımı",
        "İleri ve dönüş yönü hizmet profilleri kullanıcı yoğunluğu ve uygulama türüne göre planlanabilir."
      ],
      [
        "Merkezi izleme",
        "Terminalin erişilebilirliği, sinyal kalitesi ve trafik kullanımı hizmet kapsamına göre takip edilebilir."
      ]
    ],
    "planning": "Lokasyonun spot hüzme içindeki konumu, ileri ve dönüş yönü trafik talebi ve yağış koşulları link bütçesiyle değerlendirilir. Terminal ve hizmet paketi, elde edilen bağlantı marjı ile hedeflenen kullanılabilirliğe göre seçilir.",
    "section": {
      "title": "Teknoloji seçenekleri",
      "items": [
        [
          "Spot hüzme",
          "Kapasitenin bölgesel olarak yeniden kullanılması; hizmet profili kapsama ve talebe göre belirlenir. Hüzme sınırları ve bölgesel kapasite doluluğu hizmet uygunluğunda belirleyicidir."
        ],
        [
          "Terminal",
          "Anten, RF birimi ve modem birlikte seçilir. RF birimi, anten ve modem uyumluluğu kurulum öncesinde doğrulanır."
        ],
        [
          "Kurulum",
          "Açık uydu görüşü ve uygun enerji altyapısı değerlendirilir. Antenin önü açık olmalı; montaj, kablolama ve topraklama saha koşullarına uygun düzenlenmelidir."
        ]
      ]
    },
    "uses": [
      [
        "Kırsal yerleşimler",
        "Fiber erişimi olmayan ev ve küçük işletmelere internet bağlantısı."
      ],
      [
        "Uzak ofisler",
        "Saha personelinin e-posta, dosya paylaşımı ve kurum uygulamalarına erişimi."
      ],
      [
        "Eğitim noktaları",
        "Okullarda eğitim içeriklerine ve çevrim içi hizmetlere erişim."
      ]
    ]
  },
  "TürksatNet Ku-Bant İnternet": {
    "intro": "Ku-Bant uydu altyapısıyla kapsama ve terminal gereksinimlerine göre planlanan internet bağlantıları.",
    "features": [
      [
        "Ku-Bant kapsaması",
        "Geniş hüzmeler ve bölgesel kapsama seçenekleri, farklı ülkelerdeki sabit terminallerin bağlantı planlamasına imkân verir."
      ],
      [
        "RF uyumluluğu",
        "BUC, LNB ve modem frekans aralıkları seçilen uydu ve polarizasyonla uyumlu olmalıdır."
      ],
      [
        "Bağlantı bütçesi",
        "Anten kazancı, çıkış gücü ve yağış marjı birlikte değerlendirilerek hedef veri hızına uygun terminal belirlenir."
      ],
      [
        "Modem altyapısı",
        "Uygun platformlarda DVB-S2/S2X teknolojileri ve farklı dönüş kanalı seçenekleri değerlendirilebilir."
      ],
      [
        "Kapasite modelleri",
        "Paylaşımlı ağlar veya sürekli veri akışı gerektiren projeler için tahsisli taşıyıcılar planlanabilir."
      ],
      [
        "Platform esnekliği",
        "Sabit parabolik antenlerin yanı sıra uygun taşınabilir ve hareketli terminal alternatifleri değerlendirilebilir."
      ]
    ],
    "planning": "Hizmet bölgesi ve uydu kapsaması doğrulandıktan sonra anten çapı, RF gücü, polarizasyon ve modem seçimi yapılır. İki yönlü trafik profili ve yağmur zayıflaması hesaba katılarak tahsisli veya paylaşımlı kapasite boyutlandırılır.",
    "section": {
      "title": "Bağlantı planlama",
      "items": [
        [
          "Kapsama",
          "Hizmet bölgesi uydu hüzmesine göre değerlendirilir. Hüzme kenarındaki lokasyonlarda ek bağlantı marjı gerekebilir."
        ],
        [
          "RF ekipmanı",
          "Anten çapı ve güç bağlantı bütçesine göre seçilir. Doğrusal polarizasyon ve çapraz polarizasyon uyumu da değerlendirilir."
        ],
        [
          "Kapasite",
          "Uygulamanın gönderim ve alım ihtiyacına göre planlanır. Simetrik ve asimetrik trafik profilleri ayrı ayrı hesaplanabilir."
        ]
      ]
    },
    "uses": [
      [
        "Saha ofisleri",
        "Şantiye ve geçici çalışma alanlarının merkez ile haberleşmesi."
      ],
      [
        "Kurumsal erişim",
        "Farklı bölgelerdeki şubelerin internet ve özel IP ağına erişmesi."
      ],
      [
        "Uzak tesisler",
        "Karasal transmisyonu olmayan üretim veya lojistik tesislerinin bağlantısı."
      ]
    ]
  },
  "Bireysel Uydu İnterneti": {
    "intro": "Karasal geniş bant erişiminin sınırlı olduğu yerlerde uydu üzerinden günlük internet kullanımı.",
    "features": [
      [
        "Ev interneti",
        "Karasal geniş bant erişiminin sınırlı olduğu konutlarda günlük internet uygulamalarına erişim sağlanabilir."
      ],
      [
        "Yerel Wi-Fi",
        "Uydu modemine bağlanan yönlendiriciyle evdeki telefon, bilgisayar ve diğer cihazlar ortak bağlantıyı kullanabilir."
      ],
      [
        "Uygulama performansı",
        "Paket kapasitesi ve uydu gecikmesi, görüntülü görüşme ve etkileşimli uygulamaların deneyimini etkileyebilir."
      ],
      [
        "Paket seçimi",
        "Evdeki cihaz sayısına ve web, video, dosya aktarımı gibi kullanım alışkanlıklarına uygun erişim profili seçilebilir."
      ],
      [
        "Kablolu ve kablosuz erişim",
        "Uydu modemine Ethernet üzerinden bilgisayar veya yerel Wi-Fi yönlendiricisi bağlanabilir."
      ],
      [
        "Bağımsız kurulum",
        "Yerel fiber ve DSL altyapısına ihtiyaç duymadan, uygun uydu kapsaması ve enerji bulunan noktalarda bağlantı kurulabilir."
      ]
    ],
    "planning": "Anten montaj noktası, uydu görüşü, elektrik beslemesi ve iç mekâna modem kablolaması kurulumdan önce değerlendirilir. Hizmet paketi eşzamanlı kullanıcı sayısı, günlük kullanım ve veri tüketimi dikkate alınarak seçilir; gecikmeye duyarlı uygulamaların davranışı da göz önünde bulundurulur.",
    "section": {
      "title": "Evde bağlantı",
      "items": [
        [
          "Günlük kullanım",
          "Web, eğitim ve iletişim uygulamalarına erişim. Web ve mesajlaşmanın yanı sıra uzaktan izleme gibi düşük bant genişlikli uygulamalar da değerlendirilebilir."
        ],
        [
          "Ev ağı",
          "Modem üzerinden yerel kablolu veya kablosuz ağ kurulabilir. Ev içi kapsama, yerel yönlendiricinin konumu ve bina yapısına bağlıdır."
        ],
        [
          "Kurulum",
          "Anten için uygun görüş ve montaj alanı gerekir. Montaj tamamlandığında terminal aktivasyonu ve bağlantı testi yapılır."
        ]
      ]
    },
    "uses": [
      [
        "Evden çalışma",
        "E-posta, kurumsal portal ve görüntülü toplantı erişimi; uygulamanın gecikme toleransına göre."
      ],
      [
        "Eğitim",
        "Öğrencilerin dijital ders içeriklerine ve çevrim içi eğitim platformlarına erişimi."
      ],
      [
        "Günlük internet",
        "Web, haber, mesajlaşma ve evdeki bağlı cihazların internet kullanımı."
      ]
    ]
  },
  "Kurumsal Uydu İnterneti": {
    "intro": "Farklı lokasyonları uydu üzerinden kurumsal uygulamalara bağlayan, VPN, özel IP ve trafik önceliklendirme seçenekleriyle planlanabilen erişim.",
    "features": [
      [
        "Bağımsız erişim",
        "Karasal altyapının sınırlı olduğu lokasyonlarda uydu üzerinden ana bağlantı, mevcut hattın bulunduğu yerlerde ise yedek yol planlanabilir."
      ],
      [
        "Özel IP ağı ve VPN",
        "Kurum merkezine bağlantı, özel IP adresleme, kapalı kullanıcı grubu ve müşterinin mevcut güvenlik altyapısıyla uyumlu şekilde değerlendirilebilir."
      ],
      [
        "Esnek kapasite",
        "Lokasyon başına paylaşımlı veya tahsisli kapasite seçenekleri, Ka-Bant veya Ku-Bant kapsaması ve trafik yönlerine göre seçilebilir."
      ],
      [
        "Merkezi terminal yönetimi",
        "Terminal durumu, sinyal kalitesi, trafik kullanımı ve bağlantı alarmları uygun yönetim altyapısı üzerinden takip edilebilir."
      ],
      [
        "Uygulama öncelikleri",
        "İşlem, ses ve iş uygulamalarına öncelik tanınırken personel interneti ayrı trafik sınıfında yönetilebilir."
      ],
      [
        "Ölçeklenebilir altyapı",
        "Yeni lokasyonlar standardize edilmiş aktivasyon ve servis profilleriyle mevcut ağa dahil edilebilir. Büyüme sırasında kapasite ve yönetim kaynakları yeniden değerlendirilebilir."
      ]
    ],
    "planning": "Şube sayısı, yoğun saat trafiği, kritik uygulamalar ve mevcut IP adresleme planı birlikte incelenir. Kurumun güvenlik ve iş sürekliliği hedeflerine göre kapasite profili, VPN, trafik önceliği ve varsa karasal yedekleme politikası belirlenir.",
    "section": {
      "title": "Kurumsal erişim modelleri",
      "items": [
        [
          "Ana bağlantı",
          "Karasal erişimin sınırlı olduğu lokasyonlar. Fabrika ve şantiyelerde bağlantı, yerel erişim altyapısının tamamlanmasını beklemeden planlanabilir."
        ],
        [
          "Yedek bağlantı",
          "Mevcut karasal erişimin tamamlanması. Karasal hat sağlığı izlenerek kritik trafiğin uydu yoluna geçişi tasarlanabilir."
        ],
        [
          "Özel ağ",
          "Kurum merkezi ve uzak noktalar arasında kontrollü erişim. Kurumsal uygulamalara erişim, genel internetten ayrı bir ağ üzerinden düzenlenebilir."
        ]
      ]
    },
    "uses": [
      [
        "Şubeler",
        "Şubelerin ERP, sipariş ve kurumsal iletişim uygulamalarına erişimi."
      ],
      [
        "Üretim tesisleri",
        "Üretim planlama, bakım ve uzak izleme verilerinin merkez ile paylaşımı."
      ],
      [
        "Uzak saha ofisleri",
        "Kırsal ofis, maden ve şantiyelerde çalışma uygulamalarının desteklenmesi."
      ]
    ]
  },
  "Yedek İnternet": {
    "intro": "Karasal erişim kesintilerinde bağımsız uydu hattına geçişi destekleyen yedekleme mimarileri.",
    "features": [
      [
        "Bağımsız erişim yolu",
        "Uydu bağlantısı karasal kablo güzergâhından bağımsız bir alternatif oluşturarak ortak altyapı arızalarının etkisini azaltabilir."
      ],
      [
        "Otomatik geçiş",
        "Uyumlu yönlendiricilerde hat sağlık kontrolleriyle alternatif bağlantıya geçiş politikaları tanımlanabilir."
      ],
      [
        "Kritik uygulamalar",
        "Yedek hattın kapasitesi tüm trafiği değil, öncelikli iş uygulamalarını taşıyacak şekilde de boyutlandırılabilir."
      ],
      [
        "Geçiş hazırlığı",
        "Uydu yedek hattının hazır olma durumu ve bağlantı testleri işletme planına dahil edilebilir."
      ],
      [
        "Aktif-pasif / aktif-aktif",
        "Yedek hattın yalnızca arıza anında veya normal çalışmada da kullanılması ağ politikasına göre seçilebilir."
      ],
      [
        "Enerji bağımsızlığı",
        "Terminal, modem ve ağ cihazlarının yedek güç ihtiyacı, karasal hat kesintisinin elektrik arızasıyla birlikte yaşanabileceği durumlar için değerlendirilir."
      ]
    ],
    "planning": "Mevcut birincil bağlantı, kritik trafik akışları ve kabul edilebilir kesinti süresi belirlenir. Yedek terminalin kapasitesi, enerji bağımsızlığı, yönlendirme ve geri dönüş koşulları tasarlanır; devreye alma aşamasında kesinti senaryosu test edilebilir.",
    "section": {
      "title": "Bağlantı geçişi",
      "items": [
        [
          "Normal çalışma",
          "Trafik birincil karasal bağlantıdan taşınır. Ölçüm eşikleri, geçici paket kayıplarının gereksiz geçiş oluşturmasını önleyecek şekilde ayarlanabilir."
        ],
        [
          "Kesinti",
          "Sağlık kontrolü ve yönlendirme politikası alternatif uydu yolunu seçer. Kurumun güvenlik duvarı, VPN oturumları ve IP yönlendirme davranışı geçiş testinde değerlendirilir."
        ],
        [
          "Geri dönüş",
          "Ana bağlantı kararlı hale geldiğinde tanımlı politika uygulanır. Geri dönüş sırasında bağlantının kararlılığı ve oturumların davranışı kontrol edilir."
        ]
      ]
    },
    "uses": [
      [
        "Kritik tesisler",
        "Kesintiden etkilenmemesi gereken üretim ve hizmet noktaları."
      ],
      [
        "Finans",
        "ATM, POS ve banka şubelerindeki kritik işlemlere alternatif yol."
      ],
      [
        "Veri merkezleri",
        "Veri merkezi bağlantılarında öncelikli yönetim ve hizmet trafiğinin yedeklenmesi."
      ]
    ]
  },
  "Tahsisli (Dedicated) İnternet": {
    "intro": "Belirli bant genişliğinin müşteriye tahsis edildiği, trafik profiline göre boyutlandırılan uydu internet hizmeti.",
    "features": [
      [
        "Tahsisli kaynak",
        "Sözleşmede tanımlanan kapasite diğer müşterilerin anlık trafik talebinden bağımsız olarak planlanır."
      ],
      [
        "Asimetrik kapasite",
        "İleri ve dönüş yönündeki veri ihtiyaçları ayrı değerlendirilerek gereksiz kaynak kullanımının önüne geçilebilir."
      ],
      [
        "Performans kriterleri",
        "Kullanılabilirlik, gecikme ve IP veri hızı gibi ölçütler teknik tasarım ve hizmet koşullarında tanımlanır."
      ],
      [
        "Servis platformu",
        "SCPC ve platform tabanlı tahsisli servis seçenekleri trafik yapısı ve kapsama koşullarına göre karşılaştırılabilir."
      ],
      [
        "CIR ve PIR seçenekleri",
        "Sürekli tahsis edilen kaynak ve kullanılabilecek tepe hız, servis modeli kapsamında tanımlanabilir."
      ],
      [
        "Performans raporlaması",
        "Trafik kullanımı ve taşıyıcı performansı, üzerinde anlaşılan ölçüm ve raporlama kapsamıyla takip edilebilir."
      ]
    ],
    "planning": "İleri ve dönüş yönü net trafik ihtiyacı, protokol yükleri ve bağlantı kullanılabilirliği hedefi belirlenir. Uygun taşıyıcı veya platform seçilir; CIR/PIR, kapasite tahsisi ve izleme kapsamı sözleşme koşullarıyla tanımlanır.",
    "section": {
      "title": "Kapasite planı",
      "items": [
        [
          "Trafik profili",
          "Gönderim ve alım ihtiyaçları ayrı değerlendirilir. Yoğun saat ve sürekli trafik gereksinimi, kapasite hesabının temelidir."
        ],
        [
          "Kaynak tahsisi",
          "Belirlenen kapasite müşteri için ayrılır. SCPC veya uygun platform tabanlı kaynak modelleri karşılaştırılır."
        ],
        [
          "Servis koşulları",
          "Kapsama ve kullanılabilirlik proje kapsamında belirlenir. Hedef kullanılabilirlik, kapsama seviyesi ve terminal bağlantı marjıyla birlikte değerlendirilir."
        ]
      ]
    },
    "uses": [
      [
        "Yoğun veri trafiği",
        "Sürekli video, büyük dosya veya üretim verisi taşıyan noktalar."
      ],
      [
        "Kurumsal uygulamalar",
        "Merkezler arası iş uygulamalarında öngörülebilir bant genişliği ihtiyacı."
      ],
      [
        "Kritik bağlantılar",
        "Özel hizmet seviyesi ve ayrılmış kapasite isteyen erişim bağlantıları."
      ]
    ]
  },
  "PeycON Anten Çözümleri": {
    "intro": "Farklı platform ve bağlantı ihtiyaçlarına göre anten, RF ve terminal seçenekleri.",
    "features": [
      [
        "Platform uyumu",
        "Anten ailesi, sabit veya hareketli platformun montaj alanı ve çalışma koşullarına göre değerlendirilir."
      ],
      [
        "RF performansı",
        "Frekans bandı, kazanç ve polarizasyon uyumu ilgili ürün dokümanından doğrulanır."
      ],
      [
        "Sistem entegrasyonu",
        "Modem, besleme ve mekanik arayüzlerin seçilen antenle uyumluluğu proje kapsamında incelenir."
      ],
      [
        "Terminal alternatifleri",
        "Taşınabilir veya platforma entegre ürünler, kullanım biçimine ve taşıma gereksinimlerine göre değerlendirilebilir."
      ],
      [
        "Yönlendirme ve kontrol",
        "Ürün modeline bağlı manuel veya otomatik uydu yönlendirme seçenekleri bulunabilir."
      ],
      [
        "Enerji ve arayüzler",
        "Modeline göre AC/DC besleme, modem ve yerel IP ağı bağlantısı proje entegrasyonunda dikkate alınır."
      ]
    ],
    "planning": "İlgili PeycON ürün ailesinde platform tipi, kullanılacak frekans bandı, taşınabilirlik ve enerji ihtiyacı birlikte değerlendirilir. Anten, RF birimi ve modem uyumu ile ürünün güncel teknik dokümanında belirtilen mekanik koşullar doğrulanmalıdır.",
    "section": {
      "title": "Ürün ailesi",
      "items": [
        [
          "Hidron",
          "Platforma uygun anten seçeneği. Ürün varyantı ve ilgili RF donanımı için güncel teknik doküman esas alınır."
        ],
        [
          "Micron",
          "Kompakt terminal gereksinimleri için değerlendirilir. Taşıma ağırlığı, montaj yöntemi ve güç tüketimi kullanım koşullarıyla karşılaştırılır."
        ],
        [
          "Aeron",
          "Hava platformu entegrasyonu için değerlendirilir. Hava platformunda ağırlık, mekanik uyum ve ilgili onaylar ayrıca değerlendirilir."
        ]
      ]
    },
    "uses": [
      [
        "Sabit terminaller",
        "Uygun modelle kalıcı veya geçici saha bağlantısı."
      ],
      [
        "Mobil platformlar",
        "Araç veya diğer hareketli platform gereksinimlerine uygun terminal değerlendirmesi."
      ],
      [
        "Saha entegrasyonu",
        "Ekipmanın yerel ağ, modem ve enerji altyapısıyla birleştirilmesi."
      ]
    ]
  },
  "Flyaway Anten Sistemleri": {
    "intro": "Geçici operasyonlarda taşınarak sahada kurulabilen uydu anten sistemleri.",
    "features": [
      [
        "Modüler taşıma",
        "Parçalara ayrılabilen reflektör ve taşıyıcı yapı, terminalin farklı sahalara taşınmasını kolaylaştırır."
      ],
      [
        "Saha kurulumu",
        "Montaj yüzeyi, açık uydu görüşü ve enerji beslemesi kurulum öncesinde değerlendirilir."
      ],
      [
        "Bağlantı doğrulama",
        "Anten yönlendirmesi ve RF kontrolleri tamamlandıktan sonra modem bağlantısı ve IP erişimi test edilir."
      ],
      [
        "Yerel ağ bağlantısı",
        "Modeme kablolu bağlantı veya uyumlu kablosuz yönlendirici eklenerek saha kullanıcılarının erişimi sağlanabilir."
      ],
      [
        "Otomatik veya manuel yönlendirme",
        "Saha personelinin deneyimi ve devreye alma ihtiyacına bağlı olarak uygun yönlendirme mekanizması seçilebilir."
      ],
      [
        "Esnek enerji beslemesi",
        "Uygun terminal modellerinde AC, DC ve batarya seçenekleri değerlendirilerek şebekeden bağımsız işletim planlanabilir."
      ]
    ],
    "planning": "Taşıma koşulları, tek seferde kurulacak terminal sayısı ve saha görüşü belirlenir. Anten çapı ve BUC gücü veri hızı ile kapsama hedeflerine göre hesaplanır; enerji süresi, ekipman taşıma ve montaj gereksinimleri ayrıca ele alınır.",
    "section": {
      "title": "Saha kullanım modeli",
      "items": [
        [
          "Taşıma",
          "Parçalara ayrılabilen terminal yapısı. Kutu veya çanta boyutu, toplam set ağırlığı ve sevkiyat koşulları değerlendirilir."
        ],
        [
          "Kurulum",
          "Uygun saha ve enerji koşullarında montaj. Zemin, rüzgâr ve açık uydu görüşü güvenli montaj için önemlidir."
        ],
        [
          "Devreye alma",
          "Yönlendirme ve bağlantı doğrulaması. RF ve IP bağlantısı doğrulanıp saha erişim uygulamaları test edilir."
        ]
      ]
    },
    "uses": [
      [
        "Afet bölgeleri",
        "Geçici koordinasyon noktalarının internet ve veri erişimi."
      ],
      [
        "Geçici ofisler",
        "Karasal altyapısı henüz hazır olmayan geçici çalışma alanları."
      ],
      [
        "Saha çalışmaları",
        "Keşif, ölçüm ve saha bakım ekiplerine taşınabilir bağlantı."
      ]
    ]
  },
  "Manpack Terminalleri": {
    "intro": "Personel tarafından taşınabilen kompakt uydu terminalleriyle uzak noktalarda haberleşme.",
    "features": [
      [
        "Taşınabilir terminal",
        "Paket boyutu ve ağırlık, personelin terminali uzak çalışma noktalarına taşıyabilmesi açısından önemlidir."
      ],
      [
        "Enerji seçenekleri",
        "Terminalin güç tüketimi ve mevcut besleme kaynakları saha kullanım süresini belirler."
      ],
      [
        "Anten ve modem uyumu",
        "Kompakt antenin RF performansı, kapsama ve hedef veri hızıyla birlikte değerlendirilir."
      ],
      [
        "Saha kullanım profilleri",
        "E-posta, kurumsal dosya paylaşımı ve IP iletişim gibi uygulamalar için uygun hizmet profili belirlenebilir."
      ],
      [
        "Konum ve yönlendirme",
        "Modeline göre GPS destekli konum belirleme, manuel veya otomatik yönlendirme seçenekleri değerlendirilebilir."
      ],
      [
        "Yerel ağ bağlantısı",
        "Ethernet ve uygun kablosuz ağ ekipmanlarıyla saha cihazları uydu bağlantısına dahil edilebilir."
      ]
    ],
    "planning": "Terminalin anten ve RF gücü seçilirken taşınabilir toplam ağırlık, hedeflenen veri hızı, güç bütçesi ve çalışma ortamı birlikte değerlendirilir. Haberleşme süresi için gerekli batarya kapasitesi ve ekipmanın paketleme koşulları proje özelinde kontrol edilir.",
    "section": {
      "title": "Terminal seçimi",
      "items": [
        [
          "Taşınabilirlik",
          "Ağırlık ve paket boyutu. Toplam yük; anten, modem, RF birimi, kablolar ve güç kaynağıyla birlikte hesaplanır."
        ],
        [
          "Enerji",
          "Güç tüketimi ve besleme seçenekleri. Batarya süresi sadece terminali değil, bağlı ağ ekipmanını da kapsayacak şekilde belirlenir."
        ],
        [
          "RF uyumu",
          "Frekans, anten kazancı ve modem uyumluluğu. Frekans, polarizasyon ve modem yetenekleri servis platformuyla doğrulanır."
        ]
      ]
    },
    "uses": [
      [
        "Uzak sahalar",
        "Araç erişimi sınırlı uzak noktalarda veri iletişimi."
      ],
      [
        "Mobil ekipler",
        "Saha personelinin merkez uygulamalarına geçici erişimi."
      ],
      [
        "Acil durumlar",
        "Afet sonrası hızlı kurulabilen bağımsız bağlantı noktaları."
      ]
    ]
  },
  "Araç Üzeri Uydu Sistemleri": {
    "intro": "Duraklama sırasında veya uygun takip sistemleriyle hareket halinde uydu erişimi sağlayan araç üstü çözümler.",
    "features": [
      [
        "SOTP erişimi",
        "Araç park edildiğinde anten açılarak uygun uydu görüşü altında bağlantı kurulabilir."
      ],
      [
        "SOTM erişimi",
        "Hareketli platformlara uygun takip antenleri seyir sırasında bağlantının korunmasını destekler."
      ],
      [
        "Araç entegrasyonu",
        "Montaj dayanımı, güç beslemesi, kablolama ve araç içi ağ arayüzleri birlikte değerlendirilir."
      ],
      [
        "Otomatik takip",
        "Seyir halinde bağlantı için uygun stabilize anten seçeneklerinde platform hareketinin telafisi sağlanabilir."
      ],
      [
        "RF ve kontrol uyumu",
        "Modemle anten kontrol arayüzü, frekans bandı ve polarizasyon uyumu ürün seçimini belirler."
      ],
      [
        "Araç içi IP ağı",
        "Modem, yönlendirici ve kablosuz erişim cihazları araçtaki kullanıcı veya uygulamalara uygun bir ağ oluşturabilir."
      ]
    ],
    "planning": "Araç üzerinde kullanılacak terminal için sabit durumda çalışma ile hareket halinde bağlantı gereksinimleri ayrıştırılır. Mekanik montaj, araç beslemesi, anten görüşü, modem arayüzü ve araç içi ağ birlikte değerlendirilir.",
    "section": {
      "title": "İki çalışma modeli",
      "items": [
        [
          "SOTP",
          "Araç durduğunda bağlantı kuran sistem. SOTP ekipmanı araç güvenli şekilde park edildikten sonra devreye alınmak üzere seçilir."
        ],
        [
          "SOTM",
          "Uygun takip anteniyle hareket halinde bağlantı. SOTM özellikleri hareket, görüş engeli ve kapsama koşullarına bağlıdır."
        ],
        [
          "Entegrasyon",
          "Montaj, enerji ve araç içi ağ gereksinimleri. Montaj yükleri, DC besleme ve çevresel koruma araç üreticisi ve terminal kriterlerine göre doğrulanır."
        ]
      ]
    },
    "uses": [
      [
        "Mobil ofisler",
        "Mobil ofislerin kurumsal uygulamalara ve internete erişimi."
      ],
      [
        "Saha araçları",
        "Bakım ve servis araçlarına operasyonel veri bağlantısı."
      ],
      [
        "Acil müdahale",
        "Afet bölgesindeki geçici haberleşme ve koordinasyon araçlarının desteklenmesi."
      ]
    ]
  },
  "Kurumsal VSAT Ağları": {
    "intro": "Merkezi Hub üzerinden uzak terminalleri birleştiren yıldız, noktadan noktaya veya hibrit ağlar; paylaşımlı ya da tahsisli kapasite ve trafik önceliklendirme seçenekleri.",
    "features": [
      [
        "Yıldız mimari",
        "Uzak terminallerin merkezi Hub üzerinden yönetilmesi çok lokasyonlu ağlarda ortak erişim politikalarını kolaylaştırır."
      ],
      [
        "Kapasite paylaşımı",
        "Dinamik kaynak tahsisi, farklı şubelerin değişken trafik ihtiyaçlarına göre uydu kapasitesini kullanmasını sağlar."
      ],
      [
        "Özel IP ağı",
        "Kurumun adresleme ve yönlendirme planına uygun özel erişim, internet trafiğinden ayrılabilir."
      ],
      [
        "Merkezi terminal yönetimi",
        "Uzak terminallerin servis profili ve bağlantı durumu merkezi olarak yönetilebilir."
      ],
      [
        "QoS ve trafik ayrımı",
        "ERP, SCADA, ses ve kullanıcı interneti farklı sınıflarda ele alınabilir."
      ],
      [
        "Hibrit erişim",
        "Uydu ağı mevcut fiber veya diğer karasal bağlantılar ile ana ya da alternatif erişim olarak bir arada kullanılabilir."
      ]
    ],
    "planning": "Lokasyon envanteri, uygulama trafiği ve merkez bağlantıları üzerinden ileri/dönüş kapasitesi boyutlandırılır. Terminal grupları, IP adresleme, güvenlik ve büyüme planı tasarlanarak pilot lokasyonlarda uçtan uca erişim doğrulanabilir.",
    "section": {
      "title": "Ağ mimarisi seçenekleri",
      "items": [
        [
          "Yıldız",
          "Uzak terminaller merkezi Hub üzerinden yönetilir. Merkez internet çıkışı ve kurum veri ağına erişim birlikte planlanabilir."
        ],
        [
          "Noktadan noktaya",
          "İki uç arasında proje bazlı bağlantı. Sürekli ve yoğun iki uçlu trafik için ayrı kapasite modeli değerlendirilebilir."
        ],
        [
          "Hibrit",
          "Farklı erişim ve kapasite modellerinin birlikte kullanılması. Karasal hatlarla uydu erişimi aynı ağda ana veya yedek yol oluşturabilir."
        ]
      ]
    },
    "uses": [
      [
        "ERP ve SCADA",
        "ERP, SCADA ve iş verilerinin kurum merkeziyle paylaşılması."
      ],
      [
        "Uzak tesisler",
        "Altyapısı sınırlı tesislerin kurumsal IP ağına dahil edilmesi."
      ],
      [
        "Merkezi izleme",
        "Terminal ve trafik durumlarının tek merkezden takip edilmesi."
      ]
    ]
  },
  "Çok Şubeli Kurumsal Ağlar": {
    "intro": "Her şubenin trafik ihtiyacına göre kapasite ve erişim politikaları belirlenerek merkez uygulamalarına uydu üzerinden erişim sağlanabilir.",
    "features": [
      [
        "Şube profilleri",
        "Her şubenin kullanıcı sayısı ve uygulama trafiğine göre farklı kapasite profilleri tanımlanabilir."
      ],
      [
        "Merkezi uygulamalar",
        "ERP, CRM ve dosya erişimi gibi iş uygulamalarının merkezle veri alışverişi desteklenebilir."
      ],
      [
        "Büyüme planı",
        "Yeni şubeler eklenirken adresleme, kapasite ve merkezi yönetim kaynakları birlikte değerlendirilir."
      ],
      [
        "Merkezi bağlantı yönetimi",
        "Şube modemleri, trafik kullanımı ve bağlantı durumları ortak yönetim altyapısından izlenebilir."
      ],
      [
        "Trafik önceliklendirme",
        "Ödeme, sipariş, stok ve şirket içi uygulamaların trafiği genel internetten ayrılarak önceliklendirilebilir."
      ],
      [
        "Ana ve yedek erişim",
        "Karasal altyapıya sahip şubeler için alternatif uydu yolu, altyapısı olmayan lokasyonlarda ise ana bağlantı değerlendirilebilir."
      ]
    ],
    "planning": "Şubelerin kullanıcı sayıları, işlem yoğunluğu ve kritik uygulama bağımlılıkları üzerinden farklı bağlantı profilleri oluşturulur. Merkezden IP adresleme, VPN ve erişim politikaları planlanır; yeni şubelerin aktivasyon, test ve kapasite artırımı süreçleri standartlaştırılır.",
    "section": {
      "title": "Şube yönetimi",
      "items": [
        [
          "Kapasite",
          "Lokasyon bazlı trafik profilleri. Yoğun saatlerde ERP ve dosya aktarımı gibi uygulamaların gönderim ve alım ihtiyaçları ayrı hesaplanır."
        ],
        [
          "Politika",
          "Merkezi erişim ve QoS yönetimi. Şubeler arasında doğrudan erişim gerekip gerekmediği kurum güvenlik politikasıyla belirlenir."
        ],
        [
          "Uygulamalar",
          "ERP, CRM, stok ve sipariş sistemleri. Yeni şubeye eklenen servis profili merkez erişim ve iş uygulamaları testleriyle doğrulanır."
        ]
      ]
    },
    "uses": [
      [
        "Bayi ağları",
        "Farklı illerdeki satış ve hizmet bayilerinin merkezle iletişimi."
      ],
      [
        "Lojistik merkezleri",
        "Depo, sevkiyat ve sipariş takip sistemlerinin merkezle veri alışverişi."
      ],
      [
        "Kurumsal VPN",
        "Yetkilendirilmiş şubelerin şirket içi uygulamalara özel ağ üzerinden erişimi."
      ]
    ]
  },
  "Bankacılık ve ATM Haberleşmesi": {
    "intro": "ATM ve şube trafiği için karasal bağlantıdan bağımsız erişim, özel ağ ve otomatik yedekleme seçenekleri.",
    "features": [
      [
        "Ödeme trafiği",
        "ATM ve POS işlemlerinin veri alışverişi, uygulamanın gecikme ve erişim gereksinimlerine göre planlanır."
      ],
      [
        "Yedek erişim",
        "Karasal bağlantı kesintilerinde uyumlu ağ cihazları alternatif uydu yolunu kullanabilir."
      ],
      [
        "Ağ güvenliği",
        "Finansal uygulamalar için erişim kontrolü, ağ ayrımı ve kurumun güvenlik altyapısıyla uyumluluk değerlendirilir."
      ],
      [
        "Kapalı kullanıcı grubu",
        "ATM ve şubeler, bankanın belirlediği özel adresleme ve erişim modeli üzerinden bağlanabilir."
      ],
      [
        "Bağlantı sağlığı",
        "Ana ve yedek yolun durumunun izlenmesi, bağlantı kaybının erken tespitine yardımcı olur."
      ],
      [
        "Merkezi raporlama",
        "ATM ve şube bağlantılarının durumları ile trafik ve olay kayıtları, işletme kapsamına göre raporlanabilir."
      ]
    ],
    "planning": "Şube ve ATM işlemlerinin trafik karakteristiği, merkez erişimi, bağlantı geçiş hedefi ve bankanın güvenlik gereksinimleri incelenir. İşlem trafiğiyle kamera veya personel interneti ayrıştırılarak bağlantı kapasitesi ve izleme kapsamı planlanır.",
    "section": {
      "title": "İş sürekliliği senaryoları",
      "items": [
        [
          "Ana erişim",
          "Karasal erişimin olmadığı ATM noktaları. Uzak ATM noktalarında enerji, anten montaj yeri ve merkez erişimi değerlendirilir."
        ],
        [
          "Yedek erişim",
          "Şube bağlantısında kesinti halinde alternatif yol. Geçiş testlerinde bankacılık oturumları ve IP yönlendirme davranışı doğrulanır."
        ],
        [
          "Kritik trafik",
          "Ödeme ve işlem verilerinin önceliklendirilmesi. Kamera, alarm ve diğer trafik türlerine ayrı bant genişliği politikası uygulanabilir."
        ]
      ]
    },
    "uses": [
      [
        "ATM noktaları",
        "Kırsal ve karasal erişimi sınırlı ATM noktalarında işlem bağlantısı."
      ],
      [
        "Ödeme sistemleri",
        "POS ve finansal işlem altyapısına alternatif erişim."
      ],
      [
        "Banka şubeleri",
        "Banka şubelerinin merkez uygulamalarına ana veya yedek bağlantısı."
      ]
    ]
  },
  "Perakende Zinciri Haberleşmesi": {
    "intro": "Stok, sipariş ve ödeme uygulamalarını destekleyen, mağaza bazında yönetilebilir uydu bağlantıları.",
    "features": [
      [
        "POS erişimi",
        "Mağazaların ödeme ve satış uygulamaları merkezi sistemlerle veri alışverişi yapabilir."
      ],
      [
        "Stok yönetimi",
        "Envanter, sipariş ve fiyat güncelleme verileri farklı mağazalar arasında merkezi olarak yönetilebilir."
      ],
      [
        "Mağaza sürekliliği",
        "Ana bağlantının yetersiz olduğu lokasyonlarda uydu erişimi alternatif bir haberleşme yolu oluşturabilir."
      ],
      [
        "Hızlı yeni lokasyon erişimi",
        "Karasal tesisatın henüz tamamlanmadığı mağazalar için uydu bağlantısı değerlendirilebilir."
      ],
      [
        "Uygulama bazlı QoS",
        "POS işlemleri ve stok senkronizasyonu, toplu içerik indirimi gibi trafiğe göre önceliklendirilebilir."
      ],
      [
        "Merkezi izleme",
        "Mağaza erişilebilirliği, trafik kullanımı ve bağlantı alarmları merkezi olarak takip edilebilir."
      ]
    ],
    "planning": "Mağaza açılış planı, işlem hacmi ve merkez uygulamalarının erişim gereksinimleri belirlenir. POS, stok, kamera ve içerik dağıtımı gibi farklı trafik türleri için ayrı servis politikaları oluşturulabilir.",
    "section": {
      "title": "Mağaza uygulamaları",
      "items": [
        [
          "Satış",
          "POS ve ödeme erişimi. Yoğun satış dönemlerinde ödeme uygulamalarının erişim ihtiyacı öne alınır."
        ],
        [
          "Stok",
          "Merkezi envanter ve sipariş uygulamaları. Envanter güncellemelerinin sıklığına göre kapasite planlanır."
        ],
        [
          "Operasyon",
          "Mağaza yönetimi ve IP telefon. Fiyat, kampanya ve dijital ekran güncellemeleri uygun zamanlarda dağıtılabilir."
        ]
      ]
    },
    "uses": [
      [
        "POS sistemleri",
        "Mağaza kasalarının ödeme altyapısına erişimi."
      ],
      [
        "Stok yönetimi",
        "Depo ve merkez stok kayıtlarıyla sipariş bilgilerinin paylaşılması."
      ],
      [
        "Mağaza ağları",
        "Satış noktalarının merkez ağında yönetilmesi ve desteklenmesi."
      ]
    ]
  },
  "Enerji, Maden ve Petrol Sektörü Haberleşmesi": {
    "intro": "Maden ocakları, petrol ve doğal gaz üretim sahaları, enerji santralleri ve boru hattı izleme noktaları çoğu zaman karasal haberleşme altyapısının sınırlı olduğu bölgelerde bulunur. Uydu haberleşmesi, bu tesislerin kurum merkezleriyle veri alışverişini destekleyen bağımsız bir erişim yolu sunar.",
    "features": [
      [
        "SCADA ve telemetri",
        "Sensör ölçümleri, üretim değerleri ve ekipman durum bilgileri merkezi izleme sistemlerine aktarılabilir. Uygulamanın gecikme toleransı ve veri güncelleme sıklığı bağlantı tasarımında dikkate alınır."
      ],
      [
        "Uzaktan izleme ve saha güvenliği",
        "Kamera görüntüleri, alarm kayıtları ve saha durum bilgileri yetkili merkezlere iletilebilir. Görüntü trafiği için gerekli kapasite kamera sayısı ve görüntü kalitesine göre planlanır."
      ],
      [
        "Kritik trafik yönetimi",
        "QoS politikalarıyla alarm, telemetri ve kurumsal uygulama trafiğine genel internet kullanımından farklı öncelikler tanımlanabilir."
      ],
      [
        "Ana ve yedek bağlantı",
        "Uydu erişimi karasal altyapının bulunmadığı tesislerde ana bağlantı, mevcut fiber veya mobil erişimin bulunduğu tesislerde alternatif bağlantı olarak değerlendirilebilir."
      ],
      [
        "Sabit ve taşınabilir terminaller",
        "Kalıcı tesisler için sabit VSAT; geçici sondaj, keşif ve bakım faaliyetleri için flyaway, manpack veya araç üstü terminal seçenekleri değerlendirilebilir."
      ],
      [
        "Merkezi ağ yönetimi",
        "Terminal bağlantı durumu, sinyal seviyeleri, trafik kullanımı ve alarmlar merkezi olarak izlenebilir. Bu görünürlük teknik sorunların değerlendirilmesini ve saha bakımının planlanmasını destekler."
      ]
    ],
    "planning": "Bağlantı tasarımında saha konumu, uydu kapsaması, anten montaj koşulları, enerji altyapısı ve çevresel dayanım gereksinimleri birlikte değerlendirilir. SCADA ve diğer operasyon ağlarının genel kullanıcı ağından ayrılması, erişim kontrolü ve trafik önceliklendirme politikaları kurumun güvenlik gereksinimlerine göre belirlenir. Gecikmeye duyarlı kontrol döngüleri için uydu bağlantısının uygunluğu ayrıca doğrulanmalıdır. Saha personelinin erişim ihtiyacı, yoğun saat trafiği ve olası yedek kapasite ayrıca boyutlandırılır.",
    "section": {
      "title": "Endüstriyel uygulamalar",
      "items": [
        [
          "SCADA",
          "Yetkilendirilmiş saha verilerine erişim. Endüstriyel kontrol ve kurumsal kullanıcı ağlarının ayrılması değerlendirilir."
        ],
        [
          "Telemetri",
          "Ölçüm ve durum bilgilerinin aktarılması. Ölçüm verilerinin sıklığı ve gecikme toleransı kapasiteyi belirler."
        ],
        [
          "Bakım",
          "Uzaktan teknik destek ve görüntüleme. Video trafiğinde çözünürlük, kayıt düzeni ve eşzamanlı akış sayısı dikkate alınır."
        ]
      ]
    },
    "uses": [
      [
        "Maden ve taş ocakları",
        "Üretim raporları, saha ofisi erişimi ve ekipman durum takibi."
      ],
      [
        "Enerji santralleri",
        "Güneş, rüzgâr ve hidroelektrik tesislerinde ölçüm verileri ve uzaktan izleme."
      ],
      [
        "Petrol ve doğal gaz sahaları",
        "Sondaj verileri, saha koordinasyonu ve kurumsal uygulama erişimi."
      ],
      [
        "Boru hatları ve dağıtım merkezleri",
        "Uzak ölçüm noktaları, alarm bildirimi ve telemetri."
      ],
      [
        "Geçici keşif ve bakım sahaları",
        "Taşınabilir terminallerle geçici veri ve internet erişimi."
      ],
      [
        "Liman ve depolama tesisleri",
        "Lojistik uygulamaları, kamera ve operasyon verilerinin aktarımı."
      ]
    ]
  },
  "Özel Uydu Ağları": {
    "intro": "Kapalı kullanıcı grubu, özel adresleme ve erişim politikalarıyla kurumun ihtiyaçlarına göre yapılandırılan uydu ağı.",
    "features": [
      [
        "Kapalı kullanıcı grubu",
        "Tanımlı lokasyonların ortak özel ağ içinde haberleşmesi, erişim kapsamının kurum politikalarına göre sınırlandırılmasını sağlar."
      ],
      [
        "IP yönlendirme",
        "Özel adresleme ve yönlendirme seçenekleri mevcut kurumsal ağla entegrasyonu destekler."
      ],
      [
        "Güvenlik katmanları",
        "VPN ve erişim kontrolü gibi mekanizmalar kurumun güvenlik gereksinimlerine göre ayrıca yapılandırılır."
      ],
      [
        "Merkezi çıkış seçimi",
        "Kurum merkezine veya yetkilendirilmiş bir bağlantı noktasına erişim, ağın yönlendirme yapısı içinde tasarlanabilir."
      ],
      [
        "Ayrılmış trafik",
        "Operasyon verisi ve genel internet erişimi farklı ağ segmentlerinde taşınabilir."
      ],
      [
        "Kapasite seçenekleri",
        "Paylaşımlı veya tahsisli uydu kaynakları ve gerekirse özel merkezi altyapı seçenekleri değerlendirilebilir."
      ]
    ],
    "planning": "Kuruluşun veri akışları, izin verilen uçlar, erişim modeli ve güvenlik gereksinimleri tanımlanır. Uygun kapasite ve ağ mimarisi seçilir; kurumun güvenlik cihazları ile yönlendirme ve ağ ayrımı test edilebilir.",
    "section": {
      "title": "Özel ağ seçenekleri",
      "items": [
        [
          "Kapalı kullanıcı grubu",
          "Tanımlı lokasyonlar arasında erişim. Yetkili terminallerin erişim sınırları kurum tarafından belirlenir."
        ],
        [
          "Adresleme",
          "Kuruma özel IP ve yönlendirme. VPN ve şifreleme, müşterinin güvenlik politikası ve cihaz uyumluluğuyla planlanır."
        ],
        [
          "Güvenlik",
          "Erişim kontrolü ve uygun şifreleme entegrasyonu. Çıkış noktası, kapasite ve yedeklilik tercihleri iş gereksinimine göre belirlenir."
        ]
      ]
    },
    "uses": [
      [
        "Özel IP ağları",
        "Kurum içi IP tabanlı uygulamalara kapalı ağ erişimi."
      ],
      [
        "Kritik altyapı",
        "Kritik altyapının operasyon ve izleme trafiğinin ayrıştırılması."
      ],
      [
        "Kurumsal uygulamalar",
        "Özel veri merkezlerine veya merkezi iş uygulamalarına yetkili erişim."
      ]
    ]
  },
  "Tahsisli Hub ve Gateway": {
    "intro": "Kapasite, RF altyapısı ve ağ yönetimi gereksinimlerine göre müşteriye özel merkezi platform tasarımı.",
    "features": [
      [
        "Hub platformu",
        "Modem kaynakları, terminal yönetimi ve taşıyıcı kapasitesi müşterinin ağ ölçeğine göre boyutlandırılır."
      ],
      [
        "Gateway RF altyapısı",
        "Anten, yükselteç ve alıcı zinciri seçilen uydu kapasitesi ve bağlantı bütçesine göre değerlendirilir."
      ],
      [
        "İşletme modeli",
        "Yedeklilik, bakım sorumlulukları ve izleme kapsamı müşteriye özel altyapı tasarımında belirlenir."
      ],
      [
        "Müşteriye özel merkezi altyapı",
        "Kuruma ayrılmış Hub ve Gateway kaynaklarının servis profili, erişim ve işletme sınırları projeye göre tanımlanabilir."
      ],
      [
        "RF ve temel bant",
        "Anten, güç yükseltici, alıcı zinciri, modülatör ve demodülatör kapasitesi link bütçesi ile belirlenir."
      ],
      [
        "İşletme sürekliliği",
        "Yedek donanım, veri merkezi erişimi ve enerji altyapısı hedeflenen kullanılabilirliğe göre değerlendirilebilir."
      ]
    ],
    "planning": "Uzak terminal sayısı, toplam trafik, taşıyıcı ve kapsama gereksinimleri üzerinden temel bant ve RF boyutlandırması yapılır. Merkezi tesisin güvenlik, enerji, iklimlendirme ve yedeklilik gereksinimleriyle işletme sorumlulukları proje özelinde belirlenir.",
    "section": {
      "title": "Altyapı bileşenleri",
      "items": [
        [
          "Hub",
          "Modem platformu ve kaynak yönetimi. Merkezi platformun lisans ve aktivasyon kapasitesi terminal büyüme planına uygun seçilir."
        ],
        [
          "Gateway",
          "Anten ve RF zinciri. RF zinciri ve IP handoff noktaları servis modeline göre tasarlanır."
        ],
        [
          "IP altyapısı",
          "Yönlendirme, güvenlik ve izleme. Şifreleme, izleme ve raporlama yetkileri işletme modelinde ayrıştırılır."
        ]
      ]
    },
    "uses": [
      [
        "Özel ağ işletimi",
        "Kuruma özel terminaller ve servis profilleriyle kapalı ağ işletimi."
      ],
      [
        "Gateway altyapısı",
        "Uydu ile karasal ağ arasındaki RF ve IP geçiş altyapısının kurulması."
      ],
      [
        "Merkezi yönetim",
        "Merkezi kapasite, alarm ve terminal aktivasyonunun yönetimi."
      ]
    ]
  },
  "SCPC Çözümleri": {
    "intro": "Belirli iki uç arasında taşıyıcı kapasitesi ve bağlantı bütçesi esas alınarak planlanan uydu veri bağlantısı.",
    "features": [
      [
        "Bağımsız taşıyıcı",
        "SCPC bağlantısında her taşıyıcı belirlenen uçlar arasındaki trafik için planlanabilir."
      ],
      [
        "Spektral verim",
        "Sembol hızı, modülasyon, FEC ve roll-off değerleri kullanılacak bant genişliğini belirler."
      ],
      [
        "Çift yönlü tasarım",
        "İleri ve dönüş taşıyıcılarının güç ve kapasite ihtiyaçları ayrı bağlantı bütçeleriyle incelenir."
      ],
      [
        "Sabit kaynak profili",
        "Taşıyıcının hizmet süresi ve tahsisli bant genişliği iş uygulamalarının sürekli trafik ihtiyacına göre belirlenebilir."
      ],
      [
        "Modem uyumluluğu",
        "Her iki uçta modem dalga şekli, veri arayüzü ve taşıyıcı ayarları karşılıklı uyumlu seçilir."
      ],
      [
        "Taşıyıcı izleme",
        "Sinyal kalitesi, RF bant genişliği, hata göstergeleri ve trafik performansı servis kapsamına göre izlenebilir."
      ]
    ],
    "planning": "İki uç arasındaki ileri ve dönüş yönü hızları, uygun uydu kapsaması ve terminal donanımı dikkate alınarak link bütçesi hazırlanır. Net IP hızı, sembol hızı, modülasyon/FEC ve roll-off değerleri üzerinden taşıyıcı bant genişliği ve güç ihtiyacı hesaplanır.",
    "section": {
      "title": "Taşıyıcı tasarımı",
      "items": [
        [
          "Kapasite",
          "Her yön için ayrı trafik gereksinimi. Net veri hızı ile RF bant genişliği aynı değer değildir; taşıyıcı hesabında protokol yükleri dikkate alınır."
        ],
        [
          "RF",
          "Bağlantı bütçesi ve anten seçimi. Her iki uçta anten çapı ve RF gücü link bütçesiyle doğrulanır."
        ],
        [
          "Taşıyıcı",
          "Sembol hızı, MODCOD ve bant genişliği. Spektrum ve kullanılabilirlik sınırlarına göre modülasyon ve taşıyıcı planı belirlenir."
        ]
      ]
    },
    "uses": [
      [
        "Yüksek hacimli veri",
        "Yoğun dosya, veri ve görüntü aktarımı gerektiren bağlantılar."
      ],
      [
        "Merkezler arası bağlantı",
        "Veri merkezleri veya uzak tesisler arasındaki sürekli transmisyon."
      ],
      [
        "Tahsisli taşıyıcı",
        "Müşteriye ayrılmış sabit taşıyıcı gerektiren iş uygulamaları."
      ]
    ]
  },
  "Afet İletişimi": {
    "intro": "Karasal altyapının aksadığı durumlarda kurumların alternatif haberleşme ve geçici saha erişimi kurmasına yardımcı olan çözümler.",
    "features": [
      [
        "Geçici internet",
        "Karasal erişimin zarar gördüğü bölgelerde uygun uydu terminaliyle geçici bağlantı oluşturulabilir."
      ],
      [
        "Yerel dağıtım",
        "Saha kullanıcılarına Ethernet veya Wi-Fi üzerinden erişim sağlanabilir."
      ],
      [
        "Bağımsız enerji",
        "Şebeke elektriğinin bulunmadığı alanlarda uygun alternatif besleme seçenekleri değerlendirilir."
      ],
      [
        "Alternatif iş erişimi",
        "Etkilenen personelin merkez uygulamalarına geçici çalışma alanlarından erişimi sağlanabilecek şekilde tasarlanabilir."
      ],
      [
        "Taşınabilir terminal çeşitliliği",
        "Flyaway, manpack ve uygun araç üstü sistem seçenekleri saha ve enerji koşullarına göre değerlendirilebilir."
      ],
      [
        "Yerel erişim entegrasyonu",
        "Wi-Fi, IP telefon ve kurumun mevcut haberleşme uygulamaları uydu bağlantısıyla birleştirilebilir."
      ]
    ],
    "planning": "Kurumun alternatif çalışma noktaları, mevcut acil durum planı ve kritik iletişim uygulamaları belirlenir. Sabit yedek terminaller ile taşınabilir sistemler, bağımsız enerji ve yerel kablosuz erişim gereksinimleriyle birlikte planlanabilir.",
    "section": {
      "title": "Saha hizmetleri",
      "items": [
        [
          "Geçici erişim",
          "Karasal altyapının kullanılamadığı noktalarda bağlantı. Sahanın öncelikli kullanıcılarına ayrı erişim profilleri verilebilir."
        ],
        [
          "Yerel ağ",
          "Wi-Fi ve kablolu erişim seçenekleri. Geçici ofis, yardım ve koordinasyon noktalarının yerel ağı planlanır."
        ],
        [
          "Koordinasyon",
          "Yetkili kurumların iletişim ihtiyaçları. Kurum merkeziyle irtibat ve bağlantının test edilmesi hazırlık planının parçasıdır."
        ]
      ]
    },
    "uses": [
      [
        "İş sürekliliği",
        "Kesinti yaşayan işletmelerin öncelikli iş uygulamalarına erişimi."
      ],
      [
        "Geçici ofisler",
        "Geçici çalışma ve hizmet alanlarında kurumsal ağ bağlantısı."
      ],
      [
        "Kriz koordinasyonu",
        "Kurumlar arası bilgi paylaşımı ve durum raporlamasının desteklenmesi."
      ]
    ]
  },
  "Taşınabilir Haberleşme Platformu": {
    "intro": "Taşınabilir anten, ağ ve enerji bileşenlerinin saha koşullarına göre bir araya getirildiği haberleşme platformları.",
    "features": [
      [
        "Mobil platform",
        "Uydu terminali, yerel ağ ve enerji bileşenlerinin taşınabilir bir yapıda birleştirilmesi saha kurulumunu kolaylaştırır."
      ],
      [
        "Kamusal erişim",
        "Uygun Wi-Fi altyapısıyla yetkilendirilmiş kullanıcıların ortak bağlantıya erişmesi desteklenir."
      ],
      [
        "Enerji sürekliliği",
        "Akü, jeneratör veya güneş enerjisi seçenekleri yük profili ve saha koşullarına göre planlanır."
      ],
      [
        "Bağımsız enerji",
        "Güneş, batarya, jeneratör ve şebeke beslemesi seçenekleri yük ve görev süresine göre değerlendirilebilir."
      ],
      [
        "Yerel ağ altyapısı",
        "Ethernet, kablosuz erişim ve IP iletişim ekipmanları ortak bir platformda birleştirilebilir."
      ],
      [
        "Merkezi izleme",
        "Uydu bağlantısı ve enerji durumu uygun izleme bileşenleriyle takip edilebilir."
      ]
    ],
    "planning": "Platformun taşıma, saha kurulum ve enerji gereksinimleri; bağlı terminal, Wi-Fi, ağ ve telsiz sistemiyle beraber değerlendirilir. Çalışma süresi ve kullanıcı kapasitesi belirlenerek ekipman yerleşimi, devreye alma ve bakım planı oluşturulur.",
    "section": {
      "title": "Platform bileşenleri",
      "items": [
        [
          "Uydu terminali",
          "Sahaya uygun anten ve modem. Anten ve RF biriminin taşınması, montajı ve hizmet profili uyumlu seçilir."
        ],
        [
          "Yerel erişim",
          "Kablolu ağ ve Wi-Fi. Kullanıcı sayısı ve saha büyüklüğü yerel Wi-Fi kapsamını belirler."
        ],
        [
          "Enerji",
          "Proje bazlı bağımsız besleme seçenekleri. Güç bütçesine uydu modemi, ağ ve diğer yardımcı cihazlar dahil edilir."
        ]
      ]
    },
    "uses": [
      [
        "Geçici hizmet noktaları",
        "Geçici kamusal hizmet alanlarının internet ve iletişim bağlantısı."
      ],
      [
        "Afet sahaları",
        "Yardım, sağlık ve koordinasyon noktalarının geçici altyapısı."
      ],
      [
        "Mobil ekipler",
        "Uzak çalışma ekiplerinin saha uygulamalarına erişimi."
      ]
    ]
  },
  "Afet ve Acil Durum Haberleşmesi": {
    "intro": "Karasal şebekenin kullanılamadığı bölgelerde koordinasyon merkezleri ve saha ekipleri için uydu erişimi.",
    "features": [
      [
        "Geçici bağlantı",
        "Afet sonrasında karasal erişimin kullanılamadığı alanlarda bağımsız internet noktaları kurulabilir."
      ],
      [
        "Kurum erişimi",
        "Yetkili yardım kuruluşlarının kurumsal uygulamalara ve iletişim hizmetlerine erişimi desteklenebilir."
      ],
      [
        "Saha koşulları",
        "Terminal seçimi, enerji ve kurulum alanı mevcut çevresel koşullara göre değerlendirilir."
      ],
      [
        "Bağımsız yerel erişim",
        "Uydu bağlantısına bağlı Wi-Fi veya Ethernet ağı ile saha personeli ve geçici hizmet noktaları desteklenebilir."
      ],
      [
        "Ses ve görüntü iletişimi",
        "İhtiyaca göre çağrı, video konferans ve saha durum verilerinin merkezle paylaşımı planlanabilir."
      ],
      [
        "Enerji sürekliliği",
        "Batarya ve uygun alternatif enerji seçenekleri, karasal elektrik kesintilerinde haberleşmeyi desteklemek üzere boyutlandırılabilir."
      ]
    ],
    "planning": "Sivil acil durumlarda erişim ihtiyacı ve enerji kesintisi senaryoları belirlenir. Öncelikli kurum ve ekiplerin haberleşmesi için uygun terminal, yerel erişim ve yedek besleme seçilir; bağlantı ve devreye alma testleri hazırlık sürecine dahil edilir.",
    "section": {
      "title": "Sivil acil durum hizmetleri",
      "items": [
        [
          "Erişim",
          "Geçici internet noktaları. Kurumların kullandığı kriz yönetim ve veri paylaşım uygulamalarıyla uyum değerlendirilir."
        ],
        [
          "Koordinasyon",
          "Yetkili yardım kuruluşlarının veri erişimi. Sağlık ve yardım ekiplerinin bağlantı ihtiyacı hizmet profiline yansıtılır."
        ],
        [
          "Süreklilik",
          "Enerji ve saha koşullarına uygun bağlantı. Kullanıcı yoğunluğu ve yetkilendirme, geçici ağ kurulurken dikkate alınır."
        ]
      ]
    },
    "uses": [
      [
        "Afet koordinasyonu",
        "Afet merkezleri ve geçici saha ofisleri arasında bilgi paylaşımı."
      ],
      [
        "Arama kurtarma",
        "Arama kurtarma ve yardım ekiplerine sivil iletişim desteği."
      ],
      [
        "Geçici erişim",
        "Karasal erişim yeniden kurulana kadar geçici internet hizmeti."
      ]
    ]
  },
  "Mobil Komuta Merkezi": {
    "intro": "Mobil merkezlerde ses, görüntü ve veri uygulamalarını destekleyen bütünleşik haberleşme altyapısı.",
    "features": [
      [
        "Platform ağı",
        "Yetkili kullanıcıların kurumsal uygulamalara erişimi için yerel ağ altyapısı oluşturulabilir."
      ],
      [
        "Bağlantı seçenekleri",
        "Platforma uygun uydu erişimi ve mevcut karasal bağlantılar proje kapsamında değerlendirilebilir."
      ],
      [
        "Sistem uyumu",
        "Enerji, montaj ve ağ arayüzleri platformun teknik gereksinimlerine göre incelenir."
      ],
      [
        "Çoklu çalışma istasyonları",
        "Yetkili kullanıcıların ortak veri ve iletişim uygulamalarına yerel ağ üzerinden erişimi planlanabilir."
      ],
      [
        "Ağ ayrımı",
        "Kurum uygulamaları ile genel kullanıcı trafiği ayrı ağ profillerinde yönetilebilir."
      ],
      [
        "Güç sistemleri",
        "Araç beslemesi, UPS ve yardımcı enerji kaynakları toplam sistem yüküne göre değerlendirilebilir."
      ]
    ],
    "planning": "Platformun kullanıcı sayısı, çalışma istasyonları, görüntü ve iletişim uygulamaları incelenir. Uydu terminali, araç içi ağ, enerji ve çevre şartları birlikte ele alınarak sivil kriz koordinasyonu ve kurumsal hizmet gereksinimlerine uygun entegrasyon tasarlanabilir.",
    "section": {
      "title": "Platform entegrasyonu",
      "items": [
        [
          "Yerel ağ",
          "Yetkili kullanıcıların erişimi. Mevcut kurumsal uygulamalarla arayüz uyumluluğu doğrulanır."
        ],
        [
          "Bağlantı",
          "Platforma uygun haberleşme altyapısı. Araçta uygun montaj ve terminal modeli seçimi çalışma biçimine bağlıdır."
        ],
        [
          "Enerji",
          "Araç ve ekipman besleme gereksinimleri. Yedek enerji ve çevresel koşullar platformun çalışma süresini etkiler."
        ]
      ]
    },
    "uses": [
      [
        "Kriz yönetimi",
        "Sivil afet ve kriz merkezlerinde bilgi paylaşımının desteklenmesi."
      ],
      [
        "Saha koordinasyonu",
        "Saha ekipleriyle kurum merkezi arasında iletişim."
      ],
      [
        "Mobil ofis",
        "Geçici hizmet ve çalışma alanlarında mobil ofis erişimi."
      ]
    ]
  },
  "Kamu Kurumları Haberleşme Çözümleri": {
    "intro": "Uzak kamu hizmet noktalarının merkezi uygulamalara erişimini destekleyen özel ağ ve internet seçenekleri.",
    "features": [
      [
        "Kamu hizmetleri",
        "Uzak hizmet noktalarının merkezi bilgi sistemlerine erişimi desteklenebilir."
      ],
      [
        "Özel erişim",
        "Kurumun yetkilendirme ve veri güvenliği politikalarına uygun ağ seçenekleri değerlendirilebilir."
      ],
      [
        "Alternatif bağlantı",
        "Mevcut karasal erişimi tamamlayan uydu bağlantısı kamu hizmetlerinin sürekliliğini destekleyebilir."
      ],
      [
        "Merkezi hizmet erişimi",
        "Uzak kamu birimlerinin ortak kurum uygulamalarına bağlanması desteklenebilir."
      ],
      [
        "Ağ segmentasyonu",
        "Özel kullanıcı grupları ve erişim politikaları kurumun güvenlik gereksinimlerine göre yapılandırılabilir."
      ],
      [
        "Ölçeklenebilir kurulum",
        "Yeni lokasyonlara uygun anten, modem ve hizmet profili atanarak ağ genişletilebilir."
      ]
    ],
    "planning": "Kamu hizmet noktalarının coğrafi dağılımı, mevcut merkez altyapısı ve erişim yetkileri incelenir. Şube profilleri, güvenli IP ağı ve bağlantı sürekliliği ihtiyacına göre uydu erişimi planlanır.",
    "section": {
      "title": "Kamu hizmetleri",
      "items": [
        [
          "Uzak noktalar",
          "Kamu uygulamalarına erişim. Merkez uygulamaları için gereken IP ve VPN erişimi belirlenir."
        ],
        [
          "Özel ağ",
          "Kurumsal erişim politikaları. Eğitim hizmetlerinde eşzamanlı kullanıcı ve içerik trafiği değerlendirilir."
        ],
        [
          "İş sürekliliği",
          "Alternatif bağlantı seçenekleri. Geçici veya kalıcı lokasyonlara uygun terminal seçenekleri planlanır."
        ]
      ]
    },
    "uses": [
      [
        "Kamu ofisleri",
        "Uzak kamu ofislerinin merkezi yönetim sistemleriyle iletişimi."
      ],
      [
        "Eğitim noktaları",
        "Okulların ve eğitim merkezlerinin dijital kaynaklara erişimi."
      ],
      [
        "Uzak hizmet merkezleri",
        "Karasal erişimi kısıtlı kamu hizmet noktalarının bağlantısı."
      ]
    ]
  },
  "Askerî Uydu Haberleşmesi": {
    "intro": "Yetkili kurumların haberleşme gereksinimlerine göre planlanan uydu erişimi ve özel ağ entegrasyonu.",
    "features": [
      [
        "Kurumsal hizmet kapsamı",
        "Haberleşme hizmeti yetkili kurumun belirlediği sözleşme ve kullanım koşulları kapsamında değerlendirilir."
      ],
      [
        "Platform uyumluluğu",
        "Ekipman seçimi ilgili platformun onay ve teknik gereksinimlerine bağlıdır."
      ],
      [
        "Teknik destek",
        "Bakım, eğitim ve işletme sorumlulukları yetkili kurumla belirlenen hizmet kapsamına göre tanımlanır."
      ],
      [
        "Bilgi güvenliği uyumu",
        "Kurumun onaylı erişim ve bilgi güvenliği şartları hizmet değerlendirmesinde esas alınır."
      ],
      [
        "Doküman uygunluğu",
        "Ürün ve hizmet belgeleri, ilgili kurumun satın alma ve uygunluk süreçlerinde değerlendirilebilir."
      ],
      [
        "Sözleşme ve işletme kapsamı",
        "Hizmet sorumlulukları ve destek koşulları ilgili kurumun yetkili birimleriyle belirlenir."
      ]
    ],
    "planning": "Kurumsal haberleşme kapsamında uygun hizmet modeli, platform uyumluluğu ve ilgili satın alma, bilgi güvenliği ve yetkilendirme koşulları değerlendirilebilir. Nihai teknik kapsam, ilgili kurumun onaylı gereksinimleri ve gerekli izinlere göre belirlenir.",
    "section": {
      "title": "Hizmet kapsamı",
      "items": [
        [
          "Platform uyumu",
          "Yetkili kurumla belirlenen terminal gereksinimleri. Ürün ve hizmet uygunluğu onaylı teknik dokümanlar üzerinden incelenir."
        ],
        [
          "Erişim",
          "Kuruma özel yetkilendirme koşulları. Erişim yalnızca ilgili kurumun yetkilendirdiği kapsamda değerlendirilir."
        ],
        [
          "Destek",
          "Sözleşmeye bağlı teknik hizmetler. İşletme ve destek sorumlulukları sözleşme kapsamında belirlenir."
        ]
      ]
    },
    "uses": [
      [
        "Kurumsal koordinasyon",
        "Yetkili kurumların idari haberleşme ihtiyaçları."
      ],
      [
        "Uzak hizmet noktaları",
        "Kurumsal ofis ve hizmet tesislerinin bağlantı gereksinimleri."
      ],
      [
        "Özel ağlar",
        "Onaylı özel ağ ve bilgi güvenliği süreçlerinin desteklenmesi."
      ]
    ]
  },
  "Mobil VSAT Sistemleri": {
    "intro": "Taşınabilir ve araç üstü terminal seçenekleriyle geçici lokasyonlarda uydu bağlantısı kurulabilir.",
    "features": [
      [
        "Taşınabilir erişim",
        "Geçici çalışma noktalarında uygun taşınabilir terminallerle uydu bağlantısı kurulabilir."
      ],
      [
        "Platform seçenekleri",
        "Sabitlenebilir veya araç üstü terminal seçenekleri kullanım koşullarına göre değerlendirilir."
      ],
      [
        "Yerel bağlantı",
        "Uydu modeminden sağlanan IP erişimi uygun yerel ağ cihazlarıyla dağıtılabilir."
      ],
      [
        "SOTP ve SOTM",
        "Sabitken çalışacak ve seyir halinde takip gerektiren sistemler farklı terminal yapılarıyla değerlendirilir."
      ],
      [
        "Kontrol arayüzleri",
        "Uyumlu ürünlerde anten-modem kontrolü ve Ethernet bağlantısı entegrasyon aşamasında doğrulanabilir."
      ],
      [
        "Mekanik ve çevresel dayanım",
        "Dış ortam koruması, titreşim ve sıcaklık sınıfları terminalin teknik dokümanına göre seçilir."
      ]
    ],
    "planning": "Yer değiştirme sıklığı, hareket sırasında bağlantı gereksinimi, araç veya saha beslemesi ve montaj koşulları belirlenir. Uygun terminal tipi, modem ve RF birimi servis kapsamasıyla birlikte seçilir.",
    "section": {
      "title": "Terminal türleri",
      "items": [
        [
          "Taşınabilir",
          "Saha koşullarına uygun terminal. Taşınabilir ekipmanlarda toplam paket ağırlığı ve kurulum süresi önemlidir."
        ],
        [
          "Araç üstü",
          "Platforma uygun montaj. Araç üstü terminalin çalışma şekli, montajı ve çevresel dayanımı değerlendirilir."
        ],
        [
          "Geçici erişim",
          "İhtiyaç duyulan lokasyonda bağlantı. Geçici çalışma alanında terminal, enerji ve yerel kullanıcı ağı birlikte planlanır."
        ]
      ]
    },
    "uses": [
      [
        "Saha ofisleri",
        "Geçici ofisler için yer değiştirebilir uydu erişimi."
      ],
      [
        "Mobil ekipler",
        "Bakım, ölçüm ve inceleme ekiplerinin veri bağlantısı."
      ],
      [
        "Geçici tesisler",
        "Karasal tesisat bulunmayan dönemsel çalışma alanları."
      ]
    ]
  },
  "Sky-WiFi": {
    "intro": "Uydu erişimini yerel kablosuz ağla birleştirerek toplu kullanım alanlarında internet erişimi sağlayan çözüm.",
    "features": [
      [
        "Uydu destekli Wi-Fi",
        "Karasal internet altyapısının bulunmadığı alanlarda uydu erişimi yerel kablosuz ağın internet bağlantısını sağlayabilir."
      ],
      [
        "Kullanıcı yönetimi",
        "Erişim noktalarında kullanıcı politikaları ve kapasite sınırları proje ihtiyacına göre tanımlanabilir."
      ],
      [
        "Enerji altyapısı",
        "Şebeke veya alternatif enerji kaynakları erişim noktalarının tüketimi ve çalışma süresine göre seçilebilir."
      ],
      [
        "Çift bant kablosuz erişim",
        "Uyumlu ekipmanlarda 2,4 GHz ve 5 GHz çalışma, yoğunluk ve saha koşullarına göre yapılandırılabilir."
      ],
      [
        "Ağ segmentasyonu",
        "Birden fazla SSID ve VLAN ile kullanıcı ve yönetim erişimleri ayrı tutulabilir."
      ],
      [
        "Ölçeklenebilir kapsama",
        "Birden fazla erişim noktası ve uygun dağıtım altyapısı ile alan kapsamı genişletilebilir."
      ]
    ],
    "planning": "Erişim alanının büyüklüğü, kullanıcı yoğunluğu, anten montaj yüksekliği ve görüş koşulları değerlendirilerek yerel kablosuz kapsama planı oluşturulur. Uydu backhaul kapasitesi, kullanıcı hız politikaları, erişim portalı ve bağımsız enerji gereksinimleri birlikte ele alınır.",
    "section": {
      "title": "Kamusal erişim bileşenleri",
      "items": [
        [
          "Uydu erişimi",
          "Karasal altyapıdan bağımsız internet. Uydu erişimi ile eşzamanlı kullanıcıların bant genişliği talebi dengelenir."
        ],
        [
          "Wi-Fi",
          "Yerel kullanıcı erişimi. Erişim noktası konumu, görüş hattı ve yerel RF girişimi ölçülerek planlanır."
        ],
        [
          "Yönetim",
          "Kullanıcı politikaları ve saha enerji seçenekleri. Kimlik doğrulama ve kullanım politikaları kurumun onaylı ağ yönetimi gereksinimlerine göre belirlenir."
        ]
      ]
    },
    "uses": [
      [
        "Kamusal alanlar",
        "Meydan, park ve açık alanlarda kontrollü internet erişimi."
      ],
      [
        "Kırsal yerleşimler",
        "Karasal erişim bulunmayan yerleşimlerin ortak bağlantı noktaları."
      ],
      [
        "Geçici erişim noktaları",
        "Fuar, etkinlik ve geçici kamusal hizmet noktalarında Wi-Fi."
      ]
    ]
  },
  "Telsiz Altyapı Çözümleri": {
    "intro": "Telsiz altyapılarının uzak lokasyonlar arasında IP tabanlı bağlantılarla bütünleştirilmesine yönelik çözümler.",
    "features": [
      [
        "Arayüz uyumluluğu",
        "Mevcut telsiz ve IP sistemleri arasındaki uyumluluk ilgili ekipman özellikleri üzerinden değerlendirilir."
      ],
      [
        "Yetkili erişim",
        "Kullanıcı ve hizmet kapsamı kurumun erişim politikalarına göre belirlenir."
      ],
      [
        "Teknik değerlendirme",
        "Kurulum, bakım ve mevzuat gereksinimleri proje bazında incelenir."
      ],
      [
        "Analog ve dijital seçenekler",
        "Mevcut telsiz altyapısına uygun ve yetkilendirilmiş sistem bileşenleri değerlendirilebilir."
      ],
      [
        "IP entegrasyonu",
        "Uyumlu ses geçitleri aracılığıyla kurumun mevcut haberleşme ağlarıyla entegrasyon incelenebilir."
      ],
      [
        "Hizmet sürekliliği",
        "Uzak haberleşme tesislerinde enerji ve bağlantı yedekleme seçenekleri planlanabilir."
      ]
    ],
    "planning": "Mevcut telsiz sistemi, yasal frekans izinleri, yerel kapsama ve kurumlar arası iletişim gereksinimleri değerlendirilir. Uydu bağlantısıyla IP tabanlı entegrasyon, ilgili ürün arayüzleri ve hizmet izinleri doğrultusunda planlanabilir.",
    "section": {
      "title": "Entegrasyon kapsamı",
      "items": [
        [
          "Arayüz",
          "Mevcut telsiz ve IP altyapısının uyumu. Kurumun mevcut frekans ve cihaz yetkilendirmeleri esas alınır."
        ],
        [
          "Erişim",
          "Yetkilendirilmiş kullanıcı bağlantıları. Merkezi yönetim, kullanıcı erişimi ve ses hizmeti kapsamı belirlenir."
        ],
        [
          "Destek",
          "Proje bazlı teknik değerlendirme. Uzak tesislerde bakım ve enerji koşulları değerlendirilir."
        ]
      ]
    },
    "uses": [
      [
        "Kamu hizmetleri",
        "Kamu hizmet kurumlarının yetkili haberleşme altyapısına destek."
      ],
      [
        "Saha koordinasyonu",
        "Sivil saha ve bakım ekiplerinin kurumsal iletişimi."
      ],
      [
        "Uzak röle noktaları",
        "Karasal transmisyonu sınırlı yetkili tesislerin IP bağlantısı."
      ]
    ]
  },
  "Gemi İnterneti": {
    "intro": "Gemi rotası, uydu kapsaması ve anten özelliklerine göre planlanan geniş bant erişim.",
    "features": [
      [
        "Stabilize anten",
        "Deniz anteni geminin hareketlerini telafi ederek uygun kapsama koşullarında uydu yönünü korumaya yardımcı olur."
      ],
      [
        "Gemi içi ağ",
        "Operasyonel uygulamalar ve mürettebat interneti ayrı ağ bölümlerinde yönetilebilir."
      ],
      [
        "Seyir kapsaması",
        "Anten ve kapasite seçimi geminin rota bilgisi, kullanıcı sayısı ve hizmet ihtiyacına göre yapılır."
      ],
      [
        "Kurumsal uygulamalar",
        "Gemi ofisleri, yetkili iş uygulamaları, e-posta ve görüntülü iletişim servislerine uygun bağlantı profilleriyle erişebilir."
      ],
      [
        "Yetki ve güvenlik",
        "Operasyon ve mürettebat trafiği için farklı erişim yetkileri ve ağ segmentleri tanımlanabilir."
      ],
      [
        "Kapasite ve kota",
        "İş uygulamalarının önceliği korunarak kullanıcı hız ve kullanım limitleri planlanabilir."
      ]
    ],
    "planning": "Geminin seyir bölgesi, uydu kapsaması, anten montaj alanı ve hareket koşulları incelenir. Operasyon ve mürettebat trafiği ayrı boyutlandırılır; uyumlu deniz anteni, modem ve servis profili belirlenir.",
    "section": {
      "title": "Gemi içi hizmetler",
      "items": [
        [
          "Operasyon",
          "Kurumsal uygulamalara erişim. Köprüüstü ve gemi ofisi uygulamalarının veri ihtiyacı belirlenir."
        ],
        [
          "Mürettebat",
          "Ayrı kullanıcı interneti. Kullanıcı erişimi geminin yerel Wi-Fi altyapısına göre tasarlanır."
        ],
        [
          "Terminal",
          "Seyir bölgesine uygun stabilize anten. Seyir rotası ve hüzme kapsamı hizmet uygunluğu açısından değerlendirilir."
        ]
      ]
    },
    "uses": [
      [
        "Ticari gemiler",
        "Ticari gemilerde ofis, lojistik ve gemi yönetimi uygulamalarına erişim."
      ],
      [
        "Yolcu gemileri",
        "Yolcu alanlarında uygun kapasiteyle kontrollü internet hizmeti."
      ],
      [
        "Gemi ofisleri",
        "Gemi ofisinde e-posta, dosya ve kurumsal uygulama kullanımı."
      ]
    ]
  },
  "Ticari Denizcilik Haberleşmesi": {
    "intro": "Gemi ve kara ofisleri arasında operasyon verileri, kurumsal uygulamalar ve haberleşme trafiği için uydu erişimi.",
    "features": [
      [
        "Filo bağlantısı",
        "Gemiler ile kara ofisleri arasında kurumsal uygulama ve lojistik verilerinin aktarımı desteklenebilir."
      ],
      [
        "Uzaktan bakım",
        "Teknik ekiplerin yetkili erişimiyle ekipman durum bilgilerinin incelenmesi mümkün olabilir."
      ],
      [
        "Filo yönetimi",
        "Farklı gemilerin kapasite ve erişim profilleri merkezi hizmet yönetimiyle takip edilebilir."
      ],
      [
        "Operasyonel raporlama",
        "Yük, sefer, yakıt ve makine bilgilerinin merkez uygulamalarına iletilmesi desteklenebilir."
      ],
      [
        "Kurumsal IP erişimi",
        "Filo merkezinin yetkilendirdiği uygulamalar özel ağ veya VPN üzerinden erişilebilir hale getirilebilir."
      ],
      [
        "Ağ ayrımı",
        "Operasyon verileri mürettebat internetinden farklı trafik sınıflarında yönetilebilir."
      ]
    ],
    "planning": "Filo rotaları, gemi tipi ve merkezle paylaşılan operasyon verileri değerlendirilir. Gemiler için farklı terminal ve trafik profilleri, kurumsal VPN, raporlama ve gemi içi ağ ayrımıyla birlikte planlanabilir.",
    "section": {
      "title": "Filo operasyonları",
      "items": [
        [
          "Filo yönetimi",
          "Merkez ile gemi arasında veri alışverişi. Gemilerin farklı rotalarda kapsama durumları karşılaştırılır."
        ],
        [
          "Bakım",
          "Teknik durum ve uzaktan destek. Bakım verisi ve uzaktan destek için yetkili erişim politikası belirlenir."
        ],
        [
          "İş uygulamaları",
          "Lojistik ve kurumsal erişim. Elektronik belge, yük ve liman operasyonu trafiği kapasite hesabına dahil edilir."
        ]
      ]
    },
    "uses": [
      [
        "Filo yönetimi",
        "Filo merkezinin gemi durum raporlarına erişmesi."
      ],
      [
        "Lojistik",
        "Yük ve konteyner verilerinin ilgili ofislerle paylaşılması."
      ],
      [
        "Uzaktan teknik destek",
        "Gemi sistemlerinin yetkili teknik personel tarafından uzaktan değerlendirilmesi."
      ]
    ]
  },
  "Mürettebat İnternet Hizmetleri": {
    "intro": "Mürettebatın internet erişimini operasyonel ağdan ayırmaya ve kullanıcı kapasitesini yönetmeye uygun çözümler.",
    "features": [
      [
        "Kişisel internet",
        "Mürettebatın mesajlaşma, e-posta ve desteklenen internet uygulamalarına erişimi sağlanabilir."
      ],
      [
        "Kota ve hız",
        "Kullanıcı bazlı erişim politikaları ortak uydu kapasitesinin dengeli kullanılmasını destekler."
      ],
      [
        "Operasyon ağı ayrımı",
        "Mürettebat trafiğinin gemi operasyon ağından ayrılması kritik uygulamaların korunmasına yardımcı olur."
      ],
      [
        "Kullanıcı doğrulama",
        "Portal, hesap veya uygun erişim kodu üzerinden kullanıcı oturumları yönetilebilir."
      ],
      [
        "Kullanım raporları",
        "Kullanıcı ve gemi bazında toplam veri tüketimi hizmet kapsamına göre raporlanabilir."
      ],
      [
        "Erişim süresi",
        "Kullanıcı oturumlarının süresi ve erişim dönemi, geminin internet politikasıyla uyumlu biçimde tanımlanabilir."
      ]
    ],
    "planning": "Mürettebat sayısı, ortak alan kapsaması ve kullanım alışkanlıkları incelenir. Operasyon ağı ayrı tutularak kullanıcı kimlik doğrulaması, kota, hız, erişim süresi ve toplam uydu kapasitesi belirlenebilir.",
    "section": {
      "title": "Kullanıcı deneyimi",
      "items": [
        [
          "İletişim",
          "Mesajlaşma ve kişisel internet. Mesajlaşma, e-posta ve eğitim içerikleri için uygun erişim profilleri değerlendirilebilir."
        ],
        [
          "Erişim politikası",
          "Kullanıcı bazlı kota ve hız seçenekleri. Yoğun saatlerde kullanım raporlarıyla kapasite profilleri gözden geçirilebilir."
        ],
        [
          "Ağ ayrımı",
          "Operasyon trafiğinden ayrı kullanıcı ağı. Erişim noktaları ve kullanıcı ağı operasyon ağından ayrı planlanır."
        ]
      ]
    },
    "uses": [
      [
        "Kişisel iletişim",
        "Personelin ailesi ve yakınlarıyla mesajlaşma veya görüşme yapması."
      ],
      [
        "Kullanıcı erişimi",
        "Kabin ve ortak alanlarda kişisel cihazların kontrollü internet erişimi."
      ],
      [
        "Bant genişliği yönetimi",
        "Adil paylaşım için kullanıcı başına hız ve tüketim profillerinin yönetimi."
      ]
    ]
  },
  "Açık Deniz Platformları Haberleşmesi": {
    "intro": "Açık deniz tesislerinde kara merkezlerine veri aktarımı ve kurumsal uygulamalara erişim için uydu bağlantısı.",
    "features": [
      [
        "Uzak tesis erişimi",
        "Açık deniz tesislerinin kara merkezleriyle kurumsal veri ve ölçüm bilgisi paylaşması desteklenebilir."
      ],
      [
        "Çevresel dayanım",
        "Anten ve dış ortam ekipmanı deniz koşulları ve montaj gereksinimlerine göre seçilir."
      ],
      [
        "İş sürekliliği",
        "Kritik uygulamaların kapasite, gecikme ve alternatif erişim ihtiyaçları ayrı değerlendirilir."
      ],
      [
        "Endüstriyel veri",
        "Üretim, telemetri ve bakım verilerinin kıyıdaki merkezi uygulamalara aktarımı planlanabilir."
      ],
      [
        "Yedeklilik seçenekleri",
        "Uygun projelerde ikinci anten, modem veya farklı uydu kapasitesi değerlendirilebilir."
      ],
      [
        "Trafik ayrıştırma",
        "Operasyon, kamera, ses ve personel interneti için ayrı hizmet politikaları tanımlanabilir."
      ]
    ],
    "planning": "Platformun konumu, uydu görüşü, çevresel koşullar ve sürekli operasyon trafiği incelenir. Kritik veri ile personel erişimi ayrıştırılır; yedek RF, modem, enerji ve kapasite seçenekleri kullanılabilirlik hedeflerine göre değerlendirilir.",
    "section": {
      "title": "Platform uygulamaları",
      "items": [
        [
          "Telemetri",
          "Tesis durum verileri. Kritik ölçüm ve durum verileri için ayrı bağlantı profili tanımlanabilir."
        ],
        [
          "Kurumsal erişim",
          "Merkez uygulamaları ve sesli iletişim. Uzaktan bakım uygulamalarının erişim izinleri ve raporlama kapsamı belirlenir."
        ],
        [
          "Süreklilik",
          "Alternatif bağlantı ve çevresel dayanım değerlendirmesi. Platforma uygun RF yedekliliği ve enerji sürekliliği seçenekleri değerlendirilir."
        ]
      ]
    },
    "uses": [
      [
        "Açık deniz tesisleri",
        "Kıyıdan uzak enerji ve üretim tesislerinin merkez bağlantısı."
      ],
      [
        "Uzaktan izleme",
        "Sensör, üretim ve sistem durum verilerinin uzaktan takibi."
      ],
      [
        "Teknik ekipler",
        "Bakım ve teknik ekiplerin doküman ve kurumsal uygulamalara erişimi."
      ]
    ]
  },
  "Balıkçılık Filosu Haberleşmesi": {
    "intro": "Denizdeki teknelerin kıyı merkezleriyle veri ve internet iletişimini destekleyen terminal seçenekleri.",
    "features": [
      [
        "Denizde internet",
        "Balıkçı teknelerinde hava durumu, e-posta ve günlük internet uygulamalarına erişim desteklenebilir."
      ],
      [
        "Filo veri paylaşımı",
        "Yetkili kara merkezleriyle operasyonel bilgilerin paylaşılması mümkün olabilir."
      ],
      [
        "Kompakt ekipman",
        "Tekne boyutu, montaj alanı ve elektrik beslemesi terminal seçiminde belirleyicidir."
      ],
      [
        "Esnek kapasite",
        "Tekne sayısı, veri tüketimi ve seyir alanı hizmet profilinin belirlenmesinde dikkate alınır."
      ],
      [
        "Bilgi servisleri",
        "Deniz tahminleri ve hava durumu gibi internet tabanlı bilgi servislerine erişim desteklenebilir."
      ],
      [
        "Kullanım kontrolü",
        "İnternet ve filo verisi için farklı hız, kota ve erişim politikaları tanımlanabilir."
      ]
    ],
    "planning": "Tekne boyutu, seyir alanı, enerji kaynakları ve anten montaj noktası değerlendirilir. Filo yönetimi, hava bilgisi ve personel bağlantısı için farklı trafik profilleri belirlenerek uygun terminal seçilebilir.",
    "section": {
      "title": "Filo hizmetleri",
      "items": [
        [
          "Bilgi erişimi",
          "Hava durumu ve günlük iletişim. Hava tahmini servisleri ve rapor trafiğinin bant genişliği değerlendirilir."
        ],
        [
          "Filo yönetimi",
          "Yetkili merkezle veri paylaşımı. Tekne ile ofis arasında veri paylaşımı ve mürettebat erişimi ayrı yönetilebilir."
        ],
        [
          "Terminal",
          "Tekne boyutu ve enerjiye uygun seçim. Tekne boyutu, terminal enerji ihtiyacı ve kapsama uygunluğu belirlenir."
        ]
      ]
    },
    "uses": [
      [
        "Filo koordinasyonu",
        "Tekne ve filo ofisi arasında iş verisi ve rapor paylaşımı."
      ],
      [
        "Hava durumu bilgileri",
        "Deniz ve hava tahmini servislerine internet erişimi."
      ],
      [
        "Mürettebat erişimi",
        "Tekne personelinin kişisel iletişim ve bilgi erişimi."
      ]
    ]
  },
  "Sahil Güvenlik Haberleşmesi": {
    "intro": "Yetkili deniz hizmeti platformlarının kara merkezleriyle iletişimini destekleyen uydu bağlantısı.",
    "features": [
      [
        "Deniz platformu uyumu",
        "Ekipman seçimi deniz ortamına ve yetkili kurumun platform gereksinimlerine göre değerlendirilir."
      ],
      [
        "Kurumsal bağlantı",
        "Yetkilendirilmiş kurum uygulamalarına erişim hizmet kapsamına göre sağlanabilir."
      ],
      [
        "Hizmet koşulları",
        "Kapsama, izinler ve güvenlik gereksinimleri ilgili kurumla birlikte belirlenir."
      ],
      [
        "Belgelendirme",
        "Teknik uygunluk belgeleri ilgili kurumun değerlendirme ve kabul süreçlerinde kullanılır."
      ],
      [
        "Kurumsal veri hizmetleri",
        "Onaylı idari uygulamalar ve iletişim hizmetleri için bağlantı kapsamı kurumla belirlenebilir."
      ],
      [
        "Bakım ve destek",
        "Sözleşmede belirlenen izleme ve destek kapsamı platform işletmesine uygun düzenlenebilir."
      ]
    ],
    "planning": "Yetkili kurumun hizmet kapsamı, platform onayları, kurumsal IP erişimi ve bakım gereksinimleri değerlendirilir. Deniz koşullarına uygun ürün seçimi ve hizmet parametreleri ilgili kurumun onaylı teknik gereksinimlerine bağlıdır.",
    "section": {
      "title": "Hizmet kapsamı",
      "items": [
        [
          "Platform",
          "Deniz ortamına uygun ekipman. Deniz ortamına uygun ürün belgeleri ve platformun teknik koşulları değerlendirilir."
        ],
        [
          "Kurumsal erişim",
          "Yetkili kurum ağına bağlantı. Hizmet modeli ilgili kurumun kullanım izinleriyle sınırlandırılır."
        ],
        [
          "Entegrasyon",
          "Kurumun belirlediği teknik ve güvenlik koşulları. Kullanıcı erişimleri ve bilgi güvenliği kurumun yetkili süreçleriyle belirlenir."
        ]
      ]
    },
    "uses": [
      [
        "Deniz hizmetleri",
        "Yetkili deniz hizmeti kuruluşlarının idari bağlantı ihtiyaçları."
      ],
      [
        "Arama kurtarma",
        "Sivil arama kurtarma birimlerinin kurumsal iletişim gereksinimleri."
      ],
      [
        "Kurumsal iletişim",
        "Deniz platformlarının onaylı kurum uygulamalarına erişimi."
      ]
    ]
  },
  "Uçak İçi İnternet (IFC)": {
    "intro": "Uçuş rotası, kapsama ve platform entegrasyonuna göre planlanan yolcu ve mürettebat internet erişimi.",
    "features": [
      [
        "Kabin Wi-Fi",
        "Uçak içindeki erişim noktaları yolcu cihazlarının uydu internet bağlantısını paylaşmasını sağlar."
      ],
      [
        "Havacılık anteni",
        "Aerodinamik yapı, anten takibi ve platforma uygun montaj koşulları havacılık onaylarıyla birlikte değerlendirilir."
      ],
      [
        "Kapasite paylaşımı",
        "Yolcu sayısı ve uygulama profilleri kabin internetinin kapasite ve kullanıcı politikalarını belirler."
      ],
      [
        "Hizmet yönetimi",
        "Bağlantı durumunun ve kabin interneti kullanımının, onaylı hizmet altyapısı üzerinden izlenmesi değerlendirilebilir."
      ],
      [
        "Portal ve servis paketleri",
        "Kullanıcı doğrulama, süre, hız ve kota seçenekleri havayolunun hizmet politikasına göre değerlendirilebilir."
      ],
      [
        "Ağ ayrımı",
        "Yolcu internetinin hava aracının operasyonel sistemlerinden ayrılması, teknik onay ve güvenlik kapsamına göre planlanır."
      ]
    ],
    "planning": "Uçuş rotaları, uçak tipi, kabin yolcu kapasitesi ve uydu kapsaması değerlendirilir. Anten, RF ve kabin ağı seçimi için hava aracı entegrasyonu, ilgili sertifikasyonlar ve operatör onayları zorunlu olarak ele alınır.",
    "section": {
      "title": "Kabin bağlantısı",
      "items": [
        [
          "Yolcu",
          "Kabin Wi-Fi ve internet erişimi. Uçuş güzergâhı ve kabin kullanıcı yoğunluğu kapasite ihtiyacını belirler."
        ],
        [
          "Ağ",
          "Kullanıcı ve operasyon ağlarının ayrımı. Kullanıcı trafiğinin diğer hava aracı ağlarına erişimi, onaylı ağ mimarisiyle sınırlandırılır."
        ],
        [
          "Entegrasyon",
          "Havacılık onayları ve platform uyumluluğu. Uçak tipi ve anten konfigürasyonu onaylı entegrasyon kriterleriyle doğrulanmalıdır."
        ]
      ]
    },
    "uses": [
      [
        "Yolcu interneti",
        "Yolcuların e-posta, mesajlaşma ve web erişimi."
      ],
      [
        "İş seyahatleri",
        "İş seyahatlerinde internet tabanlı kurumsal uygulamalara erişim."
      ],
      [
        "Kabin bağlantısı",
        "Kabin içindeki kişisel cihazlara kontrollü kablosuz erişim."
      ]
    ]
  },
  "İHA Uydu Haberleşmesi": {
    "intro": "Sivil ve yetkili hava platformlarında telemetri ve görev verilerinin yer merkezlerine aktarımını destekleyen uydu çözümleri.",
    "features": [
      [
        "Platform uygunluğu",
        "Hava aracının ağırlık, güç ve montaj gereksinimleri ekipman uygunluğu açısından değerlendirilir."
      ],
      [
        "Havacılık izinleri",
        "Hizmet ve ekipman kullanımı ilgili yetkilendirme ve havacılık onaylarına bağlıdır."
      ],
      [
        "Teknik kabul",
        "Arayüz uyumluluğu ve hizmet koşulları yetkili kurumun kabul kriterleri kapsamında incelenir."
      ],
      [
        "Sivil veri uygulamaları",
        "Onaylı çevresel gözlem ve sivil araştırma projelerindeki veri bağlantısı gereksinimleri değerlendirilebilir."
      ],
      [
        "Hizmet uygunluğu",
        "Bağlantının sunulabileceği coğrafya ve hizmet kapsamı yetkili işletmeciyle değerlendirilebilir."
      ],
      [
        "Veri yönetimi",
        "Sivil araştırma verilerinin korunması ve işlenmesi için ilgili kurumun bilgi güvenliği şartları esas alınır."
      ]
    ],
    "planning": "Sivil hava platformlarında uydu bağlantısı değerlendirilirken platformun taşıma, enerji, çevresel ve uçuşa elverişlilik koşulları incelenir. Hizmet uygunluğu, yalnızca ilgili mevzuat, üretici entegrasyon koşulları ve yetkili kurum onayları doğrultusunda belirlenir.",
    "section": {
      "title": "Platform değerlendirmesi",
      "items": [
        [
          "Uyumluluk",
          "Hava aracı için ağırlık ve enerji gereksinimleri. Sivil kullanım gereksinimi ve platformun onay kapsamı belirlenir."
        ],
        [
          "Yetkilendirme",
          "Uygun havacılık ve hizmet izinleri. Ürün ve hizmet uygunluğu teknik belgeler ve mevzuat çerçevesinde incelenir."
        ],
        [
          "Entegrasyon",
          "Proje bazında arayüz ve kabul koşulları. Nihai entegrasyon için ilgili platform üreticisi ve yetkili kurum değerlendirmesi gerekir."
        ]
      ]
    },
    "uses": [
      [
        "Çevresel gözlem",
        "Onaylı çevresel araştırma projelerinde veri yönetimi."
      ],
      [
        "Haritalama",
        "Yasal haritalama ve sivil coğrafi analiz çalışmalarının desteklenmesi."
      ],
      [
        "Afet değerlendirmesi",
        "Yetkili sivil afet değerlendirme projelerinde veri erişimi."
      ]
    ]
  },
  "Yer-Hava Haberleşmesi": {
    "intro": "Görüş hattı veri bağı ve gerektiğinde tamamlayıcı uydu erişimiyle hava platformları ile yer merkezleri arasında iletişim.",
    "features": [
      [
        "Yer istasyonu uyumu",
        "Hava platformu ile yer altyapısının teknik arayüzleri ve izinleri birlikte değerlendirilir."
      ],
      [
        "Hizmet kapsamı",
        "Desteklenen veri hizmetleri platformun onaylı kullanım koşullarına göre belirlenir."
      ],
      [
        "Entegrasyon",
        "Mevcut haberleşme altyapısıyla uyumluluk ve kabul gereksinimleri proje kapsamında incelenir."
      ],
      [
        "Arayüz uyumluluğu",
        "Mevcut sivil hava ve yer sistemleri arasındaki izinli veri arayüzleri proje kapsamında incelenebilir."
      ],
      [
        "Platform değerlendirmesi",
        "Yer ekipmanının mekanik ve elektriksel şartları, teknik belgeler ve gerekli izinler üzerinden değerlendirilir."
      ],
      [
        "Uygunluk ve kabul",
        "İlgili üretici ve yetkili kurumun onayladığı test ve kabul süreçleri uygulanmadan hizmet kapsamı kesinleşmez."
      ]
    ],
    "planning": "Sivil yer-hava bağlantılarında kullanılacak platform, uygulama, frekans izni ve arayüz gereksinimleri belirlenir. Sistem uygunluğu ve hizmet kapsamı, geçerli havacılık düzenlemeleri ve platform üreticisinin onaylı teknik kriterleri doğrultusunda değerlendirilir.",
    "section": {
      "title": "Bağlantı seçenekleri",
      "items": [
        [
          "Yer istasyonu",
          "Platforma uygun anten ve arayüzler. Yer sistemi arayüzleri ve üretici dokümantasyonu ilgili teknik onaylar kapsamında değerlendirilir."
        ],
        [
          "Görüş hattı",
          "Doğrudan bağlantı seçeneği. İzinli sivil bağlantı türleri ve düzenleyici gereksinimler proje özelinde incelenir."
        ],
        [
          "Uydu erişimi",
          "Uygun uygulamalarda tamamlayıcı bağlantı. Uydu üzerinden hizmetin sunulabilirliği, kapsama ve gerekli izinlere bağlı olarak değerlendirilir."
        ]
      ]
    },
    "uses": [
      [
        "Uçuş testleri",
        "Yetkilendirilmiş sivil uçuş testi projelerinde veri iletişim ihtiyaçları."
      ],
      [
        "Telemetri",
        "Onaylı sivil ölçüm ve telemetri uygulamalarının desteklenmesi."
      ],
      [
        "Sivil gözlem",
        "Çevresel gözlem çalışmalarının veri yönetimi gereksinimleri."
      ]
    ]
  },
  "Devlet ve Özel Hava Platformları Haberleşmesi": {
    "intro": "Uçak ve helikopterlerde anten, ağırlık, güç ve ağ gereksinimlerine göre planlanan kurumsal haberleşme.",
    "features": [
      [
        "Kabin bağlantısı",
        "Özel ve devlet hava platformlarında yetkili kullanıcıların internet ve kurumsal uygulamalara erişimi değerlendirilebilir."
      ],
      [
        "Platform uyumu",
        "Uçak ve helikopterlerin farklı montaj, ağırlık ve enerji koşulları ekipman seçiminde dikkate alınır."
      ],
      [
        "Havacılık onayı",
        "Kurulum ve hizmetin kullanımı ilgili platform sertifikasyon ve izin süreçlerine bağlıdır."
      ],
      [
        "Kabin servis profili",
        "Kullanıcı sayısı ve internet hizmetinin kapsamı uçak işletmecisinin ihtiyaçlarıyla değerlendirilir."
      ],
      [
        "Kurumsal erişim",
        "Yetkili kullanıcıların e-posta, video görüşmesi ve kurum ağına erişimi için servis profilleri planlanabilir."
      ],
      [
        "Kabin ağ yönetimi",
        "Kullanıcı ağı ve onaylı kurumsal bağlantılar, güvenlik ve erişim kurallarına göre ayrıştırılabilir."
      ]
    ],
    "planning": "Uçak veya helikopter tipi, kullanım amacı, uçuş güzergâhı ve mevcut kabin sistemi incelenir. Uygun terminal ve hizmet seçimi platforma özel mekanik, RF, güvenlik ve havacılık sertifikasyonlarıyla değerlendirilir.",
    "section": {
      "title": "Platform türleri",
      "items": [
        [
          "VIP ve iş jetleri",
          "Kurumsal erişim ve yolcu bağlantısı. İş jetinde kabin alanı, kullanıcı sayısı ve rota kapsaması dikkate alınır."
        ],
        [
          "Helikopter",
          "Uçuş dinamiklerine uygun anten seçimi. Helikopterin mekanik ve çevresel şartları üreticinin uygunluk belgeleriyle değerlendirilir."
        ],
        [
          "Entegrasyon",
          "Ağırlık, güç ve havacılık onayları. Kamu ve özel platformlarda erişim izinleri ve ilgili havacılık onayları ayrı değerlendirilir."
        ]
      ]
    },
    "uses": [
      [
        "İş jetleri",
        "İş jetlerinde kurumsal iletişim ve internet erişimi."
      ],
      [
        "Kamu hava araçları",
        "Yetkili kamu hava araçlarında idari haberleşme ihtiyaçları."
      ],
      [
        "Arama kurtarma",
        "Sivil kurtarma kuruluşlarının onaylı haberleşme projelerine destek."
      ]
    ]
  },
  "GSM Backhaul": {
    "intro": "Baz istasyonlarının çekirdek şebekeye uydu transmisyonu üzerinden bağlanmasına yönelik kapasite ve trafik planlaması.",
    "features": [
      [
        "IP transmisyon",
        "Baz istasyonunun IP trafiği uydu erişimi üzerinden operatörün çekirdek şebekesine taşınabilir."
      ],
      [
        "Trafik sınıflandırma",
        "Sinyalleşme, ses ve kullanıcı verilerinin farklı hizmet kalitesi gereksinimleri kapasite planında dikkate alınır."
      ],
      [
        "Gecikme değerlendirmesi",
        "Uydu gecikmesinin mobil şebeke arayüzleri ve zamanlama gereksinimleriyle uyumu test edilmelidir."
      ],
      [
        "Mobil şebeke uyumu",
        "2G, 3G, LTE ve uygun yeni nesil mimariler operatörün transmisyon ve zamanlama koşullarına göre değerlendirilebilir."
      ],
      [
        "Kapasite esnekliği",
        "Yoğun saat veri talebine göre paylaşımlı veya tahsisli kapasite seçeneği planlanabilir."
      ],
      [
        "Merkezi performans izleme",
        "Terminal durumu, paket kaybı, gecikme ve kapasite doluluğu takip edilebilir."
      ]
    ],
    "planning": "Baz istasyonu tipi, kullanıcı yoğunluğu, yoğun saat trafiği ve çekirdek şebeke arayüzleri incelenir. Uydu gecikmesi, senkronizasyon gereksinimleri, QoS ve ileri/dönüş kapasitesi operatörle birlikte değerlendirilerek transmisyon profili belirlenir.",
    "section": {
      "title": "Transmisyon bileşenleri",
      "items": [
        [
          "Saha",
          "Baz istasyonu IP arayüzü. Baz istasyonundan çıkan IP transmisyon trafiği ve arayüz gereksinimleri belirlenir."
        ],
        [
          "Uydu erişimi",
          "Terminal ve kapasite planı. Terminal ve uydu kapasitesi yoğun saat trafik modeline göre seçilir."
        ],
        [
          "Operatör ağı",
          "Çekirdek şebeke entegrasyonu. Operatör çekirdek şebekesine erişim ve uygulama davranışı test edilir."
        ]
      ]
    },
    "uses": [
      [
        "Kırsal baz istasyonları",
        "Fiber veya mikrodalga bağlantısı bulunmayan baz istasyonlarının transmisyonu."
      ],
      [
        "Uzak tesisler",
        "Uzak saha ve tesislerde operatör şebekesine bağlantı."
      ],
      [
        "Mobil şebeke genişlemesi",
        "Geçici veya kalıcı yeni kapsama noktalarının devreye alınması."
      ]
    ]
  },
  "Baz İstasyonu Yedekleme": {
    "intro": "Karasal transmisyon kesintilerinde uydu bağlantısının yedek yol olarak kullanılmasına uygun ağ mimarisi.",
    "features": [
      [
        "Alternatif transmisyon",
        "Birincil karasal hattın kullanılamadığı durumlarda uydu erişimi bağımsız bir yedek yol oluşturabilir."
      ],
      [
        "Geçiş politikası",
        "Operatörün yönlendirme ve hat sağlık kontrolü mekanizmalarıyla uyumlu geçiş koşulları tanımlanabilir."
      ],
      [
        "Yedek kapasite",
        "Kesinti sırasında taşınacak öncelikli mobil şebeke trafiğine göre kapasite boyutlandırılır."
      ],
      [
        "Saha erişilebilirliği",
        "Yedek terminalin bağlantı ve güç durumu normal çalışma sırasında izlenebilir."
      ],
      [
        "Kritik mobil trafik",
        "Kapasite sınırlı olduğunda ses ve sinyalizasyonun önceliği planlanabilir."
      ],
      [
        "Geçiş testleri",
        "Planlı kesinti senaryolarında çekirdek şebeke erişimi ve öncelikli mobil servislerin davranışı değerlendirilebilir."
      ]
    ],
    "planning": "Ana transmisyonun güzergâhı, arıza senaryoları ve mobil hizmetlerin minimum kapasite ihtiyacı belirlenir. Uydu yedeği için sağlık kontrolü, trafik önceliği ve geri dönüş koşulları operatörün mevcut IP ağıyla birlikte test edilebilir.",
    "section": {
      "title": "Çalışma senaryoları",
      "items": [
        [
          "Normal",
          "Birincil transmisyon kullanılır. Normal durumda ana yol izlenir ve yedek bağlantının hazır olması takip edilir."
        ],
        [
          "Kesinti",
          "Alternatif yol tanımlı politikaya göre seçilir. Geçişte öncelikli trafik ve çekirdek şebeke erişimi test edilir."
        ],
        [
          "Geri dönüş",
          "Ana hat doğrulandıktan sonra normal çalışma. Ana yol kararlı hale geldiğinde geri dönüş politikası uygulanabilir."
        ]
      ]
    },
    "uses": [
      [
        "Kritik baz istasyonları",
        "Yoğun veya hizmet açısından kritik baz istasyonlarına alternatif transmisyon."
      ],
      [
        "İş sürekliliği",
        "Karasal arıza durumunda önemli mobil hizmetlerin desteklenmesi."
      ],
      [
        "Afet bölgeleri",
        "Afet sonrasında mobil kapsamanın yeniden sağlanmasına yardımcı bağlantı."
      ]
    ]
  },
  "Kırsal Alan Haberleşmesi": {
    "intro": "Fiber erişiminin sınırlı olduğu bölgelerde mobil ve yerel haberleşme altyapısına uydu üzerinden bağlantı.",
    "features": [
      [
        "Kırsal mobil erişim",
        "Fiber transmisyonun ekonomik veya fiziksel olarak zor olduğu bölgelerde uydu bağlantısı baz istasyonu erişimini destekleyebilir."
      ],
      [
        "Saha enerjisi",
        "Baz istasyonu ve uydu terminalinin toplam enerji ihtiyacı mevcut besleme koşullarına göre değerlendirilir."
      ],
      [
        "Talebe göre kapasite",
        "Bölgedeki abone sayısı ve trafik yoğunluğu doğrultusunda transmisyon kapasitesi planlanabilir."
      ],
      [
        "Küçük hücre seçenekleri",
        "Düşük nüfuslu yerleşimlerde uygun baz istasyonu veya küçük hücre transmisyonu değerlendirilebilir."
      ],
      [
        "Geçici veya kalıcı kurulum",
        "Saha ihtiyacına göre yer değiştirebilir veya kalıcı terminal seçenekleri değerlendirilebilir."
      ],
      [
        "Merkezi yönetim",
        "Uzak ekipmanın izlenmesi, yazılım ve servis yönetimi operatör altyapısıyla birleştirilebilir."
      ]
    ],
    "planning": "Nüfus dağılımı, baz istasyonu tipi, kullanım yoğunluğu, enerji kaynağı ve uydu kapsaması birlikte değerlendirilir. Paylaşılan veya tahsisli kapasite modeli, kullanıcı büyümesi ve işletme maliyeti açısından karşılaştırılır.",
    "section": {
      "title": "Kırsal erişim",
      "items": [
        [
          "Saha",
          "Enerji ve kapsama değerlendirmesi. Nüfus ve coğrafya, kapsama ile kapasite dengesini belirler."
        ],
        [
          "Transmisyon",
          "Uydu üzerinden operatör ağına erişim. Saha erişimi zor olan bölgelerde bakım ve enerji sürekliliği önemlidir."
        ],
        [
          "Hizmet",
          "Yerel mobil şebeke bağlantısı. Kullanıcı sayısı arttıkça kapasite artırım modeli gözden geçirilebilir."
        ]
      ]
    },
    "uses": [
      [
        "Kırsal yerleşimler",
        "Kırsal yerleşimlerde mobil ses ve veri erişimini destekleyen transmisyon."
      ],
      [
        "Uzak bölgeler",
        "Karasal transmisyon tesisatı bulunmayan coğrafyalarda bağlantı."
      ],
      [
        "Topluluk erişimi",
        "Ortak erişim ve kamu hizmetlerinin mobil şebekeye bağlanması."
      ]
    ]
  },
  "Fiber Yedekleme": {
    "intro": "Fiber güzergâhından bağımsız uydu bağlantısıyla erişim sürekliliğini destekleyen yedekleme tasarımı.",
    "features": [
      [
        "Fiziksel çeşitlilik",
        "Uydu bağlantısı fiber kablonun geçtiği fiziksel güzergâhtan bağımsız alternatif erişim sağlar."
      ],
      [
        "Yönlendirme uyumu",
        "Mevcut ağın yönlendirme ve hat kontrol mekanizmaları yedek bağlantıyla birlikte test edilir."
      ],
      [
        "Öncelikli hizmetler",
        "Fiber kapasitesinin tamamı yerine kesinti sırasında gerekli kritik uygulamalar için yedek kapasite ayrılabilir."
      ],
      [
        "Uygulama performansı",
        "Uydu bağlantısının gecikme ve paket kaybı koşullarında kritik uygulamaların davranışı kabul testinde değerlendirilebilir."
      ],
      [
        "Tam veya sınırlı yedek",
        "Tüm trafik yerine kritik uygulamaların taşınması, gereken uydu kapasitesini azaltabilir."
      ],
      [
        "Çoklu bağlantı yönetimi",
        "Uygun yönlendiriciler ve SD-WAN altyapıları üzerinden sağlık kontrolü ve geçiş politikaları uygulanabilir."
      ]
    ],
    "planning": "Ana fiber bağlantının fiziksel güzergâhı, kritik uygulamalar ve hedeflenen geri kazanım süresi belirlenir. Öncelikli veya tam trafik yedeklenmesine göre uydu kapasitesi seçilir; yönlendirme, güvenlik ve oturum davranışı test edilebilir.",
    "section": {
      "title": "Yedekleme modelleri",
      "items": [
        [
          "Bağımsız yol",
          "Karasal güzergâhtan farklı erişim. Ana ve yedek erişimin farklı fiziksel güzergâhlara dayanması ortak arıza riskini azaltabilir."
        ],
        [
          "Geçiş",
          "Yönlendirme ve sağlık kontrolü. Gecikme ve paket kaybı eşikleri uygulama davranışına göre seçilir."
        ],
        [
          "Kapasite",
          "Kritik trafik için boyutlandırma. Tam veya öncelikli trafik yedeklemesine göre gerekli kapasite hesaplanır."
        ]
      ]
    },
    "uses": [
      [
        "Operatör ağları",
        "Operatör omurga veya erişim ağlarına alternatif transmisyon."
      ],
      [
        "Kritik tesisler",
        "Kritik kurum tesislerinin ana yol kesintisinde öncelikli erişimi."
      ],
      [
        "Alternatif transmisyon",
        "Karasal güzergâhtan bağımsız iletişim yolu gereken lokasyonlar."
      ]
    ]
  },
  "Geçici Baz İstasyonu Haberleşmesi": {
    "intro": "Etkinlik, afet ve geçici saha ihtiyaçlarında mobil baz istasyonları için uydu transmisyonu.",
    "features": [
      [
        "Geçici kapsama",
        "Etkinlik veya geçici çalışma alanlarında mobil baz istasyonunun transmisyon ihtiyacı uydu üzerinden karşılanabilir."
      ],
      [
        "Saha hazırlığı",
        "Terminal montaj alanı, enerji beslemesi ve uydu görüşü devreye alma öncesinde değerlendirilir."
      ],
      [
        "Operatör entegrasyonu",
        "IP erişimi, kapasite ve mobil şebeke uyumu hizmet başlamadan önce doğrulanır."
      ],
      [
        "Taşınabilir entegrasyon",
        "Mobil baz istasyonu ve uygun flyaway veya araç üstü VSAT ekipmanı bir arada değerlendirilebilir."
      ],
      [
        "Talebe bağlı kapasite",
        "Yoğunluk ve etkinlik saatlerine göre ileri ve dönüş yönü kaynakları planlanabilir."
      ],
      [
        "Kurulum ve söküm",
        "Tekrar kullanılabilir ekipman seçimi ve saha kabul süreci, geçici hizmetin sonraki lokasyonlarda uygulanmasını destekler."
      ]
    ],
    "planning": "Hizmet süresi, beklenen kullanıcı yoğunluğu ve kurulum sahası belirlenir. Taşınabilir transmisyon terminali, baz istasyonu, enerji ve çekirdek şebeke erişimiyle birlikte boyutlandırılır.",
    "section": {
      "title": "Geçici hizmet planı",
      "items": [
        [
          "İhtiyaç",
          "Etkinlik veya geçici kapsama talebi. Kullanım senaryosu ve hizmet takvimi kapasite rezervasyonunu belirler."
        ],
        [
          "Kurulum",
          "Saha enerjisi ve terminal seçimi. Enerji, yerleşim ve saha erişim izinleri kurulum planında değerlendirilir."
        ],
        [
          "Aktivasyon",
          "Operatör ağıyla bağlantı doğrulaması. Merkezi şebeke ile bağlantı ve mobil servisler kabul testinden geçirilebilir."
        ]
      ]
    },
    "uses": [
      [
        "Etkinlik alanları",
        "Yoğun toplantı, fuar ve etkinlik alanlarında geçici mobil transmisyon."
      ],
      [
        "Geçici şebekeler",
        "Sınırlı süreli proje ve geçici şebeke genişletmesi."
      ],
      [
        "Afet sonrası erişim",
        "Afet sonrasında sivil mobil erişimin yeniden kurulmasına destek."
      ]
    ]
  },
  "7/24 Ağ İzleme (NOC)": {
    "intro": "Terminal erişilebilirliği, performans göstergeleri ve alarmların merkezi takibiyle operasyonel görünürlük.",
    "features": [
      [
        "Merkezi izleme",
        "Hub, Gateway ve uzak terminallerin bağlantı durumu, alarm ve performans göstergeleri takip edilebilir."
      ],
      [
        "Olay sınıflandırma",
        "RF, enerji, kapasite ve IP kaynaklı sorunların ayrıştırılması ilgili teknik ekibe yönlendirmeyi kolaylaştırır."
      ],
      [
        "Raporlama",
        "Olay kayıtları ve performans eğilimleri hizmet değerlendirmesi ve bakım planlamasında kullanılabilir."
      ],
      [
        "RF ve IP göstergeleri",
        "Sinyal kalitesi, erişilebilirlik, gecikme, paket kaybı ve trafik kullanımı uygun izleme kaynakları üzerinden takip edilebilir."
      ],
      [
        "Bildirim ve eskalasyon",
        "Kritik olaylarda ilgili uzman ekibe ve müşteriye sözleşmede belirlenen kanallardan bildirim yapılabilir."
      ],
      [
        "Kök neden analizi",
        "Tekrarlayan olaylar ve performans eğilimleri, iyileştirme önerilerinin geliştirilmesine yardımcı olabilir."
      ]
    ],
    "planning": "İzlenecek Hub, Gateway, terminal ve IP cihazlarının envanteri çıkarılır. Alarm eşikleri, bildirim kanalları, olay öncelikleri ve destek sorumlulukları müşteriyle belirlenir; ölçümler üzerinde mutabık kalınan hizmet seviyeleriyle ilişkilendirilir.",
    "section": {
      "title": "Olay yönetimi",
      "items": [
        [
          "İzleme",
          "Alarm ve performans göstergeleri. Alarm bilgisi cihaz ve servis etkisiyle ilişkilendirilerek sınıflandırılır."
        ],
        [
          "Değerlendirme",
          "Olayın sınıflandırılması ve ilgili ekibe iletilmesi. Yetkili ilk müdahale ve gerektiğinde ilgili uzman ekibe eskalasyon uygulanır."
        ],
        [
          "Takip",
          "Müdahale ve raporlama. Olayın kapanışı, müdahale kayıtları ve kritik durumlarda kök neden değerlendirmesiyle desteklenebilir."
        ]
      ]
    },
    "uses": [
      [
        "Alarm takibi",
        "Terminal, taşıyıcı ve ağ cihazı alarmlarının merkezi takibi."
      ],
      [
        "Performans izleme",
        "Gecikme, paket kaybı ve kapasite eğilimlerinin izlenmesi."
      ],
      [
        "Olay yönetimi",
        "Teknik ekiplerle koordinasyon, kayıt ve olay durum raporlaması."
      ]
    ]
  },
  "Hub İşletme Hizmetleri": {
    "intro": "Hub altyapısında kaynak yönetimi, terminal aktivasyonu ve operasyonel bakım süreçlerine destek.",
    "features": [
      [
        "Terminal aktivasyonu",
        "Yeni terminallerin servis profilleri ve ağ parametreleri yetkili işletme süreçleriyle tanımlanabilir."
      ],
      [
        "Kapasite takibi",
        "Taşıyıcı ve platform kaynaklarının kullanımı izlenerek kapasite ihtiyacı değerlendirilebilir."
      ],
      [
        "Değişiklik yönetimi",
        "Yazılım ve konfigürasyon değişiklikleri planlı bakım ve kayıt süreçleri kapsamında yürütülebilir."
      ],
      [
        "Taşıyıcı yönetimi",
        "İleri ve dönüş taşıyıcılarının sinyal ve kapasite performansı takip edilebilir."
      ],
      [
        "QoS ve trafik grupları",
        "Terminal ve uygulama sınıflarına atanmış trafik önceliği politikaları işletme kapsamında yönetilebilir."
      ],
      [
        "Lisans ve sürüm takibi",
        "Platform lisanslarının doluluğu ve modem yazılım uyumlulukları büyüme ve bakım planına girdi sağlayabilir."
      ]
    ],
    "planning": "Terminal sayısı, Hub kapasitesi, taşıyıcı planı ve lisans durumları incelenir. Hizmet profili yönetimi, yazılım değişiklikleri, yedekleme, bakım pencereleri ve olay müdahale sorumlulukları işletme planında tanımlanır.",
    "section": {
      "title": "İşletme kapsamı",
      "items": [
        [
          "Aktivasyon",
          "Terminal ve servis tanımları. Temel bant, yönetim yazılımı ve modem uyumlulukları takip edilir."
        ],
        [
          "Kaynaklar",
          "Kapasite ve platform durumunun takibi. Kapasite ve lisans doluluğu büyüme planıyla karşılaştırılır."
        ],
        [
          "Bakım",
          "Yetkili değişiklik ve raporlama süreçleri. Planlı değişikliklerin ilgili servisler üzerindeki etkileri önceden değerlendirilir."
        ]
      ]
    },
    "uses": [
      [
        "Terminal yönetimi",
        "Yeni terminallerin kayıt, aktivasyon ve profil yönetimi."
      ],
      [
        "Kapasite yönetimi",
        "İleri/dönüş taşıyıcı ve kapasite kullanımının optimizasyonu."
      ],
      [
        "Platform bakımı",
        "Planlı bakım, yazılım değişikliği ve yedekleme süreçleri."
      ]
    ]
  },
  "Gateway İşletme Hizmetleri": {
    "intro": "Gateway RF ve ağ altyapısının izlenmesi, bakım koordinasyonu ve işletme süreçlerinin yönetilmesi.",
    "features": [
      [
        "RF izleme",
        "Anten, yükselteç ve alıcı zincirinin çalışma göstergeleri yer istasyonu performansının değerlendirilmesini destekler."
      ],
      [
        "Altyapı sürekliliği",
        "Enerji, çevresel koşullar ve IP bağlantılarının durumu işletme kapsamına göre takip edilebilir."
      ],
      [
        "Planlı bakım",
        "Ekipman kontrolleri ve bakım faaliyetleri hizmet etkisi dikkate alınarak planlanabilir."
      ],
      [
        "RF ve spektrum kontrolü",
        "Taşıyıcı kalitesi, güç seviyeleri ve RF ekipman alarmları izlenebilir."
      ],
      [
        "Yedeklilik yönetimi",
        "Yedek RF ve ağ bileşenlerinin hazır olma durumu ve geçiş testleri takip edilebilir."
      ],
      [
        "Tesis altyapısı",
        "Enerji, UPS, jeneratör ve iklimlendirme izleme ve bakım süreçleri işletme kapsamına dahil edilebilir."
      ]
    ],
    "planning": "Gateway tesisinin RF, anten, IP, enerji ve iklimlendirme bileşenleri envanterlenir. Ana ve yedek zincirlerin çalışma durumu, bakım sıklığı, alarm eşikleri ve ilgili birimlerin sorumlulukları belirlenir.",
    "section": {
      "title": "Yer istasyonu işletimi",
      "items": [
        [
          "RF",
          "Anten ve RF bileşenlerinin izlenmesi. Anten mekanik ve kontrol sistemi durumu uygun bakım planıyla değerlendirilir."
        ],
        [
          "Altyapı",
          "Enerji ve IP bağlantılarının takibi. RF zinciri, dönüştürücüler ve yükselticilerin performans kayıtları takip edilir."
        ],
        [
          "Bakım",
          "Planlı faaliyetler ve kayıtlar. Spektrum ve taşıyıcı bozulmalarında ilgili uzman birimler arasında koordinasyon sağlanır."
        ]
      ]
    },
    "uses": [
      [
        "RF altyapısı",
        "Anten, HPA ve çeşitli RF alıcı bileşenlerinin işletilmesi."
      ],
      [
        "Yer istasyonu işletimi",
        "Yer istasyonunun IP, enerji ve çevresel koşullarının yönetimi."
      ],
      [
        "Performans takibi",
        "Taşıyıcı, kullanılabilirlik ve planlı bakım performansının raporlanması."
      ]
    ]
  },
  "Ağ Yönetim Hizmetleri": {
    "intro": "Ağ yapılandırmaları, trafik politikaları ve performans takibinin hizmet gereksinimlerine göre yönetilmesi.",
    "features": [
      [
        "Konfigürasyon yönetimi",
        "Yönlendirme, adresleme ve erişim politikalarındaki yetkili değişiklikler kayıt altına alınabilir."
      ],
      [
        "Performans analizi",
        "Trafik kullanımı, paket kaybı ve gecikme gibi göstergeler ağ performansının değerlendirilmesine yardımcı olur."
      ],
      [
        "Hizmet kalitesi",
        "Trafik sınıflandırma ve önceliklendirme politikaları uygulama gereksinimlerine göre yönetilebilir."
      ],
      [
        "IP ve yönlendirme",
        "Statik/dinamik yönlendirme, adresleme ve kurumun erişim politikaları mevcut ağla uyumlu yönetilebilir."
      ],
      [
        "Segmentasyon ve güvenlik",
        "VLAN, VPN ve güvenlik duvarı politikaları ağ segmentlerinin erişim sınırlarına göre yönetilebilir."
      ],
      [
        "Yedek bağlantı politikaları",
        "Uydu ve karasal erişim yolları arasında sağlık kontrolü ve geçiş davranışı işletme kapsamında takip edilebilir."
      ]
    ],
    "planning": "Merkez, uzak terminaller ve mevcut IP altyapısının adresleme, yönlendirme ve güvenlik politikaları belirlenir. Uygulama öncelikleri, VLAN ayrımı, yedek bağlantı ve konfigürasyon kayıtları ortak işletme planıyla yönetilebilir.",
    "section": {
      "title": "Yönetim kapsamı",
      "items": [
        [
          "Konfigürasyon",
          "Yetkili ağ değişiklikleri. Yeni şubeler ve cihazlar standart adresleme ve servis profilleriyle ağa dahil edilebilir."
        ],
        [
          "Performans",
          "Trafik ve erişim göstergeleri. Trafik ölçümleriyle kapasite yoğunlukları ve uygulama eğilimleri belirlenebilir."
        ],
        [
          "Politika",
          "QoS ve segmentasyon takibi. VPN ve güvenlik duvarı kuralları kurumun onaylı erişim politikalarına göre güncellenebilir."
        ]
      ]
    },
    "uses": [
      [
        "Politika yönetimi",
        "Merkez ve şubeler için ortak yönlendirme, erişim ve QoS politikası."
      ],
      [
        "Trafik analizi",
        "Uygulama bazlı trafik ve performans değerlendirmesi."
      ],
      [
        "Yapılandırma",
        "Uzak ağ cihazlarının yetkilendirilmiş ayar ve profil yönetimi."
      ]
    ]
  },
  "Uzaktan Teknik Destek": {
    "intro": "Yetkili erişim ve teşhis süreçleriyle terminal, ağ ve bağlantı sorunlarının değerlendirilmesi.",
    "features": [
      [
        "Uzaktan teşhis",
        "Yetkili erişimle modem ve ağ cihazlarının durum bilgileri incelenerek sorunun kaynağı değerlendirilebilir."
      ],
      [
        "Saha koordinasyonu",
        "Fiziksel müdahale gereken durumlarda saha ekiplerine teknik bulgular aktarılabilir."
      ],
      [
        "Çözüm doğrulama",
        "Yapılan değişikliklerin ardından bağlantı ve uygulama erişimi kontrol edilerek destek kaydı güncellenebilir."
      ],
      [
        "Bağlantı analizi",
        "Terminal erişilebilirliği, sinyal seviyesi ve modem alarmları üzerinden ilk değerlendirme yapılabilir."
      ],
      [
        "Güvenli uzaktan erişim",
        "Cihaz ayarlarının kontrolü ve gerekli değişiklikler müşteri izni ile yetkili erişim üzerinden gerçekleştirilebilir."
      ],
      [
        "Kayıt ve eskalasyon",
        "Destek talebi önceliği, müdahale adımları ve gerektiğinde saha ekibi yönlendirmesi kayıt altına alınabilir."
      ]
    ],
    "planning": "Destek talebi, etkilenen terminal ve sorun belirtileri kayıt altına alınır. Uygun uzaktan erişim izniyle modem, RF göstergeleri, IP yapılandırması ve olay kayıtları incelenebilir; fiziksel müdahale gerektiren sorunlar ilgili saha birimine yönlendirilir.",
    "section": {
      "title": "Destek süreci",
      "items": [
        [
          "Talep",
          "Sorunun ve kapsamın belirlenmesi. Kullanıcıdan bağlantının ne zaman ve hangi uygulamalarda bozulduğu bilgisi alınır."
        ],
        [
          "Teşhis",
          "Yetkili uzaktan erişimle inceleme. Modem ve yerel ağ ayarları mevcut servis profiliyle karşılaştırılır."
        ],
        [
          "Çözüm",
          "Düzeltme, doğrulama ve saha koordinasyonu. Çözüm sonrası bağlantı ve uygulama erişimi doğrulanarak olay kapatılabilir."
        ]
      ]
    },
    "uses": [
      [
        "Arıza teşhisi",
        "Terminal veya IP bağlantısındaki arızaların ilk uzaktan analizi."
      ],
      [
        "Konfigürasyon desteği",
        "Yetkili kullanıcılarla modem ve ağ ayarlarının kontrolü."
      ],
      [
        "Saha ekipleri",
        "Fiziksel arızalarda saha ekipleriyle teknik koordinasyon."
      ]
    ]
  },
  "Uydu Sistemi Danışmanlığı": {
    "intro": "Kapsama, kapasite, terminal ve hizmet ihtiyaçlarının değerlendirilerek uygun uydu mimarisinin belirlenmesi.",
    "features": [
      [
        "İhtiyaç analizi",
        "Kapsama, trafik profili, kullanıcı sayısı ve hizmet sürekliliği hedefleri teknik tasarımın temelini oluşturur."
      ],
      [
        "Teknoloji karşılaştırması",
        "Frekans bandı, uydu kapasitesi ve terminal seçenekleri teknik ve ekonomik ölçütlerle karşılaştırılabilir."
      ],
      [
        "Mühendislik raporu",
        "Bağlantı bütçesi ve sistem alternatifleri karar sürecini destekleyen teknik çıktılara dönüştürülebilir."
      ],
      [
        "Link bütçesi",
        "Anten çapı, RF gücü, modülasyon ve sistem marjları hedeflenen trafik ve kullanılabilirlik için hesaplanabilir."
      ],
      [
        "Maliyet değerlendirmesi",
        "Yatırım, kapasite ve işletme giderleri alternatif mimariler için karşılaştırılabilir."
      ],
      [
        "Teknik yol haritası",
        "Ekipman listesi, uygulama adımları, riskler ve kabul kriterleri birlikte değerlendirilebilir."
      ]
    ],
    "planning": "Müşterinin lokasyonları, hizmet kullanım senaryosu, mevcut altyapısı ve yatırım hedefleri analiz edilir. Alternatif uydu, frekans, terminal, kapasite ve işletme modelleri link bütçesi ve maliyet karşılaştırmasıyla değerlendirilerek uygulanabilir çözüm önerisi sunulabilir.",
    "section": {
      "title": "Mühendislik çıktıları",
      "items": [
        [
          "Analiz",
          "İhtiyaç ve kapsama değerlendirmesi. Gereksinimler ölçülebilir hizmet ve kabul kriterleriyle ilişkilendirilir."
        ],
        [
          "Tasarım",
          "Teknoloji ve bağlantı bütçesi seçenekleri. Alternatiflerin kapsama, kapasite ve saha koşullarına göre avantajları incelenir."
        ],
        [
          "Rapor",
          "Alternatifler ve teknik öneriler. Hesap sonuçları sistem mimarisi ve ekipman seçiminde kullanılır."
        ]
      ]
    },
    "uses": [
      [
        "İhtiyaç analizi",
        "Kurumların mevcut veya yeni uydu haberleşme projesinin ihtiyaçlarının tanımlanması."
      ],
      [
        "Teknoloji seçimi",
        "Teknoloji ve ekipman seçeneklerinin tarafsız teknik değerlendirmesi."
      ],
      [
        "Bağlantı bütçesi",
        "Bağlantı bütçesi ile kapasite, RF gücü ve kullanılabilirlik öngörüsü."
      ]
    ]
  },
  "Uydu Kapasitesi Tedariği": {
    "intro": "Kapsama, frekans bandı ve trafik gereksinimlerine göre kapasite seçeneklerinin değerlendirilmesi.",
    "features": [
      [
        "Kapsama analizi",
        "Hedef lokasyonların uydu hüzmeleri içindeki konumu ve RF performansı değerlendirilir."
      ],
      [
        "Kapasite boyutlandırma",
        "İleri ve dönüş yönü trafik ihtiyacı, paylaşım modeli ve bant genişliği birlikte incelenir."
      ],
      [
        "Tedarik değerlendirmesi",
        "Teknik uygunluk, hizmet koşulları ve ticari seçenekler müşteri gereksinimlerine göre karşılaştırılabilir."
      ],
      [
        "CIR/PIR profilleri",
        "Garantili ve tepe hız hedefleri, uygulama talebine ve kaynak modeline göre değerlendirilebilir."
      ],
      [
        "Güç ve bant genişliği",
        "Uydu güç kaynağı, modülasyon ve spektral verim taşıyıcı tahsisinin teknik değerlendirmesinde kullanılır."
      ],
      [
        "Kapasite büyümesi",
        "Geçici veya kalıcı kaynak ihtiyaçları ve gelecekteki artırım planı karşılaştırılabilir."
      ]
    ],
    "planning": "Terminal lokasyonları, ileri/dönüş yönü trafik talebi, ortalama ve yoğun saat kullanımı belirlenir. Uydu EIRP/G/T, kapsama ve bant genişliği kaynakları link bütçesiyle doğrulanarak uygun kapasite modeli ve süresi değerlendirilebilir.",
    "section": {
      "title": "Kapasite modelleri",
      "items": [
        [
          "Kapsama",
          "Hüzme ve hizmet bölgesi analizi. Terminal lokasyonunda hüzme seviyeleri ve uydu görüşü dikkate alınır."
        ],
        [
          "Kaynak",
          "Bant genişliği ve trafik profili. Paylaşımlı, tahsisli veya SCPC kapasite modelleri ileri/dönüş talebine göre karşılaştırılır."
        ],
        [
          "Değerlendirme",
          "Teknik ve ticari seçeneklerin karşılaştırılması. Sistem gücü, bant genişliği ve hizmet maliyetleri birlikte değerlendirilir."
        ]
      ]
    },
    "uses": [
      [
        "Kapasite planlama",
        "Kurumsal ağların yoğun saat ve uzun dönem bant genişliği ihtiyacının hesaplanması."
      ],
      [
        "Kapsama analizi",
        "Uydu kapsaması ve terminal bağlantı seviyelerinin incelenmesi."
      ],
      [
        "Taşıyıcı ihtiyaçları",
        "Taşıyıcılar için güç, sembol hızı ve RF bant genişliği planlaması."
      ]
    ]
  },
  "Hub ve Gateway Tasarımı": {
    "intro": "RF zinciri, modem platformu, ağ ve işletme gereksinimlerinin bütünleşik tasarımı.",
    "features": [
      [
        "RF tasarımı",
        "Anten çapı, yükselteç gücü ve alıcı zinciri bağlantı bütçesi ile hedef kapasiteye göre boyutlandırılır."
      ],
      [
        "Hub platformu",
        "Modem kaynakları, terminal sayısı ve taşıyıcı gereksinimleri platform seçiminde değerlendirilir."
      ],
      [
        "Altyapı planı",
        "Enerji, soğutma, IP bağlantıları ve yedeklilik yer istasyonu tasarımının parçası olarak ele alınır."
      ],
      [
        "RF zinciri boyutlandırma",
        "Anten G/T ve EIRP hedefleri, HPA/SSPA, alıcı zinciri ve frekans dönüşüm bileşenlerinin seçiminde kullanılır."
      ],
      [
        "Temel bant ve IP altyapısı",
        "Modülatör-demodülatör kapasitesi, yönetim sistemi ve IP erişim arayüzleri birlikte planlanabilir."
      ],
      [
        "Yedeklilik ve tesis",
        "RF, modem, enerji, IP ve gerekirse coğrafi yedekleme seçenekleri kullanılabilirlik gereksinimlerine göre değerlendirilebilir."
      ]
    ],
    "planning": "Terminal sayısı, taşıyıcı kapasitesi, uydu kaynakları ve karasal bağlantı gereksinimleri belirlenir. RF link bütçesi, temel bant lisansları, ağ güvenliği, yedeklilik, güç ve soğutma yükleri üzerinden sistem mimarisi ve teknik tasarım oluşturulabilir.",
    "section": {
      "title": "Tasarım bileşenleri",
      "items": [
        [
          "RF",
          "Anten ve alıcı-verici zinciri. İleri ve dönüş taşıyıcılarının RF/IF dağıtımı teknik tasarımda ele alınır."
        ],
        [
          "Platform",
          "Hub kapasitesi ve modem altyapısı. Lisans ve sunucu altyapısında terminal sayısı ve kapasite büyümesi öngörülür."
        ],
        [
          "Süreklilik",
          "Yedeklilik ve IP entegrasyonu. Yer istasyonu enerji, soğutma ve yedeklilik gereksinimleri belirlenir."
        ]
      ]
    },
    "uses": [
      [
        "Yer istasyonu tasarımı",
        "Yeni Gateway tesisleri için konsept ve detaylı mühendislik tasarımı."
      ],
      [
        "RF planlama",
        "Anten, RF güç, alıcı zinciri ve taşıyıcı kaynaklarının hesaplanması."
      ],
      [
        "Ölçeklenebilir altyapı",
        "Terminal sayısı ve trafik artışına uygun merkez altyapı büyümesi."
      ]
    ]
  },
  "VSAT Ağ Tasarımı": {
    "intro": "Terminal profilleri, bağlantı bütçesi ve trafik gereksinimlerine göre VSAT ağı tasarımı.",
    "features": [
      [
        "Ağ topolojisi",
        "Yıldız, noktadan noktaya veya hibrit yapı uygulamaların trafik akışına göre seçilebilir."
      ],
      [
        "Terminal boyutlandırma",
        "Anten kazancı, RF gücü ve modem yetenekleri bağlantı bütçesiyle birlikte değerlendirilir."
      ],
      [
        "Kapasite modeli",
        "Eşzamanlı trafik, paylaşım oranı ve büyüme beklentisi uydu kaynak planını belirler."
      ],
      [
        "Servis profilleri",
        "Farklı saha grupları için hız, CIR/PIR ve uygulama erişim gereksinimleri tanımlanabilir."
      ],
      [
        "IP ve QoS",
        "Adresleme, VPN ve uygulama öncelikleri kurumun mevcut IP altyapısıyla uyumlu seçilir."
      ],
      [
        "Ölçeklenebilir yönetim",
        "Terminal aktivasyon modeli, Hub lisansları, adres planı ve büyüme kaynakları tasarımda birlikte değerlendirilir."
      ]
    ],
    "planning": "Saha koordinatları, terminal adedi ve uygulama trafiğiyle ağın kapasite ve kullanılabilirlik hedefleri belirlenir. Topoloji, terminal profili, modem, RF donanımı, adresleme ve QoS tasarlanır; pilot uygulama ve kabul kriterleri oluşturulabilir.",
    "section": {
      "title": "Tasarım parametreleri",
      "items": [
        [
          "Topoloji",
          "Yıldız, noktadan noktaya veya hibrit. Merkez bağımlılığı, saha-saha trafik gereksinimi ve karasal ağ entegrasyonu topoloji seçimini etkiler."
        ],
        [
          "Terminal",
          "Bağlantı bütçesi ve ekipman seçimi. Farklı hüzme seviyelerindeki terminallere farklı donanım profilleri atanabilir."
        ],
        [
          "Kapasite",
          "Trafik profili ve kaynak boyutlandırması. Saha kabulünde RF değerleri, IP ulaşılabilirliği ve uygulama davranışı doğrulanabilir."
        ]
      ]
    },
    "uses": [
      [
        "Topoloji seçimi",
        "Çok noktalı ağ için yıldız, noktadan noktaya veya hibrit model seçimi."
      ],
      [
        "Terminal boyutlandırma",
        "Farklı lokasyonlardaki terminal ve RF donanımının belirlenmesi."
      ],
      [
        "Kapasite planlama",
        "Ağın mevcut ve öngörülen trafik yüküne göre kapasite planlaması."
      ]
    ]
  },
  "Ağ Mimarisi ve Network Servisleri": {
    "intro": "Yönlendirme, ağ ayrımı, erişim politikaları ve hizmet kalitesi gereksinimlerine uygun mimari tasarımı.",
    "features": [
      [
        "IP mimarisi",
        "Adresleme ve yönlendirme planı mevcut kurum altyapısı ve uzak lokasyonların gereksinimleriyle uyumlu hazırlanabilir."
      ],
      [
        "Ağ segmentasyonu",
        "Farklı kullanıcı ve uygulama grupları için ayrı ağ bölümleri ve erişim politikaları tasarlanabilir."
      ],
      [
        "QoS tasarımı",
        "Uygulamaların gecikme ve bant genişliği ihtiyaçlarına göre trafik sınıfları belirlenebilir."
      ],
      [
        "Dinamik yönlendirme",
        "BGP, OSPF veya diğer uygun yönlendirme seçenekleri kurumun ağ yapısına göre değerlendirilebilir."
      ],
      [
        "VPN ve erişim kontrolü",
        "Kurumun bilgi güvenliği şartlarına göre özel erişim ve güvenlik duvarı politikaları tasarlanabilir."
      ],
      [
        "Hibrit erişim",
        "Uydu, fiber ve mobil bağlantıların birlikte kullanıldığı SD-WAN veya yedekli mimariler incelenebilir."
      ]
    ],
    "planning": "Mevcut IP topolojisi, uygulamalar, güvenlik sınırları, trafik yoğunluğu ve bağlantı çeşitliliği incelenir. Kuruma özel adresleme, yönlendirme, VLAN, VPN ve uydu/karasal geçiş politikaları geliştirilerek doğrulama testleri planlanabilir.",
    "section": {
      "title": "Network servisleri",
      "items": [
        [
          "Adresleme",
          "IP planı ve yönlendirme. Merkez ve şube ağlarında çakışmayan adres planı ve erişim sınırları oluşturulur."
        ],
        [
          "Segmentasyon",
          "Ağ ayrımı ve erişim kontrolü. Uygulama trafiği, gecikme ve bant genişliği ihtiyaçlarına göre sınıflandırılır."
        ],
        [
          "QoS",
          "Trafik sınıflandırma ve öncelik. Özel ağın internet çıkışı ve yetkilendirilen lokasyonları belirlenir."
        ]
      ]
    },
    "uses": [
      [
        "IP adresleme",
        "Kurum çapında IPv4/IPv6 adresleme ve yönlendirme planının oluşturulması."
      ],
      [
        "QoS",
        "Uygulama önceliklerinin ve bant genişliği politikalarının belirlenmesi."
      ],
      [
        "Özel ağlar",
        "Kapalı kullanıcı grubu, VPN ve kurum içi uygulama erişiminin tasarlanması."
      ]
    ]
  },
  "Sistem Entegrasyonu": {
    "intro": "Anten, RF, modem ve IP ağ bileşenlerinin uyumluluk değerlendirmesi ve entegrasyon planlaması.",
    "features": [
      [
        "Arayüz analizi",
        "Farklı üreticilerin ekipmanları ve mevcut sistemler arasındaki teknik uyumluluk değerlendirilir."
      ],
      [
        "Entegrasyon testleri",
        "RF ve IP bileşenlerinin birlikte çalışması belirlenen test senaryolarıyla doğrulanabilir."
      ],
      [
        "Kabul dokümantasyonu",
        "Konfigürasyon, test sonuçları ve işletme bilgileri proje teslim çıktıları olarak hazırlanabilir."
      ],
      [
        "Enerji entegrasyonu",
        "Güç kaynağı, yükler ve besleme arayüzlerinin uygunluğu ekipman gereksinimleriyle birlikte değerlendirilebilir."
      ],
      [
        "Mevcut ağla uyum",
        "IP adresleme, ağ erişim politikaları ve yönetim sistemleri mevcut altyapıyla uyumlu hale getirilebilir."
      ],
      [
        "Devir ve işletme hazırlığı",
        "Operatör eğitimi, işletme prosedürleri ve teknik destek sorumlulukları kabul sonrasında belirlenebilir."
      ]
    ],
    "planning": "Mevcut ve yeni ekipmanların donanım, yazılım, RF, IP ve enerji arayüzleri belirlenir. Uyum matrisi ve entegrasyon planı hazırlanır; laboratuvar, saha ve uçtan uca kabul testleri proje kapsamına göre gerçekleştirilir.",
    "section": {
      "title": "Entegrasyon süreci",
      "items": [
        [
          "Analiz",
          "Arayüz ve gereksinimlerin belirlenmesi. Arayüz, güç, fiziksel boyut ve yazılım sürümü gereksinimleri kayıt altına alınır."
        ],
        [
          "Entegrasyon",
          "Bileşenlerin uyumlu hale getirilmesi. Tanımlanan kabul kriterleriyle bileşen ve uçtan uca testler yapılabilir."
        ],
        [
          "Kabul",
          "Test ve dokümantasyon. Saha devreye alma, eğitim ve teslim dokümanları planlanır."
        ]
      ]
    },
    "uses": [
      [
        "Arayüz uyumluluğu",
        "Mevcut anten, modem, RF ve IP bileşenlerinin uyumluluk analizi."
      ],
      [
        "Sistem testleri",
        "Laboratuvar ve saha şartlarında bağlantı ve performans doğrulaması."
      ],
      [
        "Devreye alma",
        "Yeni sistemin kurumun mevcut işletme ve yönetim altyapısına dahil edilmesi."
      ]
    ]
  },
  "Projelendirme ve Fizibilite": {
    "intro": "Alternatif mimarilerin teknik ve ekonomik açıdan değerlendirilmesi, kapsam ve uygulama planının hazırlanması.",
    "features": [
      [
        "Teknik fizibilite",
        "Kapsama, kapasite, saha koşulları ve ekipman seçenekleri uygulanabilirlik açısından incelenir."
      ],
      [
        "Ekonomik değerlendirme",
        "Yatırım ve işletme maliyetleri alternatif çözüm senaryoları üzerinden karşılaştırılabilir."
      ],
      [
        "Uygulama planı",
        "Tedarik, kurulum, test ve kabul aşamaları proje bağımlılıklarıyla birlikte planlanabilir."
      ],
      [
        "Alternatif çözüm karşılaştırması",
        "Uydu, karasal ve hibrit seçeneklerin kapsama, kapasite ve saha koşulları karşılaştırılabilir."
      ],
      [
        "Toplam sahip olma maliyeti",
        "Yatırımın yanı sıra kapasite, bakım ve işletme giderlerinin dönemlere göre dağılımı incelenebilir."
      ],
      [
        "Risk ve bağımlılıklar",
        "Tedarik, izin, çevresel koşullar ve teknik bağımlılıkların proje üzerindeki etkisi değerlendirilebilir."
      ]
    ],
    "planning": "Proje ihtiyacı ve saha verileri toplanarak alternatif çözüm mimarileri teknik ve ekonomik açıdan karşılaştırılır. Link bütçesi, kapasite, maliyet, tedarik süresi ve risk analizleri bir arada değerlendirilir; uygulanabilir seçenekler için yol haritası hazırlanabilir.",
    "section": {
      "title": "Proje çıktıları",
      "items": [
        [
          "İhtiyaç",
          "Teknik ve operasyonel kapsam. Farklı teknolojilerin gereksinimleri karşılama durumu ve varsayımları belirtilir."
        ],
        [
          "Fizibilite",
          "Alternatifler ve maliyet varsayımları. Teknik şartlarda ölçülebilir hedefler ve doğrulama yöntemleri tanımlanabilir."
        ],
        [
          "Plan",
          "Uygulama ve kabul aşamaları. Proje aşamaları, sorumlulukları ve dönemsel bütçe ihtiyaçları planlanabilir."
        ]
      ]
    },
    "uses": [
      [
        "Fizibilite",
        "Yeni uydu veya hibrit ağ projesinin teknik ve ekonomik uygunluğu."
      ],
      [
        "Teknik şartlar",
        "İhale veya tedarik öncesi teknik şartname girdilerinin hazırlanması."
      ],
      [
        "Proje planlama",
        "Kurulum ve kabul adımlarının zaman ve kaynak açısından planlanması."
      ]
    ]
  },
  "Teknik Eğitim ve Operasyon Desteği": {
    "intro": "Uydu haberleşmesi, terminal işletimi ve ağ yönetimi konularında ihtiyaca uygun eğitim ve operasyon desteği.",
    "features": [
      [
        "Teknik eğitim",
        "Uydu haberleşmesi, terminal bileşenleri ve ağ yönetimi konuları katılımcı profiline göre ele alınabilir."
      ],
      [
        "Uygulamalı çalışmalar",
        "Yetkili eğitim ortamında kurulum, izleme ve temel sorun değerlendirme örnekleri incelenebilir."
      ],
      [
        "Operasyon desteği",
        "İşletme dokümanları ve teknik bilgi aktarımı ekiplerin sistem yönetimine hazırlanmasını destekler."
      ],
      [
        "RF ölçüm ve link bütçesi",
        "Sinyal göstergeleri, anten, güç ve bağlantı marjı kavramları katılımcı seviyesine uygun anlatılabilir."
      ],
      [
        "Merkezi sistem eğitimi",
        "Hub, Gateway ve ağ izleme uygulamaları rol bazlı kontrollü eğitim içeriklerine dahil edilebilir."
      ],
      [
        "Eğitim hedefleri",
        "Katılımcıların kazanımları, iş rolüne uygun uygulama ve değerlendirme yöntemleriyle gözden geçirilebilir."
      ]
    ],
    "planning": "Katılımcıların mevcut bilgi düzeyi, kullandığı ekipman ve görev alanları değerlendirilir. Teorik anlatım ve yetkili eğitim ortamındaki uygulamalarla öğrenme hedefleri belirlenir; işletme dokümanları ve destek kapsamı proje ihtiyaçlarına göre planlanabilir.",
    "section": {
      "title": "Eğitim kapsamı",
      "items": [
        [
          "Temeller",
          "Sistem ve hizmet bileşenleri. Eğitim başlıkları kullanıcının rolü ve sistem tipine göre seçilir."
        ],
        [
          "Uygulama",
          "Katılımcı profiline uygun teknik çalışmalar. Uygulamalar kontrollü eğitim ortamına ve ilgili güvenlik koşullarına uygun yürütülür."
        ],
        [
          "Destek",
          "Dokümantasyon ve işletme bilgisi. Eğitim sonrası dokümanlar ve kararlaştırılan destek kanalları katılımcılara sunulabilir."
        ]
      ]
    },
    "uses": [
      [
        "Teknik eğitim",
        "Saha veya merkez teknik ekiplerinin uydu ve IP ağ bilgisi edinmesi."
      ],
      [
        "İşletme süreçleri",
        "Hub, Gateway, NOC ve bakım süreçlerinin anlaşılması."
      ],
      [
        "Saha desteği",
        "Terminal ve ağ ekipmanı için kurumun yetkilendirdiği teknik destek."
      ]
    ]
  }
};
