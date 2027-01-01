/* ==========================================================================
   PAFTA / BTO-125 — Görme Engelliler İçin Sesli Sayfa Anlatıcısı
   Web Speech API (speechSynthesis) ile sıfır harici ses dosyası kullanır.
   Sayfayı yalnızca metin olarak değil, görsel yerleşimi, 3D küpü, grafikleri
   ve etkileşimli araçları tarif ederek baştan sona TR veya ENG okur.
   Kısayol: Alt + S
   ========================================================================== */

"use strict";

const NARRATION_SCRIPT = {
  tr: [
    {
      sectionId: "baslangic",
      title: "Giriş ve 3D Küp",
      text:
        "Metehan Efe Aras kişisel portfolyo sayfasının sesli anlatımına hoş geldiniz. " +
        "Sayfa şu an mühendislik çizim paftası, yani blueprint düzeninde tasarlanmıştır. " +
        "Üstte ince bir okuma ilerleme çizgisi, arka planda ise milimetrik ızgara çizgileri üzerinde yumuşakça hareket eden ve fareye bağlanan ince ağ noktaları yer alır. " +
        "Üst menüde altı bölüm bulunur: Hakkımda, Özgeçmiş, Yetkinlikler, Projeler, Lab ve İletişim. Sağ üst köşede dil seçici, tema değiştirici ve şu an kullandığınız sesli anlatım düğmesi vardır. " +
        "Ana giriş alanında sol tarafta büyük harflerle Metehan Efe Aras adı, altında BTO 125 ve 260501096 öğrenci numarası ölçü çizgisi ile kısa bir tanıtım yer alır: Bilgisayar Programcılığı öğrencisi; HTML, CSS, C ve JavaScript ile sade, mobil uyumlu ve anlaşılır web projeleri geliştiriyorum. Altında Projeleri İncele ve Lab Araçlarını Dene düğmeleri bulunur. " +
        "Sağ tarafta bir mühendislik antet bloğu vardır. Bu bloğun üst kısmında fareyle veya parmakla 360 derece döndürülebilen üç boyutlu, saydam bir portfolyo küpü döner. Küpün altı yüzünde HTML5, CSS3, C, JavaScript, Boks 70 kilogram ve Hakem 4. yıl bilgileri yazılıdır; merkezinde ise turuncu bir çekirdek nabız gibi parlar. Altındaki teknik künyede OSTİM Teknik Üniversitesi BTMYO, Bilgisayar Programcılığı, BTO 125 dersi ve Pafta A-01 bilgileri yer alır."
    },
    {
      sectionId: "hakkimda",
      title: "01 · Hakkımda",
      text:
        "Birinci bölüm: Hakkımda. Ekran iki ana karttan oluşur. " +
        "Sol kartta Metehan kendisini şöyle tanıtır: OSTİM Teknik Üniversitesi Bilgisayar Programcılığı programında okuyorum. Dönem boyunca HTML, CSS, C ve JavaScript üzerinde çalışarak web arayüzleri ve temel programlama mantığını pratiğe döktüm. Kod yazmanın dışında en çok boks ilgimi çekiyor. Spor ve boksun kazandırdığı disiplin ve odaklanmayı ders çalışmalarıma da yansıtmaya çalışıyorum. Boş zamanlarımda yürümeyi, motosiklet sürmeyi, kitap okumayı ve arkadaşlarımla vakit geçirmeyi seviyorum. Kartın altındaki üç küçük kutuda 4 aktif teknoloji, 3 çalışan mini araç ve yüzde yüz saf kod göstergesi bulunur. " +
        "Sağ kartta Teknik Özet yer alır: eğitim olarak OSTİM Teknik Üniversitesi Bilgisayar Programcılığı, odak olarak HTML, CSS, C ve JavaScript, hedef olarak gerçek projelerle gelişmek yazılıdır. " +
        "Bu kartların altında Kod Dışı Ben başlıklı beş ikonlu kutu yan yana sıralanır. İlk kart olan Boks turuncu çerçeveyle öne çıkarılmıştır; ardından Motosiklet, Yürüyüş ve Spor, Kitap Okuma ve Arkadaşlarla Vakit gelir."
    },
    {
      sectionId: "ozgecmis",
      title: "02 · Özgeçmiş",
      text:
        "İkinci bölüm: Özgeçmiş. En üstte iki kart vardır. " +
        "Soldaki Kişisel Künye kartında doğum tarihi 24 Nisan 2007, Hatay İskenderun; aile bilgisi 7 kişilik ailenin 3. çocuğu, 2 abla ve 2 kardeş; ikamet Çankaya Ankara; aktif görev ise 4. yılında Voleybol ve Futbol Hakemi olarak belirtilmiştir. " +
        "Sağdaki Dereceler ve Aktif Spor kartında turuncu çerçeveli üç başarı damgası bulunur: 2023 Voleybol Türkiye beşinciliği, 2024 Boks 70 kilogram Ankara ikinciliği ve 2025 Boks 70 kilogram Ankara üçüncülüğü. " +
        "Hemen altında yatay bir noktalı çizgi üzerinde yedi şehirlik rota diyagramı çizilmiştir: 1 Hatay, 2 Mardin, 3 Tunceli, 4 İstanbul, 5 Kıbrıs, 6 Kayseri ve turuncu parlayan son durak 7 Ankara. " +
        "Altında dikey çizgili kronolojik zaman çizelgesi yer alır. " +
        "2007 Başlangıç: Hatay'ın İskenderun ilçesinde doğuş ve farklı şehirlerde büyümenin kattığı uyum becerisi. " +
        "12 Yaş, Kayseri: Notların düşmesi sonrası babası tarafından sorumluluk kazanması için sanayiye verildi; kış günü eksi 10 derece soğukta 4 ay çalıştı ve ardından yeniden okula döndü. " +
        "14 Yaş: Ailesine yük olmamak için sabah kahvaltısından akşam ızgarasına, düğün organizasyonlarından at binişi etkinliklerine kadar uzanan kapsamlı bir tesiste 2 buçuk yıl garsonluk yaptı. Voleybol kariyerinde ise 2023 yılında Türkiye beşinciliği dahil çeşitli dereceler kazandı. " +
        "15 Yaş: Kayserispor altyapısında futbol oynadı; sakatlık sonucu aktif futbolu bırakmak zorunda kaldı. " +
        "16 Yaş, Ankara: Babasının tayiniyle Ankara'ya taşındı. Voleybol hakemi olan babasından esinlenerek voleybol hakemi oldu; şu an dördüncü yılına giriyor ve futbol hakemliğini de birlikte aktif olarak sürdürüyor. " +
        "2024 ve 2025: Boksa geçerek 70 kilogram sıklette Ankara ikincisi ve Ankara üçüncüsü oldu. " +
        "Bugün: OSTİM Teknik Üniversitesi Bilgisayar Programcılığı öğrencisi olarak yazılım ve web geliştirmeye odaklanıyor. " +
        "Gelecek Planı, kesik çizgili özel kutuda gösterilir: Önce güçlü bir şirkette staj yaparak ekip ve proje deneyimi kazanmak, uzun vadede ise Roketsan, Aselsan, Havelsan, Tusaş ve Tüpraş gibi Türkiye'nin önde gelen savunma ve sanayi kuruluşlarında görev almak."
    },
    {
      sectionId: "yetkinlikler",
      title: "03 · Yetkinlikler",
      text:
        "Üçüncü bölüm: Yetkinlikler. Yan yana üç teknik şartname kartı ve her teknolojinin yanında yatay bir seviye çubuğu vardır. " +
        "Birinci kart, Arayüz ve İşaretleme: Semantik HTML5 iyi, yüzde 85; CSS3 Flexbox ve Grid iyi, yüzde 80; Duyarlı Tasarım gelişiyor, yüzde 75. " +
        "İkinci kart, Programlama ve Etkileşim: C Programlama Dili orta, yüzde 72; JavaScript ES6 temelleri orta, yüzde 70; DOM ve Olay Yönetimi gelişiyor, yüzde 65. " +
        "Üçüncü kart, Araçlar ve Yayın: Git ve GitHub Pages orta, yüzde 75; VS Code ve Tarayıcı DevTools iyi, yüzde 80; Web Erişilebilirliği ve Temel SEO gelişiyor, yüzde 60."
    },
    {
      sectionId: "projeler",
      title: "04 · Projeler",
      text:
        "Dördüncü bölüm: Projeler. Üst kısımda Tümü, HTML ve CSS, JavaScript ve C Dili filtre düğmeleri ile Kart ve Liste görünüm seçicisi vardır. " +
        "Dört proje kartının her birinde sade bir vektörel blueprint çizim şeması bulunur ve tıklandığında detay penceresi açılır. " +
        "Birinci proje, Kişisel Portfolyo Paftası: BTO 125 finali için koyu siyah ve açık temalı duyarlı site. " +
        "İkinci proje, Boks Raunt Zamanlayıcısı: dairesel ilerleme halkalı ve gong sesli antrenman zamanlayıcısı. " +
        "Üçüncü proje, C ile Konsol Tabanlı Menü Uygulaması: döngüler, koşul yapıları ve fonksiyonlarla geliştirilen temel C uygulaması. " +
        "Dördüncü proje, Blueprint piksel rem Hesaplayıcı: anlık çift yönlü CSS birim çevirici. " +
        "Beşinci proje, Hakem Skorboard ve Maç Paneli: voleybol ve futbol hakemliği için canlı skor, set, mola, kronometre ve kart takip uygulaması. " +
        "Ayrıca projeler bölümünün hemen altında doğrudan oynanabilen iki kolay oyun yer alır: Boks Refleks Testi ve bilgisayara karşı veya iki kişilik XOX oyunu."
    },
    {
      sectionId: "araclar",
      title: "05 · Laboratuvar Araçları",
      text:
        "Beşinci bölüm: Etkileşimli Laboratuvar. Üç çalışan araç yer alır. " +
        "Solda Boks Raunt Zamanlayıcısı bulunur: ortasında büyük geri sayım saati olan dairesel bir ilerleme halkası, 3 dakika çalışma 1 dakika mola gibi üç hazır profil, açılıp kapanabilen Web Audio zil sesi, toplam raunt seçici ile Başlat, Fazı Geç ve Sıfırla düğmeleri içerir. " +
        "Sağda piksel ve rem Hesaplayıcı bulunur: kök font boyutu ayarı, birbirini anlık güncelleyen piksel ve rem kutuları, hızlı seçim düğmeleri, görsel bir oran çubuğu ve hazır CSS kodunu panoya kopyalama düğmesi vardır. " +
        "Altında tam genişlikte Hakem Skorboard ve Maç Paneli bulunur. Voleybol modunda set sayacı, 25 sayı 2 fark kuralı, beşinci sette 15 sayı ve mola hakları; Futbol modunda ise canlı maç kronometresi, gol, sarı ve kırmızı kart sayaçları ile anlık maç kayıtları tutulur."
    },
    {
      sectionId: "iletisim",
      title: "06 · İletişim ve Kapanış",
      text:
        "Altıncı ve son bölüm: İletişim. Solda doğrudan erişim bilgileri vardır: e-posta metehanefearas@gmail.com ve yanında Kopyala düğmesi; telefon 0552 516 98 24; GitHub github.com/metehanefearas-design; konum Çankaya, Ankara, Türkiye. " +
        "Sağda ise doğrulamalı bir mesaj taslağı formu bulunur: Ad Soyad, E-posta, Konu ve 500 karakter sayaçlı Mesaj alanları. Gönderildiğinde bilgiler kontrol edilir ve e-posta uygulamanızı hazır içerikle açma bağlantısı sunulur. " +
        "Sayfanın en altındaki şeritte 3D Girişi tekrar oynatma, Yazdır veya PDF alma ve Başa Dön düğmeleri yer alır. " +
        "Sesli anlatım tamamlandı. Metehan Efe Aras'ın portfolyosunu dinlediğiniz için teşekkürler. Alt artı S kısayoluyla anlatımı istediğiniz zaman yeniden başlatabilirsiniz."
    }
  ],
  en: [
    {
      sectionId: "baslangic",
      title: "Intro & 3D Cube",
      text:
        "Welcome to the audio walkthrough of Metehan Efe Aras's personal portfolio. " +
        "The page is designed as an engineering drafting blueprint. " +
        "At the top sits a thin reading progress line, and behind the layout is a millimeter drafting grid with subtle moving network nodes that softly connect to the pointer. " +
        "The header offers six sections: About, Resume, Skills, Projects, Lab, and Contact, alongside the language switch, theme toggle, and this audio guide button. " +
        "In the hero section on the left, Metehan Efe Aras is displayed in bold typography with a BTO 125 and student ID 260501096 dimension line, followed by a short intro: Computer Programming student building clean, responsive web projects with HTML, CSS, C, and JavaScript, plus View Projects and Try Lab Tools buttons. " +
        "On the right is an engineering title block topped with an interactive, draggable 3D transparent cube whose six faces show HTML5, CSS3, C, JavaScript, Boxing 70 kilograms, and Referee 4th year, with a glowing amber core inside. Beneath it are the course and university details: OSTİM Technical University, Computer Programming, BTO 125, Sheet A-01."
    },
    {
      sectionId: "hakkimda",
      title: "01 · About Me",
      text:
        "Section one: About Me. The layout shows two panels side by side. " +
        "On the left, Metehan introduces himself as a Computer Programming student at OSTİM Technical University working with HTML, CSS, C, and JavaScript, bringing the discipline and focus of boxing into his studies. Outside coding he enjoys walking, riding motorcycles, reading, and spending time with friends. Three small metric boxes highlight 4 active technologies, 3 working mini tools, and 100 percent pure code. " +
        "On the right is a Technical Summary covering education, core stack, and goal. " +
        "Below them is a five-card row titled Beyond Code with custom line icons: Boxing highlighted in amber, followed by Motorcycles, Walking and Sports, Reading, and Time with Friends."
    },
    {
      sectionId: "ozgecmis",
      title: "02 · Resume",
      text:
        "Section two: Resume. Two top cards appear first. " +
        "Personal Facts lists birth date April 24, 2007 in İskenderun, Hatay; 3rd child of a family of 7 with 2 older sisters and 2 younger siblings; residence in Çankaya, Ankara; and active role as a Volleyball and Football Referee in his 4th year. " +
        "Awards and Active Sports shows three amber-framed badges: 2023 5th place in Turkey in Volleyball, 2024 2nd place in Ankara in 70 kg Boxing, and 2025 3rd place in Ankara in 70 kg Boxing. " +
        "Below is a horizontal 7-city route diagram connected by a drafting line: Hatay, Mardin, Tunceli, İstanbul, Cyprus, Kayseri, and the highlighted current stop Ankara. " +
        "The chronological timeline covers: 2007 birth in İskenderun; age 12 working 4 months in an industrial workshop during minus 10 degree winter cold in Kayseri; age 14 working 2.5 years as a waiter at a multi-purpose wedding venue plus earning 5th in Turkey in Volleyball in 2023; age 15 playing at Kayserispor youth academy before an injury; age 16 moving to Ankara, becoming a volleyball referee now entering year 4 while also officiating football; 2024 and 2025 Ankara boxing medals; today studying Computer Programming at OSTİM Technical University; and Future Plan in a dashed blueprint box: securing a strong internship and working long-term at leading Turkish defense and industrial organizations including Roketsan, Aselsan, Havelsan, TUSAŞ, and Tüpraş."
    },
    {
      sectionId: "yetkinlikler",
      title: "03 · Skills",
      text:
        "Section three: Skills. Three side-by-side specification cards display horizontal progress bars. " +
        "Interface and Markup: Semantic HTML5 good at 85 percent, CSS3 Flexbox and Grid good at 80 percent, Responsive Design developing at 75 percent. " +
        "Programming and Interactivity: C Programming intermediate at 72 percent, JavaScript ES6 basics intermediate at 70 percent, DOM and Event Handling developing at 65 percent. " +
        "Tools and Deployment: Git and GitHub Pages intermediate at 75 percent, VS Code and DevTools good at 80 percent, Web Accessibility and Basic SEO developing at 60 percent."
    },
    {
      sectionId: "projeler",
      title: "04 · Projects",
      text:
        "Section four: Projects. Filter buttons for All, HTML and CSS, JavaScript, and C Lang sit above Grid and List layout toggles. " +
        "Seven blueprint wireframe project cards open accessible detail modals: Personal Portfolio Blueprint, Boxing Round Timer, Console Menu App in C, Blueprint pixel-to-rem Converter, Referee Scoreboard and Match Panel, plus two playable browser games right below them: Boxing Reflex Test and Tic-Tac-Toe."
    },
    {
      sectionId: "araclar",
      title: "05 · Interactive Lab",
      text:
        "Section five: Interactive Lab, featuring three live browser tools. " +
        "On the left is the Boxing Round Timer with a circular SVG progress ring, three presets including 3 minutes work and 1 minute rest, toggleable Web Audio bell sound, round counter, and Start, Next Phase, and Reset controls. " +
        "On the right is the pixel-to-rem Converter with root font size setting, synchronized pixel and rem inputs, quick preset chips, a proportion preview bar, and one-click CSS copy. " +
        "Below them sits the full-width Referee Scoreboard and Match Panel with Volleyball mode for sets, timeouts, and scoring rules, and Football mode with a live match stopwatch, goals, yellow and red cards, and a recent event log."
    },
    {
      sectionId: "iletisim",
      title: "06 · Contact & Closing",
      text:
        "Section six: Contact. Direct channels on the left list email metehanefearas@gmail.com with a copy button, phone 0552 516 98 24, GitHub github.com/metehanefearas-design, and location Çankaya, Ankara, Turkey. " +
        "On the right is a client-side validated message drafting form with Name, Email, Subject, and a 500-character Message counter that prepares a pre-filled email draft. " +
        "The footer offers 3D Intro replay, Print or PDF, and Back to Top buttons. " +
        "This completes the audio walkthrough. Thank you for visiting Metehan Efe Aras's portfolio. Press Alt plus S anytime to restart."
    }
  ]
};

