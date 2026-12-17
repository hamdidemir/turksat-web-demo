export const categories = [
['uydu-internet','Uydu İnternet Hizmetleri','Karasal altyapıdan bağımsız geniş bant erişim.',['TürksatNet Ka-Bant İnternet','TürksatNet Ku-Bant İnternet','Bireysel Uydu İnterneti','Kurumsal Uydu İnterneti','Yedek İnternet','Tahsisli (Dedicated) İnternet','PeycON Anten Çözümleri','Flyaway Anten Sistemleri','Manpack Terminalleri','Araç Üzeri Uydu Sistemleri']],
['kurumsal','Kurumsal Çözümler','Farklı lokasyonlar için merkezi yönetilebilir uydu ağları.',['Kurumsal VSAT Ağları','Çok Şubeli Kurumsal Ağlar','Bankacılık ve ATM Haberleşmesi','Perakende Zinciri Haberleşmesi','Enerji, Maden ve Petrol Sektörü Haberleşmesi','Özel Uydu Ağları','Tahsisli Hub ve Gateway','SCPC Çözümleri','Afet İletişimi']],
['kamu','Kamu ve Savunma Çözümleri','Kritik saha ihtiyaçları için bağımsız haberleşme.',['Taşınabilir Haberleşme Platformu','Afet ve Acil Durum Haberleşmesi','Mobil Komuta Merkezi','Kamu Kurumları Haberleşme Çözümleri','Askerî Uydu Haberleşmesi','Mobil VSAT Sistemleri','Sky-WiFi','Telsiz Altyapı Çözümleri']],
['denizcilik','Denizcilik Çözümleri','Denizde operasyon ve kullanıcı bağlantısı.',['Gemi İnterneti','Ticari Denizcilik Haberleşmesi','Mürettebat İnternet Hizmetleri','Açık Deniz Platformları Haberleşmesi','Balıkçılık Filosu Haberleşmesi','Sahil Güvenlik Haberleşmesi']],
['havacilik','Havacılık Çözümleri','Hava platformları için uydu bağlantısı.',['Uçak İçi İnternet (IFC)','İHA Uydu Haberleşmesi','Yer-Hava Haberleşmesi','Devlet ve Özel Hava Platformları Haberleşmesi']],
['telekom','Telekom Operatörü Çözümleri','Mobil şebekeler için uydu transmisyonu.',['GSM Backhaul','Baz İstasyonu Yedekleme','Kırsal Alan Haberleşmesi','Fiber Yedekleme','Geçici Baz İstasyonu Haberleşmesi']],
['yonetilen','Yönetilen Hizmetler','Merkezi izleme, işletme ve teknik destek.',['7/24 Ağ İzleme (NOC)','Hub İşletme Hizmetleri','Gateway İşletme Hizmetleri','Ağ Yönetim Hizmetleri','Uzaktan Teknik Destek']],
['danismanlik','Danışmanlık Hizmetleri','Uçtan uca uydu haberleşme mühendisliği.',['Uydu Sistemi Danışmanlığı','Uydu Kapasitesi Tedariği','Hub ve Gateway Tasarımı','VSAT Ağ Tasarımı','Ağ Mimarisi ve Network Servisleri','Sistem Entegrasyonu','Projelendirme ve Fizibilite','Teknik Eğitim ve Operasyon Desteği']]
].map(([id,title,description,services])=>({id:id as string,title:title as string,description:description as string,services:services as string[]}));
export const root=import.meta.env.BASE_URL.replace(/\/$/,'')+'/';
export const slug=(s:string)=>s.toLocaleLowerCase('tr').replace(/ı/g,'i').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');

export const photo=(id:string)=>categories.some(c=>c.id===id)?root+'images/'+id+'.webp':undefined;
export const servicePhoto=(s:string,id:string)=>/Maden|Petrol|Enerji/.test(s)?root+'images/madencilik.webp':/Gateway|Hub/.test(s)?root+'images/gateway.webp':/VSAT|Özel Uydu Ağ/.test(s)?root+'images/kurumsal-anten.webp':photo(id);
