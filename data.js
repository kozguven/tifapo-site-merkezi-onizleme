/* Tifapo Site Merkezi — prototip örnek verisi (gerçek kayıt değildir) */
window.DATA = {
  user: { name: "Ferit Bakır", role: "Yönetici", email: "ferit@tifapo.com" },

  templates: [
    { id: "kurumsal", name: "Kurumsal", desc: "Geniş görsel bandı, hizmetler ve iletişim. Ofis ve marka siteleri için." },
    { id: "vitrin", name: "Portföy vitrini", desc: "İlanlar ön planda, filtre ve ilan detayı. Satış ve kiralama siteleri için." },
    { id: "tek", name: "Tek sayfa", desc: "Tek bir proje ya da bina için kısa tanıtım ve başvuru formu." }
  ],

  sites: [
    { id: "s1", name: "Tifapo Gayrimenkul", domain: "tifapo.com", template: "kurumsal", color: "#1B3A8C", status: "yayinda", langs: ["tr"], owner: "Tifapo", ssl: true, visits: 4280, leads: 31, updated: "Bugün 08:12" },
    { id: "s2", name: "Tifapo Ticari", domain: "ticari.tifapo.com", template: "vitrin", color: "#0F6E66", status: "yayinda", langs: ["tr"], owner: "Tifapo", ssl: true, visits: 1960, leads: 14, updated: "Dün 17:40" },
    { id: "s3", name: "Meridian Ofis Katları", domain: "meridianofis.com.tr", template: "tek", color: "#6A3E9E", status: "yayinda", langs: ["tr", "en"], owner: "Tifapo", ssl: true, visits: 870, leads: 9, updated: "12.12.2026" },
    { id: "s4", name: "Tifapo Gulf", domain: "gulf.tifapo.com", template: "vitrin", color: "#9A6B1E", status: "taslak", langs: ["tr", "en", "ar"], owner: "Tifapo", ssl: true, visits: 0, leads: 0, updated: "12.12.2026" },
    { id: "s5", name: "Örnek Emlak Ofisi", domain: "ornekemlak.com", template: "kurumsal", color: "#B23A3A", status: "durduruldu", langs: ["tr"], owner: "Örnek Emlak (müşteri ofis)", ssl: true, visits: 0, leads: 2, updated: "05.12.2026" }
  ],

  listings: [
    { title: { tr: "Ataşehir'de kiralık ofis katı", en: "Office floor for rent in Ataşehir", ar: "طابق مكاتب للإيجار في أتاشهير" }, m2: 450, price: { tr: "Aylık 380.000 ₺", en: "₺380,000 / month", ar: "380,000 ₺ شهريًا" }, kind: "kira", hue: 0 },
    { title: { tr: "Ümraniye'de satılık mağaza", en: "Retail unit for sale in Ümraniye", ar: "محل تجاري للبيع في أومرانية" }, m2: 210, price: { tr: "24.500.000 ₺", en: "₺24,500,000", ar: "24,500,000 ₺" }, kind: "satis", hue: 1 },
    { title: { tr: "Kozyatağı'nda depo + ofis", en: "Warehouse and office in Kozyatağı", ar: "مستودع ومكتب في كوزياتاغي" }, m2: 1200, price: { tr: "Aylık 610.000 ₺", en: "₺610,000 / month", ar: "610,000 ₺ شهريًا" }, kind: "kira", hue: 2 }
  ],

  leads: [
    { id: "L-1042", name: "Selin Akkaya", company: "Akkaya Lojistik A.Ş.", phone: "0532 *** ** 18", email: "selin@akkaya-ornek.com", site: "s2", listing: "Kozyatağı'nda depo + ofis", msg: "1.000 m² üstü depo arıyoruz, ocak ayında taşınmamız gerekiyor. Yerinde görmek isteriz.", at: "Bugün 09:14", vkn: "1234567890", stage: 0, isNew: true },
    { id: "L-1041", name: "Murat Ersoy", company: "", phone: "0541 *** ** 62", email: "m.ersoy@ornek.com", site: "s1", listing: "Ataşehir'de kiralık ofis katı", msg: "Kat bölünebilir mi? 200 m² yeterli olur.", at: "Bugün 08:47", vkn: "", stage: 0, isNew: true },
    { id: "L-1039", name: "Derya Tunç", company: "Tunç Mimarlık", phone: "0533 *** ** 07", email: "derya@tunc-ornek.com", site: "s3", listing: "Meridian ofis katları", msg: "Ofis katı için kat planı rica ederim.", at: "Dün 16:20", vkn: "9876543210", stage: 1, note: "Mükerrer kontrolü: Girus'ta aynı vergi numarasıyla kayıt yok, yeni cari açıldı." },
    { id: "L-1036", name: "Kerim Yalçın", company: "Yalçın Gıda Ltd.", phone: "0505 *** ** 33", email: "kerim@yalcin-ornek.com", site: "s2", listing: "Ümraniye'de satılık mağaza", msg: "Fiyatta pazarlık payı var mı?", at: "13.12.2026", vkn: "5554443332", stage: 3, retry: true },
    { id: "L-1031", name: "Ahmed Al Mansouri", company: "Gulf Holding (örnek)", phone: "+971 ** *** 4410", email: "ahmed@gulf-ornek.ae", site: "s4", listing: "Ataşehir'de kiralık ofis katı", msg: "نرغب في زيارة المكتب الأسبوع القادم.", at: "12.12.2026", vkn: "", stage: 0, rtl: true }
  ],

  users: [
    { name: "Ferit Bakır", role: "Yönetici", sites: "Tümü", twofa: true, last: "Şimdi" },
    { name: "Ayşe Kaya", role: "Site editörü", sites: "Tifapo Gayrimenkul, Tifapo Ticari", twofa: true, last: "Bugün 08:30" },
    { name: "Emre Duman", role: "Danışman", sites: "Tifapo Ticari", twofa: true, last: "Dün 18:02" },
    { name: "Muhasebe", role: "Muhasebe", sites: "Tümü (yalnız cari ve fatura)", twofa: true, last: "Dün 11:15" },
    { name: "Örnek Emlak yetkilisi", role: "Ofis yöneticisi", sites: "Örnek Emlak Ofisi", twofa: false, last: "05.12.2026" }
  ],

  audit: [
    { at: "Bugün 08:12", who: "Ayşe Kaya", what: "Tifapo Gayrimenkul sitesinde ana sayfa başlığını değiştirdi" },
    { at: "Bugün 03:00", who: "Sistem", what: "Günlük yedek alındı (5 site, sunucu dışında, şifreli)" },
    { at: "Dün 17:40", who: "Emre Duman", what: "Tifapo Ticari sitesine 1 ilan ekledi" },
    { at: "Dün 16:21", who: "Sistem", what: "L-1039 için Girus'ta cari kartı açıldı" },
    { at: "13.12.2026", who: "Sistem", what: "Girus'a ulaşılamadı; 1 dk sonra yeniden denendi, aktarım tamamlandı" },
    { at: "12.12.2026", who: "Ferit Bakır", what: "Tifapo Gulf sitesini açtı (taslak, 3 dil)" },
    { at: "05.12.2026", who: "Ferit Bakır", what: "Örnek Emlak Ofisi sitesini durdurdu" }
  ],

  backups: [
    { at: "Bugün 03:00", size: "1,8 GB", where: "Sunucu dışı depo (İstanbul)", ok: true },
    { at: "Dün 03:00", size: "1,8 GB", where: "Sunucu dışı depo (İstanbul)", ok: true },
    { at: "13.12.2026 03:00", size: "1,7 GB", where: "Sunucu dışı depo (İstanbul)", ok: true },
    { at: "12.12.2026 03:00", size: "1,7 GB", where: "Sunucu dışı depo (İstanbul)", ok: true }
  ],

  phases: [
    { n: 1, name: "Temel sistem, panel ve web siteleri", weeks: 4, price: "40.000 ₺", now: true, items: ["Panelden site açma, yayınlama, durdurma", "Alan adı, üç şablon, sayfa ve form düzenleme", "İki adımlı giriş, roller, işlem kayıtları", "Sunucu dışı günlük yedek, test ve canlı ortam", "Üç dile ve sağdan sola düzene hazır yapı"] },
    { n: 2, name: "Girus Ticari: cari ve fatura", weeks: 2, price: "20.000 ₺", next: true, items: ["Formdan otomatik cari kart, mükerrer kontrolü", "Panelden fatura taslağı, e-Fatura ve e-Arşiv", "Kesintide 1, 5 ve 15 dakikada yeniden deneme"] },
    { n: 3, name: "CRM", weeks: 4, price: "40.000 ₺", items: ["Müşteriler, kapı müşterisi, alıcı ve kiracı masası", "Portföy, fırsat, ajanda, saha ve satış", "Danışman primi, ofis bazında hesap"] },
    { n: 4, name: "SMS ve e-posta otomasyonu", weeks: 2, price: "20.000 ₺", items: ["NetGSM, şablon ve kural, İYS ve KVKK izinleri"] },
    { n: 5, name: "İlan portalı, EİDS ve paket satışı", weeks: 4, price: "40.000 ₺", items: ["Portal, EİDS doğrulaması, sanal POS ile paket satışı"] },
    { n: 6, name: "Muhasebe akışlarının tamamlanması", weeks: 1, price: "10.000 ₺", items: ["Paket satışı, prim ve hak edişin Girus'a akışı"] },
    { n: 7, name: "iOS ve Android uygulaması", weeks: 3, price: "30.000 ₺", items: ["Portföy, başvuru ve bildirimler cepte"] },
    { n: 8, name: "İkinci ve üçüncü dil", weeks: 2, price: "20.000 ₺", items: ["İngilizce ve Arapça (sağdan sola) yayını, dil dil"] }
  ],

  i18n: {
    tr: { nav: ["Ana sayfa", "Portföy", "Hakkımızda", "İletişim"], heroA: "İstanbul'un iş merkezlerinde", heroB: "doğru ticari alan", sub: "Ofis, mağaza ve depo portföyümüzden size uygun olanı birlikte bulalım.", cta: "Randevu isteyin", list: "Öne çıkan portföy", m2: "m²", form: "Bize yazın", f: ["Ad soyad", "Telefon", "Mesajınız"], send: "Gönder", kira: "Kiralık", satis: "Satılık", tek: "Ofis katları teslime hazır", tekSub: "Ataşehir'de 12 kat, 450–1.800 m² arası bölünebilir alanlar." },
    en: { nav: ["Home", "Listings", "About", "Contact"], heroA: "The right commercial space", heroB: "in Istanbul's business districts", sub: "Offices, retail units and warehouses — let's find the one that fits.", cta: "Book a viewing", list: "Featured listings", m2: "m²", form: "Write to us", f: ["Full name", "Phone", "Your message"], send: "Send", kira: "For rent", satis: "For sale", tek: "Office floors ready for handover", tekSub: "12 floors in Ataşehir, divisible spaces from 450 to 1,800 m²." },
    ar: { nav: ["الرئيسية", "العقارات", "من نحن", "اتصل بنا"], heroA: "المساحة التجارية المناسبة", heroB: "في مراكز الأعمال في إسطنبول", sub: "مكاتب ومحلات ومستودعات، لنجد معًا ما يناسبكم.", cta: "اطلب موعدًا", list: "عقارات مميزة", m2: "م²", form: "راسلنا", f: ["الاسم الكامل", "الهاتف", "رسالتك"], send: "إرسال", kira: "للإيجار", satis: "للبيع", tek: "طوابق مكتبية جاهزة للتسليم", tekSub: "12 طابقًا في أتاشهير، مساحات قابلة للتقسيم من 450 إلى 1800 م²." }
  }
};