const NARRATOR_UI = {
  tr: {
    btnStart: "Sesli Oku",
    btnActive: "Okunuyor",
    btnAria: "Görme engelliler için sayfayı sesli anlat (Alt+S)",
    barAria: "Sesli anlatım kontrolleri",
    prev: "Önceki bölüm",
    next: "Sonraki bölüm",
    pause: "Duraklat",
    resume: "Devam Et",
    stop: "Kapat",
    unsupported: "Bu tarayıcı sesli okuma (Speech Synthesis) özelliğini desteklemiyor.",
    speedLabel: "Okuma hızı"
  },
  en: {
    btnStart: "Listen",
    btnActive: "Reading",
    btnAria: "Play audio walkthrough for visually impaired users (Alt+S)",
    barAria: "Audio narration controls",
    prev: "Previous section",
    next: "Next section",
    pause: "Pause",
    resume: "Resume",
    stop: "Close",
    unsupported: "Your browser does not support Speech Synthesis audio narration.",
    speedLabel: "Reading speed"
  }
};

function initNarrator() {
  const triggerBtn = document.getElementById("narrator-btn");
  const triggerLabel = document.getElementById("narrator-btn-label");
  const bar = document.getElementById("narrator-bar");
  const chapterEl = document.getElementById("narrator-chapter");
  const fillEl = document.getElementById("narrator-fill");
  const prevBtn = document.getElementById("narrator-prev");
  const toggleBtn = document.getElementById("narrator-toggle");
  const nextBtn = document.getElementById("narrator-next");
  const rateSelect = document.getElementById("narrator-rate");
  const stopBtn = document.getElementById("narrator-stop");

  if (!triggerBtn || !bar) return;

  const hasSpeech = "speechSynthesis" in window && typeof SpeechSynthesisUtterance !== "undefined";

  let isActive = false;
  let isPaused = false;
  let chapterIndex = 0;
  let rate = 1;
  let sessionToken = 0;

  const langNow = () => (typeof getLang === "function" ? getLang() : "tr");
  const labels = () => NARRATOR_UI[langNow()] || NARRATOR_UI.tr;
  const chapters = () => NARRATION_SCRIPT[langNow()] || NARRATION_SCRIPT.tr;

  const pickVoice = (lang) => {
    if (!hasSpeech) return null;
    const voices = window.speechSynthesis.getVoices();
    const prefix = lang === "en" ? "en" : "tr";
    return (
      voices.find((v) => v.lang && v.lang.toLowerCase().startsWith(prefix) && v.localService) ||
      voices.find((v) => v.lang && v.lang.toLowerCase().startsWith(prefix)) ||
      null
    );
  };

  const clearHighlight = () => {
    document.querySelectorAll(".is-narrating").forEach((el) => el.classList.remove("is-narrating"));
  };

  const highlightSection = (id) => {
    clearHighlight();
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.add("is-narrating");
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const updateTexts = () => {
    const t = labels();
    triggerBtn.setAttribute("aria-label", t.btnAria);
    triggerBtn.setAttribute("aria-pressed", String(isActive));
    triggerBtn.classList.toggle("is-active", isActive);
    if (triggerLabel) triggerLabel.textContent = isActive ? t.btnActive : t.btnStart;

    bar.setAttribute("aria-label", t.barAria);
    if (prevBtn) prevBtn.setAttribute("aria-label", t.prev);
    if (nextBtn) nextBtn.setAttribute("aria-label", t.next);
    if (stopBtn) stopBtn.setAttribute("aria-label", t.stop);
    if (rateSelect) rateSelect.setAttribute("aria-label", t.speedLabel);
    if (toggleBtn) {
      toggleBtn.textContent = isPaused ? t.resume : t.pause;
      toggleBtn.setAttribute("aria-label", isPaused ? t.resume : t.pause);
    }

    const list = chapters();
    const cur = list[chapterIndex];
    if (cur && chapterEl) {
      chapterEl.textContent = `${chapterIndex + 1} / ${list.length} · ${cur.title}`;
    }
    if (fillEl) {
      fillEl.style.width = `${(((chapterIndex + 1) / list.length) * 100).toFixed(1)}%`;
    }
  };

  const stopNarration = () => {
    sessionToken += 1;
    isActive = false;
    isPaused = false;
    if (hasSpeech) window.speechSynthesis.cancel();
    clearHighlight();
    bar.hidden = true;
    document.body.classList.remove("narrator-open");
    updateTexts();
  };

  const speakChapter = (idx) => {
    if (!hasSpeech) {
      bar.hidden = false;
      document.body.classList.add("narrator-open");
      if (chapterEl) chapterEl.textContent = labels().unsupported;
      return;
    }

    const list = chapters();
    if (idx < 0 || idx >= list.length) {
      stopNarration();
      return;
    }

    sessionToken += 1;
    const myToken = sessionToken;
    chapterIndex = idx;
    isActive = true;
    isPaused = false;

    window.speechSynthesis.cancel();
    const chapter = list[chapterIndex];
    const lang = langNow();

    bar.hidden = false;
    document.body.classList.add("narrator-open");
    updateTexts();
    highlightSection(chapter.sectionId);

    const utter = new SpeechSynthesisUtterance(chapter.text);
    utter.lang = lang === "en" ? "en-US" : "tr-TR";
    utter.rate = rate;
    utter.pitch = 1;
    const voice = pickVoice(lang);
    if (voice) utter.voice = voice;

    utter.onend = () => {
      if (myToken !== sessionToken || !isActive || isPaused) return;
      if (chapterIndex + 1 < list.length) {
        speakChapter(chapterIndex + 1);
      } else {
        stopNarration();
      }
    };

    utter.onerror = () => {
      if (myToken !== sessionToken) return;
      stopNarration();
    };

    window.speechSynthesis.speak(utter);
  };

  const togglePlayStart = () => {
    if (!isActive) {
      // 3D giriş açıksa önce kapatıp anlatımı başlat
      const introSkip = document.getElementById("intro-skip");
      const introOverlay = document.getElementById("intro-3d");
      if (introOverlay && !introOverlay.hidden && introSkip) introSkip.click();
      speakChapter(0);
    } else {
      stopNarration();
    }
  };

  triggerBtn.addEventListener("click", togglePlayStart);

  if (stopBtn) stopBtn.addEventListener("click", stopNarration);

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      speakChapter(Math.max(0, chapterIndex - 1));
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      speakChapter(Math.min(chapters().length - 1, chapterIndex + 1));
    });
  }

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      if (!hasSpeech || !isActive) return;
      if (isPaused) {
        window.speechSynthesis.resume();
        isPaused = false;
      } else {
        window.speechSynthesis.pause();
        isPaused = true;
      }
      updateTexts();
    });
  }

  if (rateSelect) {
    rateSelect.addEventListener("change", () => {
      rate = Number(rateSelect.value) || 1;
      if (isActive && !isPaused) {
        speakChapter(chapterIndex);
      }
    });
  }

  // Klavye kısayolu: Alt + S ile sesli anlatımı aç/kapat
  document.addEventListener("keydown", (event) => {
    if (event.altKey && (event.key === "s" || event.key === "S")) {
      event.preventDefault();
      togglePlayStart();
    }
  });

  // Dil değişirse aktifse aynı bölümü yeni dilde oku
  document.addEventListener("languagechange", () => {
    if (isActive) {
      speakChapter(chapterIndex);
    } else {
      updateTexts();
    }
  });

  // Sayfa kapanırken konuşmayı temizce durdur
  window.addEventListener("beforeunload", () => {
    if (hasSpeech) window.speechSynthesis.cancel();
  });

  // Tarayıcı ses listesini önceden ısıt
  if (hasSpeech && typeof window.speechSynthesis.getVoices === "function") {
    window.speechSynthesis.getVoices();
  }

  updateTexts();
}

document.addEventListener("DOMContentLoaded", initNarrator);
