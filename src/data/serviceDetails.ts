export const serviceDetails: Record<string,{advantages:string[];technical:string;architecture:string[]}> = {
  "TürksatNet Ka-Bant İnternet": {
    "advantages": [
      "Spot hüzme kapasitesi",
      "Kompakt terminal seçenekleri",
      "İhtiyaca göre erişim profili"
    ],
    "technical": "Yağış etkisi, kapsama ve terminal boyutlandırması birlikte değerlendirilir.",
    "architecture": [
      "Kullanıcı ağı",
      "Ka-Bant terminal",
      "Uydu",
      "Gateway",
      "İnternet"
    ]
  },
  "TürksatNet Ku-Bant İnternet": {
    "advantages": [
      "Bölgesel kapsama seçenekleri",
      "Farklı anten boyutları",
      "Esnek kapasite planı"
    ],
    "technical": "Anten kazancı, RF gücü ve uydu kapsaması bağlantı bütçesine göre seçilir.",
    "architecture": [
      "Kullanıcı ağı",
      "Ku-Bant terminal",
      "Uydu",
      "Gateway",
      "İnternet"
    ]
  },
  "Bireysel Uydu İnterneti": {
    "advantages": [
      "Yerel Wi-Fi erişimi",
      "Karasal hat gerektirmeyen erişim",
      "Ev kullanımına uygun terminal"
    ],
    "technical": "Kurulum için açık uydu görüşü, enerji ve uygun hizmet paketi gerekir.",
    "architecture": [
      "Ev ağı",
      "Uydu terminali",
      "Uydu",
      "Gateway",
      "İnternet"
    ]
  },
  "Kurumsal Uydu İnterneti": {
    "advantages": [
      "Özel IP ağı seçenekleri",
      "VPN entegrasyonu",
      "Trafik önceliklendirme"
    ],
    "technical": "Kurumsal uygulamaların trafik profili, adresleme ve erişim politikaları birlikte planlanır.",
    "architecture": [
      "Şube ağı",
      "VSAT",
      "Uydu",
      "Hub",
      "Kurum merkezi"
    ]
  },
  "Yedek İnternet": {
    "advantages": [
      "Bağımsız erişim yolu",
      "Otomatik geçiş seçeneği",
      "Kritik trafik önceliği"
    ],
    "technical": "Geçiş davranışı yönlendirici ve bağlantı sağlık kontrollerine göre yapılandırılır.",
    "architecture": [
      "Kurum ağı",
      "Yedek yönlendirici",
      "Uydu terminali",
      "Uydu",
      "Gateway"
    ]
  },
  "Tahsisli (Dedicated) İnternet": {
    "advantages": [
      "Ayrılmış kapasite",
      "Öngörülebilir kaynak planı",
      "Simetrik veya asimetrik profil"
    ],
    "technical": "Tahsis edilen kapasite ve hizmet koşulları proje kapsamında belirlenir.",
    "architecture": [
      "Müşteri ağı",
      "Terminal",
      "Uydu",
      "Gateway",
      "İnternet"
    ]
  },
  "PeycON Anten Çözümleri": {
    "advantages": [
      "Platforma uygun anten",
      "RF uyumluluğu",
      "Kurulum esnekliği"
    ],
    "technical": "Anten tipi ve modem uyumluluğu ürün bazında değerlendirilir.",
    "architecture": []
  },
  "Flyaway Anten Sistemleri": {
    "advantages": [
      "Taşınabilir yapı",
      "Saha kurulumu",
      "Modüler ekipman"
    ],
    "technical": "Taşıma boyutları, yönlendirme yöntemi ve RF bileşenleri modele göre değişir.",
    "architecture": []
  },
  "Manpack Terminalleri": {
    "advantages": [
      "Kompakt taşıma",
      "Geçici saha erişimi",
      "Enerji seçenekleri"
    ],
    "technical": "Terminal ağırlığı, güç tüketimi ve anten özellikleri ürün seçimine bağlıdır.",
    "architecture": []
  },
  "Araç Üzeri Uydu Sistemleri": {
    "advantages": [
      "SOTP ve SOTM seçenekleri",
      "Araç ağı entegrasyonu",
      "Platforma uygun montaj"
    ],
    "technical": "SOTP duraklama sırasında, SOTM uygun takip anteniyle hareket halinde bağlantı sağlar.",
    "architecture": []
  },
  "Kurumsal VSAT Ağları": {
    "advantages": [
      "Merkezi terminal yönetimi",
      "Paylaşımlı veya tahsisli kapasite",
      "QoS politikaları"
    ],
    "technical": "Yıldız, noktadan noktaya veya hibrit mimari uygulama gereksinimlerine göre seçilir.",
    "architecture": [
      "Uzak şubeler",
      "VSAT terminalleri",
      "Uydu",
      "Hub",
      "Kurumsal ağ"
    ]
  },
  "Çok Şubeli Kurumsal Ağlar": {
    "advantages": [
      "Ortak erişim politikası",
      "Şube bazlı kapasite",
      "Merkezi görünürlük"
    ],
    "technical": "Şube trafiği ve merkez uygulamalarının gereksinimleri ayrı değerlendirilir.",
    "architecture": [
      "Şubeler",
      "VSAT",
      "Uydu",
      "Hub",
      "Merkez"
    ]
  },
  "Bankacılık ve ATM Haberleşmesi": {
    "advantages": [
      "Alternatif erişim",
      "Özel ağ entegrasyonu",
      "İşlem trafiği önceliği"
    ],
    "technical": "Finansal veri güvenliği kurumun güvenlik politikaları ve şifreleme altyapısıyla sağlanır.",
    "architecture": [
      "ATM / şube",
      "Yönlendirici",
      "VSAT",
      "Uydu",
      "Hub / banka ağı"
    ]
  },
  "Perakende Zinciri Haberleşmesi": {
    "advantages": [
      "POS erişimi",
      "Merkezi stok uygulamaları",
      "Mağaza bazlı yönetim"
    ],
    "technical": "Ödeme ve stok trafiği genel kullanıcı erişiminden ayrılabilir.",
    "architecture": [
      "Mağaza ağı",
      "VSAT",
      "Uydu",
      "Hub",
      "Merkez"
    ]
  },
  "Enerji, Maden ve Petrol Sektörü Haberleşmesi": {
    "advantages": [
      "Telemetri erişimi",
      "Uzaktan izleme",
      "Saha veri aktarımı"
    ],
    "technical": "SCADA ve diğer operasyon ağları için erişim ayrımı ve gecikme gereksinimleri değerlendirilir.",
    "architecture": [
      "Saha ağı",
      "VSAT",
      "Uydu",
      "Hub",
      "Kontrol merkezi"
    ]
  },
  "Özel Uydu Ağları": {
    "advantages": [
      "Kapalı kullanıcı grubu",
      "Özel adresleme",
      "Erişim politikaları"
    ],
    "technical": "Ağ izolasyonu ve gerektiğinde şifreleme ayrı tasarım bileşenleridir.",
    "architecture": []
  },
  "Tahsisli Hub ve Gateway": {
    "advantages": [
      "Özel platform",
      "RF ve IP entegrasyonu",
      "Ölçeklenebilir kaynaklar"
    ],
    "technical": "Hub kapasitesi, Gateway RF zinciri ve yedeklilik birlikte boyutlandırılır.",
    "architecture": []
  },
  "SCPC Çözümleri": {
    "advantages": [
      "Tahsisli taşıyıcı",
      "Noktadan noktaya bağlantı",
      "Bağlantı bütçesine dayalı tasarım"
    ],
    "technical": "Her yön için sembol hızı, MODCOD ve bant genişliği ayrı hesaplanır.",
    "architecture": [
      "Uç A",
      "SCPC modem / RF",
      "Uydu",
      "SCPC modem / RF",
      "Uç B"
    ]
  },
  "Afet İletişimi": {
    "advantages": [
      "Alternatif erişim",
      "Geçici hizmet noktaları",
      "Saha koordinasyonu"
    ],
    "technical": "Enerji ve terminal kurulum koşulları saha planına dahil edilir.",
    "architecture": []
  },
  "Taşınabilir Haberleşme Platformu": {
    "advantages": [
      "Mobil platform",
      "Wi-Fi ve yerel ağ",
      "Bağımsız enerji seçenekleri"
    ],
    "technical": "Uydu terminali, yerel erişim ve enerji bileşenleri proje konfigürasyonuna göre birleştirilir.",
    "architecture": []
  },
  "Afet ve Acil Durum Haberleşmesi": {
    "advantages": [
      "Karasal altyapıdan bağımsız erişim",
      "Geçici ağ",
      "Koordinasyon desteği"
    ],
    "technical": "Saha erişimi için enerji, açık uydu görüşü ve yetkili kullanım koşulları değerlendirilir.",
    "architecture": []
  },
  "Mobil Komuta Merkezi": {
    "advantages": [
      "Bütünleşik yerel ağ",
      "Ses ve veri erişimi",
      "Mobil platform"
    ],
    "technical": "Platformun enerji, montaj ve kurumsal ağ gereksinimleri birlikte ele alınır.",
    "architecture": []
  },
  "Kamu Kurumları Haberleşme Çözümleri": {
    "advantages": [
      "Uzak hizmet noktalarına erişim",
      "Özel ağ seçenekleri",
      "Merkezi yönetim"
    ],
    "technical": "Kamu uygulamalarına erişim kurumun yetkilendirme politikalarına göre düzenlenir.",
    "architecture": []
  },
  "Askerî Uydu Haberleşmesi": {
    "advantages": [
      "Kuruma özel hizmet planı",
      "Yetkili erişim",
      "Platform uyumluluğu"
    ],
    "technical": "Hizmet kapsamı ve güvenlik gereksinimleri yetkili kurumla belirlenir.",
    "architecture": []
  },
  "Mobil VSAT Sistemleri": {
    "advantages": [
      "Taşınabilir terminal",
      "Geçici bağlantı",
      "Farklı platform seçenekleri"
    ],
    "technical": "Terminal seçimi saha koşulları ve bağlantı gereksinimlerine bağlıdır.",
    "architecture": []
  },
  "Sky-WiFi": {
    "advantages": [
      "Kamusal kablosuz erişim",
      "Merkezi kullanıcı yönetimi",
      "Uydu destekli internet"
    ],
    "technical": "Erişim noktası kapasitesi, enerji ve kullanıcı politikaları saha bazında belirlenir.",
    "architecture": [
      "Kullanıcılar",
      "Wi-Fi erişim noktası",
      "Yerel ağ / VSAT",
      "Uydu",
      "Gateway"
    ]
  },
  "Telsiz Altyapı Çözümleri": {
    "advantages": [
      "IP tabanlı entegrasyon",
      "Uzak nokta bağlantısı",
      "Mevcut altyapıyla uyum"
    ],
    "technical": "Telsiz ve IP arayüzleri ile yetkilendirme koşulları proje bazında değerlendirilir.",
    "architecture": []
  },
  "Gemi İnterneti": {
    "advantages": [
      "Stabilize anten",
      "Operasyon ve kullanıcı ağı ayrımı",
      "Rota bazlı kapasite"
    ],
    "technical": "Anten, RF gücü ve modem seçimi seyir bölgesi ve kurulum koşullarına bağlıdır.",
    "architecture": [
      "Gemi ağı",
      "Stabilize terminal",
      "Uydu",
      "Gateway",
      "İnternet"
    ]
  },
  "Ticari Denizcilik Haberleşmesi": {
    "advantages": [
      "Filo veri erişimi",
      "Kurumsal uygulamalar",
      "Uzaktan bakım"
    ],
    "technical": "Gemi operasyon trafiği için kapasite ve öncelik politikaları planlanabilir.",
    "architecture": []
  },
  "Mürettebat İnternet Hizmetleri": {
    "advantages": [
      "Kullanıcı bazlı erişim",
      "Kota ve hız politikaları",
      "Operasyon ağından ayrım"
    ],
    "technical": "Kabin ve ortak alan erişimi gemi içi ağ tasarımına göre düzenlenir.",
    "architecture": []
  },
  "Açık Deniz Platformları Haberleşmesi": {
    "advantages": [
      "Uzak tesis bağlantısı",
      "Telemetri aktarımı",
      "Kurumsal erişim"
    ],
    "technical": "Deniz ortamına uygun ekipman ve bağlantı kullanılabilirliği değerlendirilir.",
    "architecture": []
  },
  "Balıkçılık Filosu Haberleşmesi": {
    "advantages": [
      "Filo iletişimi",
      "Hava durumu erişimi",
      "Kompakt terminal seçenekleri"
    ],
    "technical": "Tekne boyutu, enerji ve seyir bölgesi terminal seçiminde belirleyicidir.",
    "architecture": []
  },
  "Sahil Güvenlik Haberleşmesi": {
    "advantages": [
      "Yetkili kurumsal erişim",
      "Deniz platformu uyumu",
      "Kara merkezi bağlantısı"
    ],
    "technical": "Hizmet kapsamı ilgili kurumun operasyon ve güvenlik koşullarına göre belirlenir.",
    "architecture": []
  },
  "Uçak İçi İnternet (IFC)": {
    "advantages": [
      "Kabin Wi-Fi",
      "Kullanıcı erişim politikaları",
      "Ayrılmış yolcu ağı"
    ],
    "technical": "Hava aracı entegrasyonu ve sertifikasyon gereksinimleri karşılanmalıdır.",
    "architecture": [
      "Kabin ağı",
      "Hava terminali",
      "Uydu",
      "Gateway",
      "İnternet"
    ]
  },
  "İHA Uydu Haberleşmesi": {
    "advantages": [
      "Sivil veri aktarımı",
      "Platform uyumluluğu",
      "Yer merkezi erişimi"
    ],
    "technical": "Hava aracı entegrasyonu, yetkilendirme ve hizmet koşulları proje bazında değerlendirilir.",
    "architecture": []
  },
  "Yer-Hava Haberleşmesi": {
    "advantages": [
      "Yer merkezi bağlantısı",
      "Tamamlayıcı uydu erişimi",
      "Platforma uygun entegrasyon"
    ],
    "technical": "Bağlantı türü ve hava aracı uyumluluğu uygulamaya göre belirlenir.",
    "architecture": []
  },
  "Devlet ve Özel Hava Platformları Haberleşmesi": {
    "advantages": [
      "Platforma özel terminal",
      "Kurumsal ağ erişimi",
      "Aerodinamik entegrasyon"
    ],
    "technical": "Ağırlık, güç, montaj ve havacılık onayları birlikte değerlendirilir.",
    "architecture": []
  },
  "GSM Backhaul": {
    "advantages": [
      "Çekirdek şebeke erişimi",
      "Kapasite planlama",
      "Trafik önceliği"
    ],
    "technical": "Mobil şebeke gecikme, senkronizasyon ve taşıma gereksinimleri proje bazında doğrulanır.",
    "architecture": [
      "Baz istasyonu",
      "VSAT",
      "Uydu",
      "Hub",
      "Çekirdek şebeke"
    ]
  },
  "Baz İstasyonu Yedekleme": {
    "advantages": [
      "Alternatif transmisyon",
      "Geçiş politikaları",
      "Kritik trafik yönetimi"
    ],
    "technical": "Yedek yol kapasitesi ve geçiş koşulları operatör ağına göre belirlenir.",
    "architecture": []
  },
  "Kırsal Alan Haberleşmesi": {
    "advantages": [
      "Uzak bölge erişimi",
      "Fiberden bağımsız transmisyon",
      "Yerel şebeke entegrasyonu"
    ],
    "technical": "Saha enerjisi, kapsama ve trafik talebi birlikte değerlendirilir.",
    "architecture": []
  },
  "Fiber Yedekleme": {
    "advantages": [
      "Farklı fiziksel güzergâh",
      "Alternatif IP erişimi",
      "İş sürekliliği"
    ],
    "technical": "Yönlendirme ve sağlık kontrolü politikaları geçiş davranışını belirler.",
    "architecture": []
  },
  "Geçici Baz İstasyonu Haberleşmesi": {
    "advantages": [
      "Alternatif transmisyon",
      "Geçiş politikaları",
      "Kritik trafik yönetimi"
    ],
    "technical": "Yedek yol kapasitesi ve geçiş koşulları operatör ağına göre belirlenir.",
    "architecture": []
  },
  "7/24 Ağ İzleme (NOC)": {
    "advantages": [
      "Alarm görünürlüğü",
      "Performans takibi",
      "Olay koordinasyonu"
    ],
    "technical": "İzleme kapsamı ve müdahale süreçleri hizmet sözleşmesine göre belirlenir.",
    "architecture": []
  },
  "Hub İşletme Hizmetleri": {
    "advantages": [
      "Terminal aktivasyonu",
      "Kaynak yönetimi",
      "Bakım koordinasyonu"
    ],
    "technical": "Platform yetkileri ve değişiklik süreçleri işletme kapsamına göre tanımlanır.",
    "architecture": []
  },
  "Gateway İşletme Hizmetleri": {
    "advantages": [
      "RF izleme",
      "Yer istasyonu bakımı",
      "Performans değerlendirmesi"
    ],
    "technical": "RF ve IP altyapısının izleme kapsamı proje bazında belirlenir.",
    "architecture": []
  },
  "Ağ Yönetim Hizmetleri": {
    "advantages": [
      "Yapılandırma yönetimi",
      "Trafik analizi",
      "Politika takibi"
    ],
    "technical": "Ağ değişiklikleri yetkilendirme ve değişiklik yönetimi süreçlerine tabidir.",
    "architecture": []
  },
  "Uzaktan Teknik Destek": {
    "advantages": [
      "Uzaktan teşhis",
      "Konfigürasyon desteği",
      "Saha koordinasyonu"
    ],
    "technical": "Uzaktan erişim yalnızca yetkilendirilmiş bağlantılar üzerinden sağlanır.",
    "architecture": []
  },
  "Uydu Sistemi Danışmanlığı": {
    "advantages": [
      "Kapsama analizi",
      "Link bütçesi",
      "Teknoloji karşılaştırması"
    ],
    "technical": "Çıktılar ihtiyaç analizi, çözüm mimarisi ve teknik değerlendirmeyi kapsayabilir.",
    "architecture": []
  },
  "Uydu Kapasitesi Tedariği": {
    "advantages": [
      "Hüzme değerlendirmesi",
      "Bant genişliği planı",
      "Kapasite karşılaştırması"
    ],
    "technical": "Kapasite seçenekleri kapsama, trafik ve ticari koşullara göre değerlendirilir.",
    "architecture": []
  },
  "Hub ve Gateway Tasarımı": {
    "advantages": [
      "RF zinciri tasarımı",
      "Platform boyutlandırma",
      "Yedeklilik analizi"
    ],
    "technical": "Yer istasyonu, modem platformu ve IP ağı birlikte tasarlanır.",
    "architecture": []
  },
  "VSAT Ağ Tasarımı": {
    "advantages": [
      "Topoloji seçimi",
      "Terminal boyutlandırma",
      "Kapasite analizi"
    ],
    "technical": "Link bütçesi ve trafik profili üzerinden teknik seçenekler karşılaştırılır.",
    "architecture": []
  },
  "Ağ Mimarisi ve Network Servisleri": {
    "advantages": [
      "IP adresleme",
      "QoS tasarımı",
      "Ağ segmentasyonu"
    ],
    "technical": "Yönlendirme, erişim kontrolü ve güvenlik gereksinimleri birlikte değerlendirilir.",
    "architecture": []
  },
  "Sistem Entegrasyonu": {
    "advantages": [
      "Arayüz uyumluluğu",
      "Entegrasyon planı",
      "Kabul testleri"
    ],
    "technical": "Bileşenlerin birlikte çalışması test planı üzerinden doğrulanır.",
    "architecture": []
  },
  "Projelendirme ve Fizibilite": {
    "advantages": [
      "Teknik fizibilite",
      "Alternatif çözüm analizi",
      "Uygulama planı"
    ],
    "technical": "Yatırım ve işletme maliyetleri varsayımlarıyla birlikte değerlendirilir.",
    "architecture": []
  },
  "Teknik Eğitim ve Operasyon Desteği": {
    "advantages": [
      "İşletme bilgisi",
      "Uygulamalı öğrenme",
      "Teknik dokümantasyon"
    ],
    "technical": "Eğitim içeriği katılımcı profili ve sistem kapsamına göre hazırlanır.",
    "architecture": []
  }
};
