(function () {
  "use strict";

  const STORAGE_KEY = "oatec_lang";
  const SUPPORTED_LANGS = ["tr", "en"];

  /**
   * Localized screenshot manifest.
   * When you add a Turkish version of a screenshot into ./assets/tr/<same-filename>,
   * add the filename to `tr` below (e.g. "vimeso.kapak.jpeg").
   * Files NOT listed stay on the default English image in ./assets/<filename>
   * with zero 404 console errors. Icons (*.512x512.png) are always shared.
   */
  const LOCALIZED_ASSETS = {
    tr: [
      "credipage.kapak.jpeg",
      "credipage1.jpeg",
      "credipage2.jpeg",
      "credipage3.jpeg",
      "credipage4.jpeg",
      "credipage5.jpeg",
      "credipage6.jpeg",
      "credipage7.jpeg",
      "credipage8.jpeg",
      "vimeso.kapak.jpeg",
      "vimeso1.jpeg",
      "vimeso2.jpeg",
      "vimeso3.jpeg",
      "vimeso4.jpeg",
      "vimeso5.jpeg",
      "zepav.demo.kapak.jpeg",
      "zepav.demo1.jpeg",
      "zepav.demo2.jpeg",
      "zepav.demo3.jpeg",
      "zepav.demo4.jpeg",
      "zepav.pro.kapak.jpeg",
      "zepav.pro1.jpeg",
      "zepav.pro2.jpeg",
      "zepav.pro3.jpeg",
      "zepav.pro4.jpeg",
      "zepav.pro5.jpeg",
      "zepav.pro6.jpeg"
    ]
  };

  /**
   * Complete HTML metadata extracted from every cover and promo screenshot
   * so headlines, descriptions, and feature chips render as real translatable
   * HTML (TR / EN, plus auto-translatable by browsers to any other language).
   */
  const IMAGE_META = {
    "credipage.kapak.jpeg": {
      group: "credipage",
      kind: "cover",
      aspect: "1024 / 500",
      tr: {
        badge: "Kapak • CrediPage",
        title: "Çevrimdışı Veresiye, Cari Hesap & Stok Takibi",
        subtitle: "%100 Çevrimdışı & Reklamsız • Yerel SQLite • Google Drive Bulut Yedekleme",
        desc: "Müşteri alacakları, toptancı borçları, barkodlu stok, sesli fiş girişi, WhatsApp PDF ekstreleri ve otomatik Google Drive yedekleme tek uygulamada.",
        pills: ["%100 Çevrimdışı & Reklamsız", "Yerel SQLite", "Google Drive Yedekleme", "Barkodlu Stok & PDF Ekstre"]
      },
      en: {
        badge: "Cover • CrediPage",
        title: "Offline Shop Credit, Customer Ledger & Stock Tracker",
        subtitle: "100% Offline & Ad-Free • Local SQLite • Google Drive Cloud Backup",
        desc: "Manage customer receivables, supplier payables, barcode stock, voice receipt entry, WhatsApp PDF statements, and encrypted Google Drive backups in one app.",
        pills: ["100% Offline & Ad-Free", "Local SQLite", "Encrypted Cloud Backup", "Barcode Stock & PDF Statements"]
      }
    },
    "credipage1.jpeg": {
      group: "credipage",
      kind: "shot",
      tr: {
        badge: "CrediPage • 1 / 8",
        title: "Çevrimdışı Veresiye Defteri",
        subtitle: "Müşteri Alacaklarını İnternetsiz Anında Takip Edin",
        desc: "Tüm müşteri bakiyelerini, toplam alacak tutarını ve hızlı arama/filtreleme akışını %100 çevrimdışı yerel SQLite veritabanıyla anında yönetin.",
        pills: ["Hızlı Arama", "Anlık Bakiyeler", "Çevrimdışı Aktif"]
      },
      en: {
        badge: "CrediPage • 1 / 8",
        title: "Offline Customer Credit Ledger",
        subtitle: "Track Customer Balances Instantly Without Internet",
        desc: "Monitor total receivables, customer balances, and instant search powered by a 100% offline, ad-free local SQLite database.",
        pills: ["Quick Search", "Real-Time Balances", "Offline Active"]
      }
    },
    "credipage2.jpeg": {
      group: "credipage",
      kind: "shot",
      tr: {
        badge: "CrediPage • 2 / 8",
        title: "Toptancı & Borç Takibi",
        subtitle: "Toptancılara Olan Borçlarınızı Ayrı Sekmede Yönetin",
        desc: "Tedarikçi bakiyelerini müşteri alacaklarından ayrı defterde tutun; alış faturalarını ve kısmi ödeme geçmişini düzenli olarak izleyin.",
        pills: ["Ayrı Defterler", "Ödeme Geçmişi", "Toptancı Listesi"]
      },
      en: {
        badge: "CrediPage • 2 / 8",
        title: "Manage Suppliers & Payables",
        subtitle: "Track What You Owe to Suppliers in a Separate Ledger",
        desc: "Keep supplier balances cleanly separated from customer receivables with dedicated purchase and payment records.",
        pills: ["Separate Debts", "Payment History", "Supplier Directory"]
      }
    },
    "credipage3.jpeg": {
      group: "credipage",
      kind: "shot",
      tr: {
        badge: "CrediPage • 3 / 8",
        title: "Detaylı Cari Hesap Ekstresi",
        subtitle: "Satışları ve Tahsilatları Kaydedin, WhatsApp'tan PDF Paylaşın",
        desc: "FIFO hesaplama, ödeme sözü tarihleri, emanet takibi ve işlem sonrası tek dokunuşla WhatsApp/SMS özet ve PDF ekstre paylaşımı.",
        pills: ["PDF Ekstre", "WhatsApp Paylaşım", "Ödeme Sözleri"]
      },
      en: {
        badge: "CrediPage • 3 / 8",
        title: "Detailed Account Ledger",
        subtitle: "Record Sales, Payments & Share PDF Statements via WhatsApp",
        desc: "FIFO cutoff accounting, promised payment dates, deposits, and instant PDF statement or WhatsApp/SMS summary sharing.",
        pills: ["PDF Statement", "WhatsApp Sharing", "Payment Promises"]
      }
    },
    "credipage4.jpeg": {
      group: "credipage",
      kind: "shot",
      tr: {
        badge: "CrediPage • 4 / 8",
        title: "Barkodlu Stok & Fiyat Panosu",
        subtitle: "Barkod Tarayın, Ürünleri ve Kritik Stok Durumunu İzleyin",
        desc: "Ürün kataloglarını barkodla yönetin; kritik stok uyarıları ve fiyat korumalı ürün etiketleriyle envanterinizi güncel tutun.",
        pills: ["Stok Uyarıları", "Fiyat Takibi", "Barkod Tarama"]
      },
      en: {
        badge: "CrediPage • 4 / 8",
        title: "Barcode Stock & Price Board",
        subtitle: "Scan Barcodes, Manage Products & Monitor Stock Levels",
        desc: "Manage product catalogs via barcode scanner with critical stock alerts, stock counters, and price protection indicators.",
        pills: ["Stock Alerts", "Price Tracking", "Barcode Scanning"]
      }
    },
    "credipage5.jpeg": {
      group: "credipage",
      kind: "shot",
      tr: {
        badge: "CrediPage • 5 / 8",
        title: "Barkodla Hızlı Peşin Satış",
        subtitle: "Barkod Okutarak Anında Satış Yapın, Stoktan Otomatik Düşün",
        desc: "Mal kabul/stok girişi ve nakit ya da banka havalesiyle hızlı peşin satış işlemlerinde stok miktarını otomatik güncelleyin.",
        pills: ["Anlık Satış", "Stok Entegrasyonu", "Hızlı Kayıt"]
      },
      en: {
        badge: "CrediPage • 5 / 8",
        title: "Quick Barcode Cash Sales",
        subtitle: "Scan Barcode for Instant Cash Sales & Automatic Stock Deduction",
        desc: "Record stock-in goods receipts and complete instant cash or bank transfer sales with automatic stock deduction.",
        pills: ["Instant Sales", "Auto Stock Deduction", "Fast Barcode Entries"]
      }
    },
    "credipage6.jpeg": {
      group: "credipage",
      kind: "shot",
      tr: {
        badge: "CrediPage • 6 / 8",
        title: "Sesle Veresiye & Fiş Girişi",
        subtitle: "Konuşarak Ürün, Miktar ve Fiyatları Doğal Şekilde Kaydedin",
        desc: "Eller serbest ses kaydı ve akıllı ayrıştırma ile konuşulan ürün kalemlerini, miktarları ve tutarları saniyeler içinde taslak fişe dönüştürün.",
        pills: ["Ses Kaydı", "Anlık Ayrıştırma", "Hızlı Giriş"]
      },
      en: {
        badge: "CrediPage • 6 / 8",
        title: "Hands-Free Voice Receipt Entry",
        subtitle: "Speak Naturally to Record Items, Quantities & Prices",
        desc: "Use speech-to-text and AI-powered parsing to turn spoken items, quantities, and totals into ready-to-confirm receipt drafts.",
        pills: ["Voice Recording", "Instant Parsing", "Hands-Free Ledger"]
      }
    },
    "credipage7.jpeg": {
      group: "credipage",
      kind: "shot",
      tr: {
        badge: "CrediPage • 7 / 8",
        title: "İşletme Raporları & Veri Aktarımı",
        subtitle: "PDF Kâr Raporu Alın, Excel ve CSV Formatında Dışa Aktarın",
        desc: "Dönemsel alacak/borç özeti, tahsilat dağılımı, en çok bakiyeli müşteriler, tek tıkla PDF kâr raporu ve Excel (.XLSX) / CSV dışa aktarım.",
        pills: ["PDF Kâr Raporu", "Excel & CSV Aktar", "En Çok Borçlular"]
      },
      en: {
        badge: "CrediPage • 7 / 8",
        title: "Business Reports & Data Export",
        subtitle: "Generate PDF Profit Reports, Export Excel & CSV Instantly",
        desc: "Review period receivables, payables, cash/bank collections breakdown, top balance customers, and export PDF, Excel (.XLSX), or CSV reports.",
        pills: ["Business PDF Report", "Excel & CSV Export", "Top Customers"]
      }
    },
    "credipage8.jpeg": {
      group: "credipage",
      kind: "shot",
      tr: {
        badge: "CrediPage • 8 / 8",
        title: "Otomatik Google Drive Yedeği",
        subtitle: "Güvenli, Otomatik Bulut & Yerel Yedek — Verileriniz Asla Kaybolmaz",
        desc: "Her işlemde otomatik çalışan yedekleme: Google Drive gizli uygulama alanında (drive.appdata) şifreli bulut senkronu ve paylaşılabilir yerel .cbak yedekleri.",
        pills: ["Google Drive Senkronu", "Şifreli Bulut", "Yerel .cbak Paylaş"]
      },
      en: {
        badge: "CrediPage • 8 / 8",
        title: "Automatic Google Drive Backup",
        subtitle: "Secure, Automatic Cloud & Local Backups — Never Lose a Record",
        desc: "Always-on automatic backup after every transaction using Google Drive's hidden encrypted app space (drive.appdata) plus shareable local .cbak backups.",
        pills: ["Google Drive Sync", "Encrypted Cloud", "Local .cbak Share"]
      }
    },
    "vimeso.kapak.jpeg": {
      group: "vimeso",
      kind: "cover",
      aspect: "1280 / 720",
      tr: {
        badge: "Kapak • Vimeso",
        title: "Akıllı Galeri Temizleyici & Video Sıkıştırıcı",
        subtitle: "Telefon Depolama Alanını Aç • Benzer Fotoğrafları Kaldır • Videoları Cihazda Sıkıştır",
        desc: "Hızlı galeri kaydırma, toplu benzer fotoğraf temizliği ve Video Studio ile telefon galerisini saniyeler içinde temizleyip gigabaytlarca alan kazanın.",
        pills: ["Kaydırarak Temizle", "Benzer Fotoğraflar", "Video Sıkıştırma", "Güvenli Sistem Çöp Kutusu", "%100 Çevrimdışı İşleme"]
      },
      en: {
        badge: "Cover • Vimeso",
        title: "Smart Gallery Cleaner & Video Compressor",
        subtitle: "Free Up Phone Storage • Remove Similar Photos • Compress Videos On-Device",
        desc: "Clean your phone gallery and reclaim gigabytes in seconds with fast gallery swiping, bulk similar photo cleanup, and Video Studio.",
        pills: ["Swipe Gallery", "Similar Photos", "Video Compression", "Safe System Trash", "100% Offline Processing"]
      }
    },
    "vimeso1.jpeg": {
      group: "vimeso",
      kind: "shot",
      tr: {
        badge: "Vimeso • 1",
        title: "Galeriyi Temizle & Alan Aç",
        subtitle: "Hızlı Depolama Analizi",
        desc: "Telefon depolamanızı analiz edin, toplu dağınıklığı (WhatsApp, Telegram, ekran görüntüleri, büyük videolar) bulun ve saniyeler içinde gigabaytlarca yer açın.",
        pills: ["Depolama Analizörü", "Akıllı Hızlı Filtreler", "Cihaz İçi Analiz"]
      },
      en: {
        badge: "Vimeso • 1",
        title: "Clean Gallery & Free Up Storage",
        subtitle: "Fast Storage Recovery",
        desc: "Analyze your phone storage, find bulk clutter (WhatsApp, Telegram, screenshots, large videos), and reclaim gigabytes in seconds.",
        pills: ["Storage Analyzer", "Smart Quick Filters", "On-Device Analysis"]
      }
    },
    "vimeso2.jpeg": {
      group: "vimeso",
      kind: "shot",
      tr: {
        badge: "Vimeso • 2",
        title: "Akıllı Benzer Fotoğraf Temizliği",
        subtitle: "Yinelenen Çekimleri Topluca Sil",
        desc: "Seri çekimleri, neredeyse aynı fotoğrafları ve yinelenen görselleri otomatik gruplar; en net kareyi koruyup kalanları siler.",
        pills: ["Tek Dokunuşla Toplu Silme", "En İyi Kare Tespiti", "Yerel Eşleştirme"]
      },
      en: {
        badge: "Vimeso • 2",
        title: "Smart Similar Photo Cleanup",
        subtitle: "Bulk-Delete Identical Clutter",
        desc: "Group burst shots, near-identical photos, and duplicate images automatically. Keep the sharpest shot and delete the rest.",
        pills: ["1-Tap Bulk Delete", "Best Shot Detection", "Local Matching"]
      }
    },
    "vimeso3.jpeg": {
      group: "vimeso",
      kind: "shot",
      tr: {
        badge: "Vimeso • 3",
        title: "Büyük Videoları Sıkıştır & Yer Kazan",
        subtitle: "4K ve HD Videoları Küçült",
        desc: "Gözle görülür kalite kaybı olmadan büyük video dosya boyutlarını %90'a kadar küçültün ve anında depolama alanı kazanın.",
        pills: ["4K & HD Sıkıştırma", "Kalite Koruma", "Toplu Sıkıştırma"]
      },
      en: {
        badge: "Vimeso • 3",
        title: "Compress Large Videos & Save Space",
        subtitle: "Shrink Huge 4K & HD Videos",
        desc: "Reduce large video file sizes by up to 90% with minimal visible quality loss and reclaim massive storage instantly.",
        pills: ["4K & HD Compression", "Quality Preserved", "Batch Compress"]
      }
    },
    "vimeso4.jpeg": {
      group: "vimeso",
      kind: "shot",
      tr: {
        badge: "Vimeso • 4",
        title: "Saniyeler İçinde Kaydırarak Temizle",
        subtitle: "Hızlı ve Zahmetsiz Sıralama",
        desc: "Saklamak için sağa, çöpe göndermek için sola kaydırın. Binlerce fotoğrafı basit hareketlerle hızla inceleyin ve dilediğinizde geri alın.",
        pills: ["Sola Kaydır: Çöp", "Sağa Kaydır: Sakla", "İstediğin An Geri Al"]
      },
      en: {
        badge: "Vimeso • 4",
        title: "Swipe to Clean in Seconds",
        subtitle: "Fun & Effortless Sorting",
        desc: "Swipe right to keep, swipe left to send to trash. Review thousands of photos fast with simple intuitive gestures and undo anytime.",
        pills: ["Swipe Left to Trash", "Swipe Right to Keep", "Undo Anytime"]
      }
    },
    "vimeso5.jpeg": {
      group: "vimeso",
      kind: "shot",
      tr: {
        badge: "Vimeso • 5",
        title: "Hepsi Bir Arada Galeri Temizleyici",
        subtitle: "%100 Çevrimdışı & 15+ Dil",
        desc: "Pro ile sınırsız ve reklamsız temizlik. Tüm işlemler buluta yüklenmeden cihazınızda gerçekleşir; Arapça RTL dahil 15'ten fazla dil desteklenir.",
        pills: ["Sınırsız Temizlik", "%100 Çevrimdışı", "15+ Dil & RTL"]
      },
      en: {
        badge: "Vimeso • 5",
        title: "All-in-One Gallery Cleaner",
        subtitle: "100% Offline & 15+ Languages",
        desc: "Unlimited, ad-free cleaning with Pro. Everything runs locally on your phone with zero cloud uploads and 15+ languages including RTL.",
        pills: ["Unlimited Cleaning", "100% Offline", "15+ Languages & RTL"]
      }
    },
    "zepav.demo.kapak.jpeg": {
      group: "zepav-demo",
      kind: "cover",
      aspect: "1024 / 500",
      tr: {
        badge: "Kapak • Zepav Demo",
        title: "Zepav Demo — Çevrimdışı Güvenlik Kasası",
        subtitle: "Sıfır Ağ İzni • %100 Yerel AES-256 Şifreleme",
        desc: "Ücretsiz deneme sürümü: karıştırılmış Ana PIN, gizli uygulama kamuflajı ve yerel şifreli .zpv yedekleme ile çevrimdışı kasa deneyimi.",
        pills: ["Sıfır Ağ İzni", "Karıştırılmış Ana PIN", "Gizli Kamuflaj", "Yerel .zpv Yedek"]
      },
      en: {
        badge: "Cover • Zepav Demo",
        title: "Zepav Demo — Offline Security Vault",
        subtitle: "Zero Network Permissions • 100% Local AES-256 Encryption",
        desc: "Free edition: experience the offline vault with scrambled Master PIN, stealth app disguise, and local encrypted .zpv backup & recovery.",
        pills: ["Zero Network Permissions", "Scrambled Master PIN", "Stealth App Disguise", "Local .zpv Backup"]
      }
    },
    "zepav.demo1.jpeg": {
      group: "zepav-demo",
      kind: "shot",
      tr: {
        badge: "Zepav Demo • 1",
        title: "6 Haneli Ana PIN & Biyometri",
        subtitle: "Bulut Yok, Sızıntı Yok",
        desc: "İnternete hiç çıkmayan veriler çalınamaz. Karıştırılmış tuş takımı omuz üzerinden izlemeyi önler; biyometrik kilit desteği sunar.",
        pills: ["Karıştırılmış Tuş Takımı", "Biyometrik Kilit", "Yerel Donanım Koruması"]
      },
      en: {
        badge: "Zepav Demo • 1",
        title: "6-Digit Master PIN & Biometrics",
        subtitle: "No Cloud, Zero Leaks",
        desc: "Hackers cannot steal what never touches the internet. Scrambled keypad prevents shoulder-surfing alongside biometric lock support.",
        pills: ["Scrambled Keypad", "Biometric Lock", "Local Hardware Protection"]
      }
    },
    "zepav.demo2.jpeg": {
      group: "zepav-demo",
      kind: "shot",
      tr: {
        badge: "Zepav Demo • 2",
        title: "Şifreli Çevrimdışı Kasa",
        subtitle: "Tüm Girişler & Şifreler Güvende",
        desc: "Şifreleri, banka hesaplarını ve notları sıfır ağ erişimiyle yerel olarak saklayın; yerleşik oluşturucu ile güçlü parolalar üretin.",
        pills: ["Anında Kopyala", "Şifre Oluşturucu", "AES-256 Çevrimdışı Kalkan"]
      },
      en: {
        badge: "Zepav Demo • 2",
        title: "Encrypted Offline Vault",
        subtitle: "All Logins & Passwords Secure",
        desc: "Store passwords, bank accounts, and notes locally with zero network access and generate strong passwords with the built-in generator.",
        pills: ["Instant Copy", "Password Generator", "AES-256 Offline Shield"]
      }
    },
    "zepav.demo3.jpeg": {
      group: "zepav-demo",
      kind: "shot",
      tr: {
        badge: "Zepav Demo • 3",
        title: "Gizli Uygulama Kamuflajı",
        subtitle: "Meraklı Gözlerden Gizleyin",
        desc: "Kasanızı çalışan bir Hesap Makinesi, Not Defteri veya Birim Dönüştürücü olarak gizleyin; kilidi yalnızca sizin bildiğiniz tetikleyici açar.",
        pills: ["Hesap Makinesi Kapağı", "Not Defteri Kapağı", "Çift Katmanlı Gizlilik"]
      },
      en: {
        badge: "Zepav Demo • 3",
        title: "Stealth App Disguise & Covers",
        subtitle: "Hide From Snooping Eyes",
        desc: "Disguise your vault as a working Calculator, Notepad, or Unit Converter. Only you know the secret trigger to unlock.",
        pills: ["Calculator Cover", "Notepad Cover", "Double-Layer Privacy"]
      }
    },
    "zepav.demo4.jpeg": {
      group: "zepav-demo",
      kind: "shot",
      tr: {
        badge: "Zepav Demo • 4",
        title: "Yem Kasa, Yerel Yedek & Pro",
        subtitle: "Makul İnkâr & Güvenli Geçiş",
        desc: "Baskı altında sahte veri göstermek için ayrı bir Yem PIN kullanın. Şifreli .zpv yedekleriyle verilerinizi çevrimdışı saklayın ve Pro'ya geçin.",
        pills: ["Yem Kasa PIN", "Şifreli .zpv Yedek", "Kolay Pro Geçişi"]
      },
      en: {
        badge: "Zepav Demo • 4",
        title: "Decoy Vault, Local Backup & Pro",
        subtitle: "Plausible Deniability & Safe Upgrade",
        desc: "Enter a separate Decoy PIN under duress to show dummy data. Back up locally to encrypted .zpv files and upgrade to Pro anytime.",
        pills: ["Decoy PIN", "Encrypted .zpv Export", "Easy Upgrade to Pro"]
      }
    },
    "zepav.pro.kapak.jpeg": {
      group: "zepav-pro",
      kind: "cover",
      aspect: "1024 / 500",
      tr: {
        badge: "Kapak • Zepav Pro",
        title: "Zepav Pro — Çevrimdışı Güvenlik Kasası",
        subtitle: "Sıfır Bulut • Sıfır Ağ • AES-256-GCM Şifreleme",
        desc: "Genişletilmiş tam paket: şifreler, banka kartları, şifreli evraklar, Bilişsel Mühür (Mental Seal), gizli kamuflaj kapakları ve yerel .zpv yedekleme.",
        pills: ["Sıfır Ağ", "Karıştırılmış PIN", "Bilişsel Mühür", "Gizli Kamuflaj", "Yerel .zpv Yedek"]
      },
      en: {
        badge: "Cover • Zepav Pro",
        title: "Zepav Pro — Offline Security Vault",
        subtitle: "Zero Cloud • Zero Network • AES-256-GCM Encryption",
        desc: "Full edition: passwords, bank cards, encrypted documents, Mental Seal, stealth disguise covers, and local .zpv encrypted backups.",
        pills: ["Zero Network", "Scrambled PIN", "Mental Seal", "Stealth Disguise", "Local .zpv Backup"]
      }
    },
    "zepav.pro1.jpeg": {
      group: "zepav-pro",
      kind: "shot",
      tr: {
        badge: "Zepav Pro • 1",
        title: "6 Haneli Ana PIN & Biyometri",
        subtitle: "Bulut Yok, Sızıntı Yok",
        desc: "Donanım güvenlik katmanında biyometrik doğrulama ve karıştırılmış tuş takımıyla çevrimdışı kasa koruması.",
        pills: ["Karıştırılmış Tuş Takımı", "Biyometrik Kilit", "Yerel Donanım Koruması"]
      },
      en: {
        badge: "Zepav Pro • 1",
        title: "6-Digit Master PIN & Biometrics",
        subtitle: "No Cloud, Zero Leaks",
        desc: "Offline vault protection with hardware-backed biometric authentication and a scrambled keypad against shoulder-surfing.",
        pills: ["Scrambled Keypad", "Biometric Lock", "Local Hardware Protection"]
      }
    },
    "zepav.pro2.jpeg": {
      group: "zepav-pro",
      kind: "shot",
      tr: {
        badge: "Zepav Pro • 2",
        title: "Şifreli Kasa & Yerel CSV İçe Aktarım",
        subtitle: "Tüm Şifreler & Kartlar Güvende",
        desc: "Giriş bilgilerini, kartları ve hesapları izleme olmadan çevrimdışı saklayın; güvenli yerel CSV içe aktarım ile kayıtlarınızı kolayca taşıyın.",
        pills: ["Anında Kopyala", "15+ Dil", "Yerel CSV Aktarımı"]
      },
      en: {
        badge: "Zepav Pro • 2",
        title: "Encrypted Offline Vault & Import",
        subtitle: "All Passwords & Cards Safe",
        desc: "Store logins, cards, and accounts offline with zero surveillance. Easily migrate entries via secure local CSV import.",
        pills: ["Instant Copy", "15+ Languages", "Local CSV Migration"]
      }
    },
    "zepav.pro3.jpeg": {
      group: "zepav-pro",
      kind: "shot",
      tr: {
        badge: "Zepav Pro • 3",
        title: "Bilişsel 2. Faktör (Mental Seal)",
        subtitle: "PIN Bilinse Bile Koruma",
        desc: "Gerçek sırrınız cihazda asla ham olarak saklanmaz; yalnızca zihninizdeki dönüşüm deseniyle anlık olarak çözülür.",
        pills: ["Sıfır Sunucu", "Zihinsel Dönüşüm", "Sıfır Bilgi Kriptografisi"]
      },
      en: {
        badge: "Zepav Pro • 3",
        title: "Cognitive 2nd Factor",
        subtitle: "Protection Even If PIN Is Known",
        desc: "Your real secret is never stored on the device. It is transformed on-the-fly by your own personal mental pattern.",
        pills: ["No Server, No Database", "Mental Transformation", "Zero-Knowledge Crypto"]
      }
    },
    "zepav.pro4.jpeg": {
      group: "zepav-pro",
      kind: "shot",
      tr: {
        badge: "Zepav Pro • 4",
        title: "Yem Kasa & Otomatik Yerel Yedek",
        subtitle: "Baskı Altında Makul İnkâr",
        desc: "Ayrı Yem PIN ile sahte kasa açın; değişikliklerde veya planlı olarak tamamen çevrimdışı .zpv & ZP2 yedekleri oluşturun.",
        pills: ["Makul İnkâr", "Şifreli Çevrimdışı Yedek", "Otomatik Yerel & SD"]
      },
      en: {
        badge: "Zepav Pro • 4",
        title: "Decoy Vault & Local Backup",
        subtitle: "Plausible Deniability Under Duress",
        desc: "Open a dummy vault with a separate Decoy PIN and create scheduled, encrypted .zpv & ZP2 backups entirely offline.",
        pills: ["Plausible Deniability", "Encrypted Offline Backups", "Auto Local & SD"]
      }
    },
    "zepav.pro5.jpeg": {
      group: "zepav-pro",
      kind: "shot",
      tr: {
        badge: "Zepav Pro • 5",
        title: "10+ Gizli Kamuflaj Kapağı",
        subtitle: "Kasanızı Tamamen Gizleyin",
        desc: "Hesap Makinesi, Not Defteri, Birim Dönüştürücü, Belge Tarayıcı, Ses Kaydedici ve daha fazlası olarak çalışan kamuflaj ekranları.",
        pills: ["10+ Gizli Kapak", "Hesap Makinesi & Not Defteri", "Belge Tarayıcı Kapağı"]
      },
      en: {
        badge: "Zepav Pro • 5",
        title: "Stealth App Disguise & Covers",
        subtitle: "Hide From Snooping Eyes",
        desc: "10+ working disguise covers including Calculator, Notepad, Unit Converter, Document Scanner, Voice Recorder, and more.",
        pills: ["10+ Stealth Covers", "Calculator & Notepad", "Doc Scanner Cover"]
      }
    },
    "zepav.pro6.jpeg": {
      group: "zepav-pro",
      kind: "shot",
      tr: {
        badge: "Zepav Pro • 6",
        title: "Şifreli Belge & Fotoğraf Kasası",
        subtitle: "Galeride Sıfır İz, Tam Gizlilik",
        desc: "Hassas fotoğraf, kimlik, sözleşme ve makbuzları galeride iz bırakmadan doğrudan AES-256-GCM ile şifreleyerek saklayın.",
        pills: ["Doğrudan Şifreli Çekim", "Galeride İz Yok", "Kimlik & Sözleşme Kasası"]
      },
      en: {
        badge: "Zepav Pro • 6",
        title: "Encrypted Document & Photo Vault",
        subtitle: "Zero Gallery Trace, Total Privacy",
        desc: "Encrypt sensitive photos, IDs, contracts, and receipts directly with AES-256-GCM — leaving zero trace in your phone gallery.",
        pills: ["Direct Encrypted Capture", "No Gallery Trace", "ID & Contract Vault"]
      }
    }
  };

  /**
   * UI translation dictionaries for all pages.
   */
  const DICT = {
    tr: {
      // Shared / Header / Footer
      "skip.main": "Ana içeriğe geç",
      "nav.label": "Ana gezinme",
      "lang.label": "Dil seçimi",
      "nav.apps": "Uygulamalar",
      "nav.demoPro": "Demo ve Pro",
      "nav.privacy": "Gizlilik",
      "nav.contact": "İletişim",
      "nav.home": "Ana Sayfa",
      "nav.generalPrivacy": "Genel Gizlilik",
      "footer.rights": "© 2026 Hatice Altınsoy / Oatec Apps. Tüm hakları saklıdır.",
      "footer.zepavPrivacy": "Zepav Gizlilik",
      "footer.vimesoPrivacy": "Vimeso Gizlilik",
      "shot.enBadge": "EN görsel",
      "shot.openAria": "büyüt ve açıklamayı incele",
      "shot.enNotice": "Görsel orijinal İngilizce olarak gösteriliyor — başlık, açıklama ve özellikler seçili dilde HTML olarak sunulmaktadır.",
      "shot.trNotice": "Türkçe ekran görüntüsü gösteriliyor.",
      "shot.sharedNotice": "Metin içermeyen ortak görsel.",
      "dialog.close": "Kapat",
      "dialog.prev": "Önceki",
      "dialog.next": "Sonraki",
      "dialog.openRaw": "Tam Boyut Görseli Aç",

      // index.html
      "index.title": "Oatec — Yazılım ve Mobil Uygulamalar",
      "index.metaDesc": "Oatec tarafından geliştirilen mobil uygulamalar: Vimeso, Zepav (Demo & Pro) ve yakında CrediPage. Çoklu dil açıklamalar ve gizlilik politikaları.",
      "hero.pill": "Oatec Yazılım • Uygulama Vitrini",
      "hero.h1": "Üretilen uygulamalar, <span>özellikler</span> ve sürümler.",
      "hero.sub": "<strong>Oatec</strong> tarafından geliştirilen mobil uygulamaları, temel özellikleri, uygulama bazlı gizlilik politikalarını ve sürüm yapılarını tek sayfada inceleyebilirsiniz.",
      "hero.ctaApps": "Uygulamalara Git",
      "hero.ctaCompare": "Demo ve Pro Farkları",
      "hero.ctaPrivacy": "Genel Gizlilik Politikası",
      "hero.panelAria": "Oatec kimlik vitrini",
      "hero.panelSub": "Zepav • Vimeso • CrediPage • Çoklu dil & modüler yapı",
      "hero.appCount": "2 Yayında • 1 Yakında",

      "apps.heading": "Üretilen Uygulamalar ve Program Özellikleri",
      "apps.sub": "Oatec bünyesinde geliştirilen uygulamalar, HTML açıklamalı görseller ve uygulama bazlı gizlilik sayfaları.",
      "apps.mediaNote": "Uygulama ekran görüntüleri şu an İngilizce hazırlanmıştır. Her görselin başlığı ve özeti doğrudan HTML olarak yerelleştirildiği için tarayıcı çevirisiyle tüm dillerde okunabilir.",

      "credipage.iconAlt": "CrediPage uygulama ikonu",
      "credipage.status": "Yakında",
      "credipage.desc": "Esnaf ve küçük işletmeler için %100 çevrimdışı ve reklamsız veresiye, cari hesap, barkodlu stok ve otomatik Google Drive yedekleme uygulaması.",
      "credipage.f1.title": "Çevrimdışı Cari & Veresiye",
      "credipage.f1.desc": "Müşteri alacakları, toptancı borçları, FIFO hesaplama ve WhatsApp üzerinden tek dokunuşla PDF ekstre paylaşımı.",
      "credipage.f2.title": "Barkodlu Stok & Sesli Fiş",
      "credipage.f2.desc": "Barkod tarama ile hızlı peşin satış, otomatik stok düşüşü, fiyat koruması ve konuşarak eller serbest fiş girişi.",
      "credipage.f3.title": "Raporlar & Otomatik Yedek",
      "credipage.f3.desc": "PDF kâr raporu, Excel/CSV dışa aktarım, yerel SQLite veritabanı ve şifreli Google Drive otomatik bulut yedekleme.",
      "credipage.mediaLabel": "CrediPage Kapak ve Tanıtım Görselleri",

      "vimeso.iconAlt": "Vimeso uygulama ikonu",
      "vimeso.desc": "Telefon galerisini hızla temizlemek, benzer fotoğrafları gruplamak ve videoları cihaz içi sıkıştırarak depolama alanı açmak için geliştirilmiş Android uygulaması.",
      "vimeso.ctaCompare": "Sürümleri Karşılaştır",
      "vimeso.ctaPrivacy": "Vimeso Gizlilik",
      "vimeso.f1.title": "Hızlı Kaydırma ve Filtreler",
      "vimeso.f1.desc": "Tüm medya, WhatsApp, Telegram, ekran görüntüleri ve aylara göre hızlı temizlik akışı.",
      "vimeso.f2.title": "Benzer Fotoğraf & Video Studio",
      "vimeso.f2.desc": "Yinelenen çekimleri gruplama, çöp koruması ve yerel video sıkıştırma araçları.",
      "vimeso.f3.title": "15 Dil ve RTL Desteği",
      "vimeso.f3.desc": "Uygulama içi dil seçici, Arapça RTL yerleşimi, açık/koyu tema ve Pro yükseltme seçeneği.",
      "vimeso.mediaLabel": "Vimeso Kapak ve Tanıtım Görselleri",

      "zepav.demoIconAlt": "Zepav Demo uygulama ikonu",
      "zepav.proIconAlt": "Zepav Pro uygulama ikonu",
      "zepav.desc": "Şifreleri, 2FA/TOTP anahtarlarını, notları ve şifreli evrakları sıfır sunucu ve reklamsız yapıyla yalnızca cihazınızda tutan güvenlik uygulaması.",
      "zepav.ctaCompare": "Sürümleri Karşılaştır",
      "zepav.ctaPrivacy": "Zepav Gizlilik",
      "zepav.f1.title": "Düzenli Kayıt ve Kategori Yapısı",
      "zepav.f1.desc": "Farklı veri türlerini ayrı bölümlerde tutma, hızlı arama ve düzenli kullanım akışı.",
      "zepav.f2.title": "Görünüm ve Dil Seçenekleri",
      "zepav.f2.desc": "Çoklu dil desteği, farklı ekran görünümleri ve kişisel kullanım tercihlerine uyum.",
      "zepav.f3.title": "Yerel Şifreleme ve Yedekleme",
      "zepav.f3.desc": "Cihaz içi şifreleme, biyometrik kilit ve kullanıcı kontrollü yedekleme akışları.",
      "zepav.demoMediaLabel": "Zepav Demo Kapak ve Tanıtım Görselleri",
      "zepav.proMediaLabel": "Zepav Pro Kapak ve Tanıtım Görselleri",

      "compare.heading": "Demo ve Pro Sürüm Farkları",
      "compare.sub": "Uygulama ailelerinde sunulan ücretsiz/deneme ve genişletilmiş sürüm kapsamı.",
      "compare.demoBadge": "Ücretsiz / Demo",
      "compare.demoTitle": "Temel Kullanım Paketi",
      "compare.demoL1": "<strong>Amaç:</strong> Arayüzü, temel tarama/kasa akışını ve günlük kullanımı deneme.",
      "compare.demoL2": "<strong>Kapasite:</strong> Başlangıç veya kota sınırları dahilinde çalışma; Vimeso'da reklam içerebilir.",
      "compare.demoL3": "<strong>Gizlilik:</strong> Uygulama sayfasındaki politikaya tabidir.",
      "compare.demoCta": "Bilgi Al",
      "compare.proBadge": "Pro Sürüm",
      "compare.proTitle": "Tam / Genişletilmiş Paket",
      "compare.proL1": "<strong>Amaç:</strong> Genişletilmiş özellik seti ve kesintisiz iş akışı.",
      "compare.proL2": "<strong>Kapasite:</strong> Vimeso'da Google Play Billing ile Pro yükseltme; Zepav'da ayrı paket yapısı.",
      "compare.proL3": "<strong>Destek:</strong> Sürüm güncellemeleri ve doğrudan e-posta desteği.",
      "compare.proCta": "Pro Sürüm Bilgisi",

      "contact.title": "Uygulama Yönlendirme & İletişim",
      "contact.sub": "Mağaza bağlantıları, sürüm soruları, gizlilik detayları ve destek için ulaşabilirsiniz.",
      "contact.copyBtn": "oatec.apps@proton.me Kopyala",
      "contact.mailBtn": "E-Posta Gönder",
      "contact.copied": "E-posta adresi panoya kopyalandı: ",
      "contact.fallback": "Adres: ",

      // privacy-policy.html
      "pp.title": "Genel Gizlilik Politikası — Oatec",
      "pp.h1": "Genel Gizlilik Politikası",
      "pp.meta": "<strong>Yayıncı:</strong> Hatice Altınsoy / Oatec Apps &nbsp;|&nbsp; <strong>İletişim:</strong> <a href=\"mailto:oatec.apps@proton.me\">oatec.apps@proton.me</a>",
      "pp.intro": "Bu sayfa, <strong>Oatec</strong> tarafından geliştirilen web ve mobil uygulamalar için genel gizlilik çerçevesini sunar. Her uygulamanın veri, izin ve reklam/satın alma detayları kendi özel politikasında ayrıca belirtilir.",
      "pp.linkZepav": "Zepav Gizlilik Politikası →",
      "pp.linkVimeso": "Vimeso Gizlilik Politikası →",
      "pp.s1Title": "1. Uygulama Bazlı Farklılıklar",
      "pp.s1L1": "<strong>Zepav:</strong> Çevrimdışı güvenlik kasasıdır; reklam veya bulut sunucusu kullanmaz.",
      "pp.s1L2": "<strong>Vimeso:</strong> Yerel galeri temizleme ve video sıkıştırma uygulamasıdır; reklam (AdMob) ve Pro satın alma (Google Play Billing) içerebilir.",
      "pp.s2Title": "2. İletişim ve Haklar",
      "pp.s2Body": "KVKK/GDPR kapsamındaki sorularınız ve destek talepleriniz için <a href=\"mailto:oatec.apps@proton.me\">oatec.apps@proton.me</a> adresine yazabilirsiniz.",

      // privacy.html (Zepav)
      "pz.title": "Gizlilik Politikası — Zepav (Demo) ve Zepav Pro | Hatice Altınsoy / Oatec Apps",
      "pz.badge": "Tamamen Çevrimdışı • Sıfır Sunucu • Sıfır İzleyici",
      "pz.h1": "Gizlilik Politikası",
      "pz.meta": "<strong>Yayıncı / Geliştirici:</strong> Hatice Altınsoy / Oatec Apps &nbsp;|&nbsp; <strong>Uygulama:</strong> Zepav (Demo) ve Zepav Pro &nbsp;|&nbsp; <strong>İletişim:</strong> <a href=\"mailto:oatec.apps@proton.me\">oatec.apps@proton.me</a>",
      "pz.intro": "<strong>Hatice Altınsoy / Oatec Apps</strong> tarafından geliştirilen <strong>Zepav (Demo: com.oatec.zepav)</strong> ve <strong>Zepav Pro (com.oatec.zepav.pro)</strong>, kişisel şifrelerinizi, 2FA/TOTP anahtarlarınızı, notlarınızı ve şifreli evraklarınızı yalnızca kendi cihazınızda saklamak üzere tasarlanmış çevrimdışı güvenlik uygulamalarıdır. Bu gizlilik politikası her iki sürümü de kapsar; verileri nasıl işlediklerini, hangi cihaz izinlerini kullandıklarını ve haklarınızı açıklar.",
      "pz.s1Title": "1. Toplanmayan ve Paylaşılmayan Veriler",
      "pz.s1L1": "Zepav'ın bulut sunucusu, uzak veritabanı veya arka uç hizmeti yoktur.",
      "pz.s1L2": "Kasa verileriniz, şifreleriniz, belgeleriniz, cihaz kimlikleriniz veya kullanım istatistikleriniz geliştiriciye ya da üçüncü taraflara gönderilmez.",
      "pz.s1L3": "Uygulamada reklam ağı, analitik SDK'sı veya davranışsal izleyici bulunmaz.",
      "pz.s2Title": "2. Yerel Şifreleme ve Sıfır Bilgi (Zero-Knowledge) Mimarisi",
      "pz.s2L1": "Kasa kayıtları ve evrak dosyaları cihazınızda şifrelenerek saklanır; ana şifreleriniz ve bilişsel zihinsel anahtarlarınız sunuculara iletilmez.",
      "pz.s2L2": "Oatec, kasa şifrelerinize veya şifreli verilerinize erişemez; unutulan Ana PIN, Bilişsel Zihinsel Kod veya yedekleme parolasının sıfırlanması ya da kurtarılması teknik olarak mümkün değildir.",
      "pz.s2L3": "Yedek dosyalarının (.zpv / şifreli dışa aktarımlar) güvenliği ve saklanması kullanıcının sorumluluğundadır.",
      "pz.s3Title": "3. Cihaz İzinleri ve Kullanım Amaçları",
      "pz.s3L1": "<strong>Biyometrik Doğrulama (USE_BIOMETRIC):</strong> Kasayı donanım güvenlik katmanı üzerinden kilitlemek ve açmak için kullanılır; biyometrik veriler uygulama içinde saklanmaz.",
      "pz.s3L2": "<strong>Kamera (CAMERA):</strong> Yalnızca kullanıcı şifreli evrak/fotoğraf eklemeyi seçtiğinde yerel tarama/çekim amacıyla kullanılır; görseller izinsiz dışa aktarılmaz.",
      "pz.s3L3": "<strong>Ekran Kaplama Koruması (HIDE_OVERLAY_WINDOWS):</strong> Hassas PIN ve kasa ekranlarının kötü niyetli ekran bindirme saldırılarından korunmasına yardımcı olur.",
      "pz.s4Title": "4. KVKK ve GDPR Kapsamında Kullanıcı Hakları",
      "pz.s4Body": "Verileriniz yalnızca kendi cihazınızda tutulduğu için verilerinizi görüntüleme, düzenleme, dışa aktarma veya kalıcı olarak silme işlemlerini doğrudan uygulama içinden ve cihaz ayarlarınızdan kendiniz gerçekleştirebilirsiniz. Gizlilik ve veri haklarına ilişkin sorularınız için <a href=\"mailto:oatec.apps@proton.me\">oatec.apps@proton.me</a> adresinden bizimle iletişime geçebilirsiniz.",
      "pz.s5Title": "5. İletişim ve Güncellemeler",
      "pz.s5Body": "Destek, hata bildirimi veya gizlilik politikası güncellemeleri hakkında bilgi almak için <a href=\"mailto:oatec.apps@proton.me\">oatec.apps@proton.me</a> adresine yazabilirsiniz. Politikada yapılacak değişiklikler bu sayfada yayınlandığı tarihte yürürlüğe girer.",
      "pz.published": "Yayın Adresi: https://oatec-apps.github.io/privacy.html",

      // privacy-vimeso.html
      "pv.title": "Gizlilik Politikası — Vimeso | Oatec",
      "pv.badge": "Yerel Medya İşleme • Cihaz İçi Odaklı",
      "pv.h1": "Gizlilik Politikası — Vimeso",
      "pv.meta": "<strong>Yayıncı:</strong> Hatice Altınsoy / Oatec Apps &nbsp;|&nbsp; <strong>Uygulama:</strong> Vimeso &nbsp;|&nbsp; <strong>İletişim:</strong> <a href=\"mailto:oatec.apps@proton.me\">oatec.apps@proton.me</a>",
      "pv.intro": "<strong>Oatec</strong> tarafından geliştirilen <strong>Vimeso</strong>, fotoğraf ve video galerisini düzenleme, benzer görselleri gruplama ve videoları sıkıştırma amacıyla çalışır.",
      "pv.s1Title": "1. Yerel İşleme",
      "pv.s1Body": "Galeri tarama, çöp listeleri ve video sıkıştırma işlemleri cihazınızda yerel olarak yapılır; kişisel fotoğraf ve videolarınız geliştirici sunucularına yüklenmez.",
      "pv.s2Title": "2. Reklamlar ve Satın Almalar",
      "pv.s2Body": "Ücretsiz sürümde reklam gösterimi (ör. Google AdMob) ve ilgili reklam kimliği (Advertising ID) işlenebilir; Pro yükseltmeleri Google Play Billing üzerinden yönetilir.",
      "pv.s3Title": "3. Medya İzinleri",
      "pv.s3Body": "Fotoğraf ve video erişim izinleri yalnızca kullanıcının başlattığı temizleme, gruplama ve sıkıştırma akışları için istenir.",
      "pv.s4Title": "4. İletişim",
      "pv.s4Body": "Sorularınız için <a href=\"mailto:oatec.apps@proton.me\">oatec.apps@proton.me</a> adresinden ulaşabilirsiniz."
    },
    en: {
      // Shared / Header / Footer
      "skip.main": "Skip to main content",
      "nav.label": "Primary navigation",
      "lang.label": "Language selector",
      "nav.apps": "Apps",
      "nav.demoPro": "Demo & Pro",
      "nav.privacy": "Privacy",
      "nav.contact": "Contact",
      "nav.home": "Home",
      "nav.generalPrivacy": "General Privacy",
      "footer.rights": "© 2026 Hatice Altınsoy / Oatec Apps. All rights reserved.",
      "footer.zepavPrivacy": "Zepav Privacy",
      "footer.vimesoPrivacy": "Vimeso Privacy",
      "shot.enBadge": "EN image",
      "shot.openAria": "enlarge and inspect details",
      "shot.enNotice": "Showing the original English visual — the headline, description, and feature chips are rendered as translatable HTML.",
      "shot.trNotice": "Showing localized Turkish screenshot.",
      "shot.sharedNotice": "Text-free shared artwork.",
      "dialog.close": "Close",
      "dialog.prev": "Previous",
      "dialog.next": "Next",
      "dialog.openRaw": "Open Full-Size Image",

      // index.html
      "index.title": "Oatec — Software & Mobile Apps",
      "index.metaDesc": "Mobile apps built by Oatec: Vimeso, Zepav (Demo & Pro), and upcoming CrediPage. Bilingual feature overview and privacy policies.",
      "hero.pill": "Oatec Software • App Showcase",
      "hero.h1": "Our apps, <span>features</span>, and editions.",
      "hero.sub": "Explore mobile apps built by <strong>Oatec</strong>, including key features, app-specific privacy policies, and edition structures in one place.",
      "hero.ctaApps": "Browse Apps",
      "hero.ctaCompare": "Demo vs. Pro",
      "hero.ctaPrivacy": "General Privacy Policy",
      "hero.panelAria": "Oatec identity showcase",
      "hero.panelSub": "Zepav • Vimeso • CrediPage • Multi-language & modular design",
      "hero.appCount": "2 Live • 1 Soon",

      "apps.heading": "Apps and Key Features",
      "apps.sub": "Mobile applications created by Oatec, HTML-annotated visuals, and app-specific privacy pages.",
      "apps.mediaNote": "Every screenshot's headline, subtitle, and feature summary are rendered directly as HTML so they stay accessible and translatable into any language.",

      "credipage.iconAlt": "CrediPage app icon",
      "credipage.status": "Coming Soon",
      "credipage.desc": "100% offline and ad-free customer credit ledger, supplier payables, barcode stock tracker, voice receipt entry, and encrypted Google Drive backup for small businesses.",
      "credipage.f1.title": "Offline Credit & Ledger",
      "credipage.f1.desc": "Customer receivables, supplier payables, FIFO accounting, and one-tap PDF statement sharing via WhatsApp.",
      "credipage.f2.title": "Barcode Stock & Voice Entry",
      "credipage.f2.desc": "Fast barcode cash sales, automatic stock deduction, price protection, and hands-free voice receipt entry.",
      "credipage.f3.title": "Reports & Auto Backup",
      "credipage.f3.desc": "PDF profit reports, Excel/CSV export, local SQLite database, and encrypted automatic Google Drive cloud backup.",
      "credipage.mediaLabel": "CrediPage Cover and Promo Visuals",

      "vimeso.iconAlt": "Vimeso app icon",
      "vimeso.desc": "An Android app designed to quickly clean your photo gallery, group similar shots, and compress videos on-device to free up storage space.",
      "vimeso.ctaCompare": "Compare Editions",
      "vimeso.ctaPrivacy": "Vimeso Privacy",
      "vimeso.f1.title": "Fast Swipe & Filters",
      "vimeso.f1.desc": "Quick cleanup flows for all media, WhatsApp, Telegram, screenshots, and monthly archives.",
      "vimeso.f2.title": "Similar Photos & Video Studio",
      "vimeso.f2.desc": "Duplicate photo grouping, safe system trash protection, and local video compression tools.",
      "vimeso.f3.title": "15 Languages & RTL Support",
      "vimeso.f3.desc": "In-app language switcher, Arabic RTL layout, light/dark theme, and Pro upgrade option.",
      "vimeso.mediaLabel": "Vimeso Cover and Promo Visuals",

      "zepav.demoIconAlt": "Zepav Demo app icon",
      "zepav.proIconAlt": "Zepav Pro app icon",
      "zepav.desc": "An offline, ad-free security vault that stores passwords, 2FA/TOTP keys, notes, and encrypted documents solely on your device with zero servers.",
      "zepav.ctaCompare": "Compare Editions",
      "zepav.ctaPrivacy": "Zepav Privacy",
      "zepav.f1.title": "Structured Records & Categories",
      "zepav.f1.desc": "Keep different data types in dedicated sections with fast search and clean organization.",
      "zepav.f2.title": "Appearance & Language Options",
      "zepav.f2.desc": "Multi-language support, customizable views, and personal usage preferences.",
      "zepav.f3.title": "Local Encryption & Backups",
      "zepav.f3.desc": "On-device encryption, biometric lock, and user-controlled encrypted backup workflows.",
      "zepav.demoMediaLabel": "Zepav Demo Cover and Promo Visuals",
      "zepav.proMediaLabel": "Zepav Pro Cover and Promo Visuals",

      "compare.heading": "Demo vs. Pro Edition Differences",
      "compare.sub": "Overview of free/trial and extended packages across the app lineup.",
      "compare.demoBadge": "Free / Demo",
      "compare.demoTitle": "Core Starter Package",
      "compare.demoL1": "<strong>Purpose:</strong> Try the interface, core scanning/vault flow, and everyday usage.",
      "compare.demoL2": "<strong>Capacity:</strong> Starter limits or quotas apply; Vimeso may include ads.",
      "compare.demoL3": "<strong>Privacy:</strong> Governed by each app's dedicated privacy policy.",
      "compare.demoCta": "Learn More",
      "compare.proBadge": "Pro Edition",
      "compare.proTitle": "Full / Extended Package",
      "compare.proL1": "<strong>Purpose:</strong> Expanded feature set and uninterrupted workflow.",
      "compare.proL2": "<strong>Capacity:</strong> Pro upgrade via Google Play Billing in Vimeso; dedicated package in Zepav.",
      "compare.proL3": "<strong>Support:</strong> Version updates and direct email support.",
      "compare.proCta": "Pro Edition Info",

      "contact.title": "App Links & Contact",
      "contact.sub": "Reach out for store links, edition questions, privacy details, or support.",
      "contact.copyBtn": "Copy oatec.apps@proton.me",
      "contact.mailBtn": "Send Email",
      "contact.copied": "Email address copied to clipboard: ",
      "contact.fallback": "Address: ",

      // privacy-policy.html
      "pp.title": "General Privacy Policy — Oatec",
      "pp.h1": "General Privacy Policy",
      "pp.meta": "<strong>Publisher:</strong> Hatice Altınsoy / Oatec Apps &nbsp;|&nbsp; <strong>Contact:</strong> <a href=\"mailto:oatec.apps@proton.me\">oatec.apps@proton.me</a>",
      "pp.intro": "This page outlines the general privacy framework for web and mobile apps built by <strong>Oatec</strong>. Specific data handling, permissions, ads, and purchase details are covered in each app's dedicated policy.",
      "pp.linkZepav": "Zepav Privacy Policy →",
      "pp.linkVimeso": "Vimeso Privacy Policy →",
      "pp.s1Title": "1. App-Specific Differences",
      "pp.s1L1": "<strong>Zepav:</strong> Offline security vault; uses no ads or cloud servers.",
      "pp.s1L2": "<strong>Vimeso:</strong> Local gallery cleaner and video compressor; may include ads (AdMob) and Pro purchases (Google Play Billing).",
      "pp.s2Title": "2. Contact & Rights",
      "pp.s2Body": "For questions under KVKK/GDPR or support requests, contact us at <a href=\"mailto:oatec.apps@proton.me\">oatec.apps@proton.me</a>.",

      // privacy.html (Zepav)
      "pz.title": "Privacy Policy — Zepav (Demo) & Zepav Pro | Hatice Altınsoy / Oatec Apps",
      "pz.badge": "Fully Offline • Zero Servers • Zero Trackers",
      "pz.h1": "Privacy Policy",
      "pz.meta": "<strong>Publisher / Developer:</strong> Hatice Altınsoy / Oatec Apps &nbsp;|&nbsp; <strong>App:</strong> Zepav (Demo) &amp; Zepav Pro &nbsp;|&nbsp; <strong>Contact:</strong> <a href=\"mailto:oatec.apps@proton.me\">oatec.apps@proton.me</a>",
      "pz.intro": "<strong>Zepav (Demo: com.oatec.zepav)</strong> and <strong>Zepav Pro (com.oatec.zepav.pro)</strong>, developed by <strong>Hatice Altınsoy / Oatec Apps</strong>, are offline security applications designed to store your personal passwords, 2FA/TOTP keys, notes, and encrypted documents strictly on your own device. This privacy policy covers both editions and explains how data is handled, which permissions are used, and your rights.",
      "pz.s1Title": "1. Data We Do Not Collect or Share",
      "pz.s1L1": "Zepav has no cloud server, remote database, or backend service.",
      "pz.s1L2": "Your vault records, passwords, documents, device identifiers, or usage analytics are never sent to the developer or third parties.",
      "pz.s1L3": "The app contains no ad networks, analytics SDKs, or behavioral trackers.",
      "pz.s2Title": "2. Local Encryption & Zero-Knowledge Architecture",
      "pz.s2L1": "Vault entries and document files are stored encrypted on your device; your master passwords and cognitive mental keys are never transmitted to any server.",
      "pz.s2L2": "Oatec cannot access your vault passwords or encrypted data. It is technically impossible to reset or recover a forgotten Master PIN, Cognitive Mental Key, or backup passphrase.",
      "pz.s2L3": "Safeguarding and storing backup files (.zpv / encrypted exports) is the user's responsibility.",
      "pz.s3Title": "3. Device Permissions & Purposes",
      "pz.s3L1": "<strong>Biometric Authentication (USE_BIOMETRIC):</strong> Used to lock and unlock the vault via the hardware security layer; biometric data is not stored inside the app.",
      "pz.s3L2": "<strong>Camera (CAMERA):</strong> Used solely for local scanning/capture when the user chooses to add encrypted documents or photos; images are never exported without user action.",
      "pz.s3L3": "<strong>Overlay Protection (HIDE_OVERLAY_WINDOWS):</strong> Helps protect sensitive PIN and vault screens from malicious screen-overlay attacks.",
      "pz.s4Title": "4. User Rights Under KVKK & GDPR",
      "pz.s4Body": "Because your data resides exclusively on your device, you can view, edit, export, or permanently delete your data directly within the app and your device settings. For questions about privacy and data rights, contact <a href=\"mailto:oatec.apps@proton.me\">oatec.apps@proton.me</a>.",
      "pz.s5Title": "5. Contact & Updates",
      "pz.s5Body": "For support, bug reports, or privacy policy updates, email <a href=\"mailto:oatec.apps@proton.me\">oatec.apps@proton.me</a>. Changes to this policy take effect on the date they are posted on this page.",
      "pz.published": "Published URL: https://oatec-apps.github.io/privacy.html",

      // privacy-vimeso.html
      "pv.title": "Privacy Policy — Vimeso | Oatec",
      "pv.badge": "Local Media Processing • On-Device First",
      "pv.h1": "Privacy Policy — Vimeso",
      "pv.meta": "<strong>Publisher:</strong> Hatice Altınsoy / Oatec Apps &nbsp;|&nbsp; <strong>App:</strong> Vimeso &nbsp;|&nbsp; <strong>Contact:</strong> <a href=\"mailto:oatec.apps@proton.me\">oatec.apps@proton.me</a>",
      "pv.intro": "<strong>Vimeso</strong>, developed by <strong>Oatec</strong>, helps you organize your photo and video gallery, group similar shots, and compress videos.",
      "pv.s1Title": "1. Local Processing",
      "pv.s1Body": "Gallery scanning, trash lists, and video compression run locally on your device. Your personal photos and videos are never uploaded to developer servers.",
      "pv.s2Title": "2. Ads & In-App Purchases",
      "pv.s2Body": "The free tier may display ads (e.g., Google AdMob) and process the associated Advertising ID; Pro upgrades are handled through Google Play Billing.",
      "pv.s3Title": "3. Media Permissions",
      "pv.s3Body": "Photo and video access permissions are requested solely for user-initiated cleanup, grouping, and compression flows.",
      "pv.s4Title": "4. Contact",
      "pv.s4Body": "If you have questions, reach us at <a href=\"mailto:oatec.apps@proton.me\">oatec.apps@proton.me</a>."
    }
  };

  function detectInitialLang() {
    try {
      const params = new URLSearchParams(window.location.search);
      const q = (params.get("lang") || "").toLowerCase().slice(0, 2);
      if (SUPPORTED_LANGS.includes(q)) return q;
    } catch (_) {}

    try {
      const saved = (localStorage.getItem(STORAGE_KEY) || "").toLowerCase().slice(0, 2);
      if (SUPPORTED_LANGS.includes(saved)) return saved;
    } catch (_) {}

    const navLangs = Array.isArray(navigator.languages) && navigator.languages.length
      ? navigator.languages
      : [navigator.language || ""];
    for (let i = 0; i < navLangs.length; i++) {
      const l = String(navLangs[i]).toLowerCase();
      if (l.startsWith("tr")) return "tr";
    }
    return "en";
  }

  let currentLang = detectInitialLang();

  function t(key) {
    const dict = DICT[currentLang] || DICT.en;
    return Object.prototype.hasOwnProperty.call(dict, key) ? dict[key] : (DICT.en[key] || key);
  }

  function hasLocalizedAsset(filename, lang) {
    if (!lang || lang === "en") return false;
    const list = LOCALIZED_ASSETS[lang];
    return Array.isArray(list) && list.indexOf(filename) !== -1;
  }

  function resolveAsset(filename, lang) {
    const useLang = lang || currentLang;
    const meta = IMAGE_META[filename];
    if (meta && meta.shared) {
      return { src: "./assets/" + filename, isFallbackEn: false, isLocalized: false, isShared: true };
    }
    if (hasLocalizedAsset(filename, useLang)) {
      return { src: "./assets/" + useLang + "/" + filename, isFallbackEn: false, isLocalized: true, isShared: false };
    }
    return { src: "./assets/" + filename, isFallbackEn: useLang !== "en", isLocalized: false, isShared: false };
  }

  function applyTranslations(lang) {
    currentLang = SUPPORTED_LANGS.includes(lang) ? lang : "en";
    document.documentElement.lang = currentLang;

    const titleKey = document.documentElement.getAttribute("data-title-key");
    if (titleKey) {
      document.title = t(titleKey);
    }

    document.querySelectorAll("[data-i18n-content]").forEach(function (el) {
      el.setAttribute("content", t(el.getAttribute("data-i18n-content")));
    });

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.getAttribute("data-i18n"));
    });

    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      el.innerHTML = t(el.getAttribute("data-i18n-html"));
    });

    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      el.setAttribute("alt", t(el.getAttribute("data-i18n-alt")));
    });

    document.querySelectorAll("[data-i18n-title]").forEach(function (el) {
      el.setAttribute("title", t(el.getAttribute("data-i18n-title")));
    });

    document.querySelectorAll("[data-i18n-aria-label]").forEach(function (el) {
      el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria-label")));
    });

    // Update switcher buttons
    document.querySelectorAll("[data-lang-btn]").forEach(function (btn) {
      const target = btn.getAttribute("data-lang-btn");
      btn.setAttribute("aria-pressed", target === currentLang ? "true" : "false");
    });

    // Update localized screenshots & HTML overlays
    document.querySelectorAll("[data-asset-file]").forEach(function (img) {
      const file = img.getAttribute("data-asset-file");
      const meta = IMAGE_META[file];
      const info = resolveAsset(file, currentLang);

      if (img.getAttribute("src") !== info.src) {
        img.setAttribute("src", info.src);
      }

      if (info.isLocalized) {
        img.onerror = function () {
          img.onerror = null;
          img.setAttribute("src", "./assets/" + file);
          const card = img.closest("[data-shot-card]");
          if (card) {
            const enTag = card.querySelector("[data-en-badge]");
            if (enTag) enTag.hidden = currentLang === "en";
          }
        };
      } else {
        img.onerror = function () {
          img.onerror = null;
          const card = img.closest("[data-shot-card]");
          if (card) card.style.display = "none";
        };
      }

      if (meta && meta[currentLang]) {
        const m = meta[currentLang];
        img.setAttribute("alt", m.title + " — " + m.subtitle);

        const card = img.closest("[data-shot-card]");
        if (card) {
          const titleEl = card.querySelector("[data-shot-title]");
          if (titleEl) titleEl.textContent = m.title;

          const subEl = card.querySelector("[data-shot-subtitle]");
          if (subEl) subEl.textContent = m.subtitle;

          const descEl = card.querySelector("[data-shot-desc]");
          if (descEl) descEl.textContent = m.desc;

          const badgeEl = card.querySelector("[data-shot-badge]");
          if (badgeEl) badgeEl.textContent = m.badge;

          const enTag = card.querySelector("[data-en-badge]");
          if (enTag) enTag.hidden = !info.isFallbackEn;

          const pillsEl = card.querySelector("[data-shot-pills]");
          if (pillsEl) {
            pillsEl.textContent = "";
            m.pills.forEach(function (label) {
              const span = document.createElement("span");
              span.className = "meta-pill";
              span.textContent = label;
              pillsEl.appendChild(span);
            });
          }

          const trigger = card.querySelector("[data-open-shot]");
          if (trigger) {
            trigger.setAttribute("aria-label", m.title + " — " + t("shot.openAria"));
          }
        }
      }
    });

    try {
      window.dispatchEvent(new CustomEvent("oatec:langchange", { detail: { lang: currentLang } }));
    } catch (_) {}
  }

  function setLang(lang) {
    if (!SUPPORTED_LANGS.includes(lang)) return;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (_) {}
    applyTranslations(lang);
  }

  function init() {
    document.querySelectorAll("[data-lang-btn]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setLang(btn.getAttribute("data-lang-btn"));
      });
    });
    applyTranslations(currentLang);
  }

  window.OatecI18n = {
    getLang: function () { return currentLang; },
    setLang: setLang,
    t: t,
    resolveAsset: resolveAsset,
    getMeta: function (file) {
      const m = IMAGE_META[file];
      return m ? (m[currentLang] || m.en) : null;
    },
    isSharedAsset: function (file) {
      return Boolean(IMAGE_META[file] && IMAGE_META[file].shared);
    },
    localizedAssets: LOCALIZED_ASSETS
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
