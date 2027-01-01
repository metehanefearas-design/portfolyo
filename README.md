# Teknik / Blueprint Kişisel Portfolyo (BTO 125)

**Metehan Efe Aras (`260501096`)** tarafından OSTİM Teknik Üniversitesi **BTO 125 Web Teknolojileri ve Uygulamaları** dersi için geliştirilmiş, semantik HTML5, saf CSS ve Vanilla JavaScript tabanlı kişisel portfolyo web sitesi.

## Klasör Yapısı

```text
├── index.html          # Semantik HTML5 belge yapısı ve SVG çizimleri
├── css/
│   └── style.css       # Siyanotip (varsayılan) & Açık Pafta saf CSS stilleri
├── js/
│   ├── i18n.js         # TR / ENG canlı çoklu dil sözlüğü
│   ├── main.js         # Tema, ağ arka planı, 3D küp, filtre/modal, Boks Zamanlayıcı, px↔rem, form
│   └── narrator.js     # Görme engelliler için Web Speech API sesli sayfa anlatıcısı (Alt+S)
├── assets/
│   ├── favicon.svg              # Blueprint amblemli site simgesi
│   └── Metehan_Efe_Aras_CV.pdf  # Tek sayfa indirilebilir A4 özgeçmiş PDF'i
└── yayin_linki.txt     # Canlı yayın ve depo bağlantıları (Cluss LMS teslimi için)
```

## Öne Çıkan Özellikler

- **TR / ENG Dil Seçici:** Header'daki tek tıkla tüm sayfayı Türkçe ↔ İngilizce arasında çevirir ve seçimi `localStorage` içinde saklar.
- **Sesli Anlatım (`Sesli Oku` / `Alt+S`):** Görme engelliler için Web Speech API ile tüm sayfayı ve 3D/görsel öğeleri Türkçe veya İngilizce sesli tarif eder.
- **Siyah Blueprint Koyu Tema (varsayılan) & 3D Açık Tema:** `localStorage` kaydı, açık temada mimari maket derinliği ve dairesel View Transition efekti.
- **Teknik Çizim Detayları:** Açılışta çizilen SVG şema (`stroke-dashoffset`), üst/sol cetvel kenarlıkları, `A-01` filigranı ve fare kılavuz eksenleri (crosshair).
- **3D Blueprint Giriş Animasyonu:** Saf CSS 3D küp, yörünge halkaları, perspektifli zemin, `Geç [ESC]` ve footer'dan tekrar oynatma.
- **Özgeçmiş (`#ozgecmis`):** Kişisel künye, voleybol Türkiye 5.'liği ve 70 kg boks Ankara dereceleri, 7 şehirlik rota diyagramı ve kronolojik yaşam/deneyim çizelgesi.
- **Kod Dışı Ben:** Boks, motosiklet, yürüyüş & spor, kitap okuma ve arkadaşlarla vakit geçirme için özel SVG ikonlu kartlar.
- **Etkileşimli Laboratuvar (`#araclar`):**
  - **Boks Raunt Zamanlayıcısı:** Dairesel SVG ilerleme halkası, 3 hazır profil, raunt sayacı ve Web Audio gong sesi.
  - **px ↔ rem Hesaplayıcı:** Çift yönlü anlık dönüşüm, ölçek çubuğu ve tek tıkla CSS kopyalama.
  - **Hakem Skorboard & Maç Paneli:** Voleybol (set/25 sayı/mola) ve Futbol (kronometre/gol/sarı-kırmızı kart) modlu canlı takip paneli.
- **Proje Arşivi & 2 Oynanabilir Oyun:** Kategori filtresi (`Tümü`, `HTML & CSS`, `JavaScript`, `C Dili`, `Oyunlar`), Kart/Liste görünümü, detay modalı ve doğrudan oynanabilen **Boks Refleks Testi** ile **XOX (Tic-Tac-Toe)** oyunları.
- **İletişim Bölümü:** Tek tıkla e-posta kopyalama ve istemci tarafı doğrulamalı mesaj taslağı formu.
- **Düşük dosya boyutu:** Harici paket/video/büyük görsel olmadan 5 MB sınırının çok altındadır.

## Teslim Bilgisi

- Arşiv adı: `Metehan_Efe_Aras_260501096_BTO125_Final.zip`
- GitHub Deposu: `https://github.com/metehanefearas-design/portfolyo`
- Canlı Yayın: `https://metehanefearas-design.github.io/portfolyo/`
