# oatec-apps.github.io

Oatec Apps resmi tanıtım ve gizlilik politikası sitesi (**TR / EN** çok dilli destek + HTML açıklamalı uygulama görselleri).

## Türkçe Ekran Görüntüsü Ekleme (İsteğe Bağlı)

Mevcut İngilizce görseller geriye dönük uyumluluk için doğrudan `assets/` altında tutulur (varsayılan/fallback).

Bir görselin Türkçe sürümünü göstermek için:
1. Dosyayı **aynı adla** `assets/tr/` klasörüne ekleyin (ör. `assets/tr/vimeso.kapak.jpeg`).
2. `i18n.js` dosyasındaki `LOCALIZED_ASSETS.tr` dizisine dosya adını ekleyin:
   ```js
   const LOCALIZED_ASSETS = {
     tr: ["vimeso.kapak.jpeg"]
   };
   ```

- Uygulama ikonları (`*.512x512.png`) ve metin içermeyen `credipage.kapak.jpeg` tüm dillerde ortaktır.
- `LOCALIZED_ASSETS.tr` içinde olmayan görseller 404 üretmeden otomatik olarak İngilizce aslıyla gösterilir ve başlık/açıklamalar HTML olarak seçili dilde (veya tarayıcının otomatik çeviri dilinde) sunulur.