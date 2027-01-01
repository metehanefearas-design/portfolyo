/* ==========================================================================
   PAFTA / BTO-125 — JavaScript Etkileşim Katmanı
   İçerik: Tema (View Transitions), Proje Filtre/Modal, Boks Raunt Zamanlayıcı,
           px↔rem Hesaplayıcı, Crosshair Koordinatı, İletişim Doğrulama
   ========================================================================== */

"use strict";

/* 1. PROJE VERİLERİ
   Not: Kırık 404 link olmaması için henüz ayrı GitHub deposu olmayan kartlarda
   repoUrl/demoUrl null bırakıldı; çalışan mini araçlar doğrudan #araclar bölümüne bağlanır.
   -------------------------------------------------------------------------- */
const PROJECTS = [
  {
    id: "prj-01",
    code: "PRJ-01",
    year: "2026",
    title: "Kişisel Portfolyo Paftası",
    category: "html-css",
    categoryLabel: "HTML & CSS",
    shortDesc:
      "BTO 125 final projesi için geliştirilmiş, koyu siyah ve açık temalı duyarlı portfolyo sitesi.",
    summary:
      "Mühendislik çizim paftası estetiğini temel alan bu çalışma, dış framework kullanmadan yalnızca semantik HTML5, saf CSS ve modüler JavaScript ile oluşturuldu.",
    points: [
      "Canlı ağ arka planı, sürüklenebilir 3D küp ve fare kılavuz eksenleri",
      "localStorage destekli Koyu/Açık tema ve TR/ENG dil seçimi",
      "Mobil ve masaüstü ekranlarda taşmasız Grid/Flexbox düzeni"
    ],
    tags: ["HTML5", "Saf CSS", "JavaScript", "GitHub Pages"],
    en: {
      title: "Personal Portfolio Blueprint",
      categoryLabel: "HTML & CSS",
      shortDesc: "A responsive BTO 125 final portfolio featuring black dark mode and light drafting theme.",
      summary: "Built around an engineering blueprint aesthetic using pure semantic HTML5, vanilla CSS, and modular JavaScript with zero frameworks.",
      points: [
        "Live network canvas background, draggable 3D cube, and crosshair guides",
        "localStorage-backed Dark/Light themes and live TR/ENG language switch",
        "Overflow-free Grid/Flexbox layout across mobile and desktop screens"
      ],
      demoLabel: "Live Preview",
      noteText: ""
    },
    repoUrl: "https://github.com/metehanefearas-design/portfolyo",
    demoUrl: "https://metehanefearas-design.github.io/portfolyo/",
    demoLabel: "Canlı Önizleme",
    noteText: "",
    blueprintType: "portfolio"
  },
  {
    id: "prj-02",
    code: "PRJ-02",
    year: "2026",
    title: "Boks Raunt Zamanlayıcısı",
    category: "javascript",
    categoryLabel: "JavaScript",
    shortDesc:
      "Dairesel SVG ilerleme halkası, raunt/mola döngüsü ve Web Audio gong sesiyle çalışan antrenman zamanlayıcısı.",
    summary:
      "Boksa olan ilgimi doğrudan web becerilerimle birleştirmek için yaptığım canlı araç. Hiçbir ses dosyası gömmeden Web Audio API ile uyarı sesi üretir.",
    points: [
      "3 farklı hazır antrenman profili (3:00/1:00, 2:00/0:45, 0:30/0:15)",
      "stroke-dashoffset ile gerçek zamanlı dairesel ilerleme göstergesi",
      "Açılır/kapanır gong sesi ve özelleştirilebilir toplam raunt sayısı"
    ],
    tags: ["JavaScript", "SVG", "Web Audio API", "DOM"],
    en: {
      title: "Boxing Round Timer",
      categoryLabel: "JavaScript",
      shortDesc: "A live training timer with circular SVG progress ring, round/rest cycles, and Web Audio bell.",
      summary: "Built to connect my passion for boxing with web development. Generates bell tones via the Web Audio API with zero audio files.",
      points: [
        "3 workout presets (3:00/1:00, 2:00/0:45, 0:30/0:15)",
        "Real-time circular progress using stroke-dashoffset",
        "Toggleable bell sound and customizable round count"
      ],
      demoLabel: "Try Tool ↓",
      noteText: "This tool runs live inside the Lab section of this site."
    },
    repoUrl: null,
    demoUrl: "#boks-timer-card",
    demoLabel: "Aracı Dene ↓",
    noteText: "Bu araç doğrudan bu sitenin Laboratuvar bölümünde çalışıyor.",
    blueprintType: "boxing"
  },
  {
    id: "prj-03",
    code: "PRJ-03",
    year: "2026",
    title: "C ile Konsol Tabanlı Menü Uygulaması",
    category: "c",
    categoryLabel: "C Dili",
    shortDesc:
      "Döngüler, koşul yapıları ve fonksiyonlar kullanılarak geliştirilmiş temel C programlama uygulaması.",
    summary:
      "Algoritma kurma, kullanıcı girdisi doğrulama ve modüler fonksiyon yazma becerilerini pekiştirmek için hazırlanan konsol tabanlı çalışma.",
    points: [
      "switch-case menü yapısı ve hatalı giriş kontrolü",
      "Ayrı fonksiyonlarla okunaklı ve sade kod bölümü",
      "Temel aritmetik, ortalama ve karşılaştırma işlemleri"
    ],
    tags: ["C", "Algoritma", "Fonksiyonlar", "Konsol"],
    en: {
      title: "Console Menu App in C",
      categoryLabel: "C Lang",
      shortDesc: "A foundational C programming project built with loops, conditionals, and modular functions.",
      summary: "A console application created to practice algorithmic thinking, input validation, and clean function decomposition.",
      points: [
        "switch-case menu structure with invalid input guards",
        "Readable modular code split into dedicated functions",
        "Core arithmetic, average, and comparison operations"
      ],
      demoLabel: "",
      noteText: "Source link will be attached once uploaded to GitHub."
    },
    repoUrl: null,
    demoUrl: null,
    demoLabel: "",
    noteText: "Kaynak kodu GitHub deposuna yüklendiğinde bu alanda bağlanacak.",
    blueprintType: "c-terminal"
  },
  {
    id: "prj-04",
    code: "PRJ-04",
    year: "2026",
    title: "Blueprint px ↔ rem Hesaplayıcı",
    category: "javascript",
    categoryLabel: "JavaScript",
    shortDesc:
      "Anlık çift yönlü piksel–rem dönüşümü, ölçek çubuğu ve tek tıkla CSS kopyalama sağlayan yardımcı araç.",
    summary:
      "Saf CSS yazarken sık ihtiyaç duyulan px–rem hesaplamalarını hızlıca yapmak için geliştirildi ve doğrudan bu sitedeki Laboratuvar bölümüne entegre edildi.",
    points: [
      "Kök (root) font boyutuna göre anlık çift yönlü hesaplama",
      "Hızlı piksel seçim düğmeleri ve görsel oran önizleme çubuğu",
      "Hazır CSS satırını tek tıkla panoya kopyalama"
    ],
    tags: ["JavaScript", "Form Olayları", "Clipboard API"],
    en: {
      title: "Blueprint px ↔ rem Converter",
      categoryLabel: "JavaScript",
      shortDesc: "Instant bidirectional pixel-to-rem converter with visual scale bar and one-click CSS copy.",
      summary: "Built to speed up responsive CSS math and integrated directly into the Lab section of this portfolio.",
      points: [
        "Real-time bidirectional math based on root font size",
        "Quick pixel preset chips and visual proportion bar",
        "One-click copy for the ready-to-paste CSS line"
      ],
      demoLabel: "Try Tool ↓",
      noteText: "This tool runs live inside the Lab section of this site."
    },
    repoUrl: null,
    demoUrl: "#unit-calc-card",
    demoLabel: "Aracı Dene ↓",
    noteText: "Bu araç doğrudan bu sitenin Laboratuvar bölümünde çalışıyor.",
    blueprintType: "calculator"
  },
  {
    id: "prj-05",
    code: "PRJ-05",
    year: "2027",
    title: "Hakem Skorboard & Maç Paneli",
    category: "javascript",
    categoryLabel: "JavaScript",
    shortDesc:
      "4 yıllık voleybol ve futbol hakemliği tecrübemden yola çıkan; set, mola, kronometre ve kart takibi yapan canlı skorboard.",
    summary:
      "Hem voleybol hem futbol maçları için iki ayrı mod sunan etkileşimli hakem aracı. Takım adları düzenlenebilir, olaylar anlık kayıt altına alınır.",
    points: [
      "Voleybol modu: 25 sayı/2 fark kuralı, 5. set 15 sayı, set skoru ve 2 mola sayacı",
      "Futbol modu: canlı maç kronometresi, gol, sarı/kırmızı kart sayaçları",
      "Maç içi olay akışı (son 8 kayıt) ve tek tıkla maç sıfırlama"
    ],
    tags: ["JavaScript", "Durum Yönetimi", "Kronometre", "Etkileşim"],
    en: {
      title: "Referee Scoreboard & Match Panel",
      categoryLabel: "JavaScript",
      shortDesc: "Inspired by 4 years of officiating volleyball and football: tracks sets, timeouts, match clock, and cards.",
      summary: "An interactive dual-mode scoreboard supporting both volleyball and football rules with editable team names and a live match event log.",
      points: [
        "Volleyball mode: 25-pt/2-pt lead rule, 15-pt 5th set, set tally, and 2 timeouts",
        "Football mode: live match stopwatch, goals, yellow & red card counters",
        "Recent match event feed (last 8 events) and one-click match reset"
      ],
      demoLabel: "Try Tool ↓",
      noteText: "This tool runs live inside the Lab section of this site."
    },
    repoUrl: null,
    demoUrl: "#referee-board-card",
    demoLabel: "Aracı Dene ↓",
    noteText: "Bu araç doğrudan bu sitenin Laboratuvar bölümünde çalışıyor.",
    blueprintType: "scoreboard"
  },
  {
    id: "prj-06",
    code: "PRJ-06",
    year: "2027",
    title: "Boks Refleks Testi (Oyun)",
    category: "games",
    categoryLabel: "Oyunlar",
    shortDesc:
      "20 saniye boyunca yanan hedeflere en hızlı tıklayıp tepki süreni (ms) ölçebileceğin refleks oyunu.",
    summary:
      "Boks refleks ve odak hızını ölçmeye yönelik kolay oynanan bir tarayıcı oyunu. Rekorun tarayıcı hafızasında (localStorage) saklanır.",
    points: [
      "3×3 hedef ızgarasında rastgele yanan hedefler",
      "Anlık ortalama tepki süresi (ms) ölçümü",
      "localStorage ile kişisel rekor kaydı"
    ],
    tags: ["JavaScript", "Oyun", "Refleks", "localStorage"],
    en: {
      title: "Boxing Reflex Test (Game)",
      categoryLabel: "Games",
      shortDesc: "Tap glowing targets as fast as you can for 20 seconds and measure your reaction time in ms.",
      summary: "An easy-to-play reaction game inspired by boxing speed drills. Saves your personal best score in localStorage.",
      points: [
        "Randomly lit targets across a 3×3 grid",
        "Real-time average reaction time (ms) tracking",
        "High score persistence via localStorage"
      ],
      demoLabel: "Play Game ↓",
      noteText: "You can play this game right below inside the Projects section."
    },
    repoUrl: null,
    demoUrl: "#game-reflex-card",
    demoLabel: "Oyunu Oyna ↓",
    noteText: "Bu oyunu hemen aşağıdaki Oyunlar alanında oynayabilirsin.",
    blueprintType: "reflex"
  },
  {
    id: "prj-07",
    code: "PRJ-07",
    year: "2027",
    title: "XOX / Tic-Tac-Toe (Oyun)",
    category: "games",
    categoryLabel: "Oyunlar",
    shortDesc:
      "Bilgisayara karşı veya arkadaşınla 2 kişilik oynayabileceğin klasik blueprint XOX strateji oyunu.",
    summary:
      "Herkesin saniyeler içinde oynayabileceği sade XOX oyunu. Tek kişilik modda bilgisayara karşı, 2 kişilik modda aynı ekranda arkadaşınla yarışabilirsin.",
    points: [
      "Tek Kişilik (AI) ve 2 Kişilik mod seçimi",
      "Kazanan çizginin otomatik vurgulanması",
      "X / Berabere / O canlı skor tablosu"
    ],
    tags: ["JavaScript", "Oyun", "Algoritma", "UI"],
    en: {
      title: "XOX / Tic-Tac-Toe (Game)",
      categoryLabel: "Games",
      shortDesc: "Classic blueprint Tic-Tac-Toe playable solo against AI or with a friend in 2-player mode.",
      summary: "A clean, instant-play Tic-Tac-Toe game with both solo AI and local 2-player modes plus live score tracking.",
      points: [
        "Solo (AI) and 2-Player mode toggle",
        "Automatic highlight on winning line",
        "Live X / Draw / O scoreboard"
      ],
      demoLabel: "Play Game ↓",
      noteText: "You can play this game right below inside the Projects section."
    },
    repoUrl: null,
    demoUrl: "#game-xox-card",
    demoLabel: "Oyunu Oyna ↓",
    noteText: "Bu oyunu hemen aşağıdaki Oyunlar alanında oynayabilirsin.",
    blueprintType: "xox"
  }
];

function localizeProject(project) {
  if (typeof getLang === "function" && getLang() === "en" && project.en) {
    return { ...project, ...project.en };
  }
  return project;
}

/* 2. BLUEPRINT SVG ŞEMA ÜRETİCİ
   -------------------------------------------------------------------------- */
function createBlueprintSvg(type) {
  const drawings = {
    portfolio: `
      <rect x="20" y="18" width="240" height="114" stroke="currentColor" stroke-width="1.5"/>
      <line x1="20" y1="36" x2="260" y2="36" stroke="currentColor" stroke-width="1.2"/>
      <circle cx="31" cy="27" r="2.2" fill="var(--accent-mark)"/>
      <circle cx="40" cy="27" r="2.2" fill="currentColor" fill-opacity="0.45"/>
      <rect x="34" y="48" width="122" height="44" stroke="var(--accent)" stroke-width="1.4"/>
      <rect x="166" y="48" width="80" height="70" stroke="currentColor" stroke-opacity="0.65" stroke-width="1.2"/>
      <line x1="34" y1="104" x2="140" y2="104" stroke="currentColor" stroke-opacity="0.5" stroke-width="1.4"/>
      <line x1="34" y1="114" x2="112" y2="114" stroke="var(--accent)" stroke-width="1.5"/>
    `,
    boxing: `
      <circle cx="140" cy="75" r="46" stroke="currentColor" stroke-opacity="0.35" stroke-width="4"/>
      <circle cx="140" cy="75" r="46" stroke="var(--accent-mark)" stroke-width="4" stroke-dasharray="210 80" transform="rotate(-90 140 75)"/>
      <text x="140" y="72" text-anchor="middle" fill="currentColor" font-family="IBM Plex Mono, monospace" font-size="16" font-weight="600">03:00</text>
      <text x="140" y="88" text-anchor="middle" fill="var(--accent)" font-family="IBM Plex Mono, monospace" font-size="8">RAUNT 1 / 3</text>
      <line x1="48" y1="75" x2="80" y2="75" stroke="currentColor" stroke-opacity="0.3" stroke-dasharray="3 3"/>
      <line x1="200" y1="75" x2="232" y2="75" stroke="currentColor" stroke-opacity="0.3" stroke-dasharray="3 3"/>
    `,
    "c-terminal": `
      <rect x="26" y="18" width="228" height="114" stroke="currentColor" stroke-width="1.5"/>
      <line x1="26" y1="36" x2="254" y2="36" stroke="currentColor" stroke-width="1.2"/>
      <circle cx="37" cy="27" r="2.2" fill="var(--accent-mark)"/>
      <text x="52" y="30" fill="currentColor" fill-opacity="0.7" font-family="IBM Plex Mono, monospace" font-size="8">main.c — gcc</text>
      <text x="40" y="58" fill="var(--accent)" font-family="IBM Plex Mono, monospace" font-size="9">#include &lt;stdio.h&gt;</text>
      <text x="40" y="76" fill="currentColor" fill-opacity="0.85" font-family="IBM Plex Mono, monospace" font-size="9">int main(void) {</text>
      <text x="54" y="92" fill="currentColor" fill-opacity="0.65" font-family="IBM Plex Mono, monospace" font-size="9">menu_calistir();</text>
      <text x="54" y="108" fill="var(--accent-mark)" font-family="IBM Plex Mono, monospace" font-size="9">return 0;</text>
      <text x="40" y="122" fill="currentColor" fill-opacity="0.85" font-family="IBM Plex Mono, monospace" font-size="9">}</text>
    `,
    scoreboard: `
      <rect x="20" y="20" width="240" height="110" stroke="currentColor" stroke-width="1.5"/>
      <line x1="140" y1="20" x2="140" y2="130" stroke="currentColor" stroke-opacity="0.35" stroke-dasharray="4 3"/>
      <rect x="34" y="34" width="92" height="18" stroke="var(--accent)" stroke-width="1.2"/>
      <rect x="154" y="34" width="92" height="18" stroke="var(--accent)" stroke-width="1.2"/>
      <text x="80" y="90" text-anchor="middle" fill="currentColor" font-family="IBM Plex Mono, monospace" font-size="30" font-weight="700">25</text>
      <text x="200" y="90" text-anchor="middle" fill="var(--accent-mark)" font-family="IBM Plex Mono, monospace" font-size="30" font-weight="700">23</text>
      <text x="140" y="118" text-anchor="middle" fill="var(--accent)" font-family="IBM Plex Mono, monospace" font-size="8">SET 2 - 1</text>
    `,
    reflex: `
      <rect x="82" y="18" width="34" height="34" stroke="currentColor" stroke-opacity="0.45"/>
      <rect x="123" y="18" width="34" height="34" stroke="currentColor" stroke-opacity="0.45"/>
      <rect x="164" y="18" width="34" height="34" stroke="currentColor" stroke-opacity="0.45"/>
      <rect x="82" y="58" width="34" height="34" stroke="currentColor" stroke-opacity="0.45"/>
      <rect x="123" y="58" width="34" height="34" fill="var(--accent-mark)" fill-opacity="0.3" stroke="var(--accent-mark)" stroke-width="2"/>
      <text x="140" y="79" text-anchor="middle" fill="var(--accent-mark)" font-family="IBM Plex Mono, monospace" font-size="9" font-weight="700">HIT</text>
      <rect x="164" y="58" width="34" height="34" stroke="currentColor" stroke-opacity="0.45"/>
      <rect x="82" y="98" width="34" height="34" stroke="currentColor" stroke-opacity="0.45"/>
      <rect x="123" y="98" width="34" height="34" stroke="currentColor" stroke-opacity="0.45"/>
      <rect x="164" y="98" width="34" height="34" stroke="currentColor" stroke-opacity="0.45"/>
    `,
    xox: `
      <line x1="120" y1="22" x2="120" y2="128" stroke="currentColor" stroke-opacity="0.55" stroke-width="1.5"/>
      <line x1="160" y1="22" x2="160" y2="128" stroke="currentColor" stroke-opacity="0.55" stroke-width="1.5"/>
      <line x1="80" y1="57" x2="200" y2="57" stroke="currentColor" stroke-opacity="0.55" stroke-width="1.5"/>
      <line x1="80" y1="93" x2="200" y2="93" stroke="currentColor" stroke-opacity="0.55" stroke-width="1.5"/>
      <path d="M90 30L110 50M110 30L90 50" stroke="var(--accent)" stroke-width="2.5"/>
      <path d="M130 65L150 85M150 65L130 85" stroke="var(--accent)" stroke-width="2.5"/>
      <path d="M170 100L190 120M190 100L170 120" stroke="var(--accent)" stroke-width="2.5"/>
      <circle cx="180" cy="40" r="10" stroke="var(--accent-mark)" stroke-width="2.5"/>
      <circle cx="100" cy="110" r="10" stroke="var(--accent-mark)" stroke-width="2.5"/>
    `,
    calculator: `
      <rect x="78" y="14" width="124" height="122" stroke="currentColor" stroke-width="1.5"/>
      <rect x="90" y="26" width="100" height="24" stroke="var(--accent)" stroke-width="1.4"/>
      <line x1="150" y1="38" x2="180" y2="38" stroke="var(--accent-mark)" stroke-width="1.6"/>
      <rect x="90" y="60" width="28" height="16" stroke="currentColor" stroke-opacity="0.6"/>
      <rect x="126" y="60" width="28" height="16" stroke="currentColor" stroke-opacity="0.6"/>
      <rect x="162" y="60" width="28" height="16" stroke="currentColor" stroke-opacity="0.6"/>
      <rect x="90" y="84" width="28" height="16" stroke="currentColor" stroke-opacity="0.6"/>
      <rect x="126" y="84" width="28" height="16" stroke="currentColor" stroke-opacity="0.6"/>
      <rect x="162" y="84" width="28" height="16" stroke="currentColor" stroke-opacity="0.6"/>
      <rect x="90" y="108" width="64" height="16" stroke="currentColor" stroke-opacity="0.6"/>
      <rect x="162" y="108" width="28" height="16" stroke="var(--accent)" stroke-width="1.4"/>
    `
  };

  return `
    <svg viewBox="0 0 280 150" fill="none" aria-hidden="true">
      <rect x="6" y="6" width="268" height="138" stroke="currentColor" stroke-opacity="0.22" stroke-dasharray="3 3"/>
      ${drawings[type] || drawings.portfolio}
    </svg>
  `;
}

/* 3. ORTAK YARDIMCILAR & DURUM
   -------------------------------------------------------------------------- */
const state = {
  filter: "all",
  view: "grid",
  lastFocusedElement: null
};

const STORAGE_THEME_KEY = "bto125-pafta-theme-v2";

function safeGetStorage(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeSetStorage(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* file:// veya gizli modda depolama kapalıysa sessizce geç */
  }
}

async function copyTextSafe(text) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      /* yedek yönteme geç */
    }
  }
  const temp = document.createElement("textarea");
  temp.value = text;
  temp.setAttribute("readonly", "");
  temp.style.position = "fixed";
  temp.style.opacity = "0";
  document.body.appendChild(temp);
  temp.select();
  const ok = document.execCommand("copy");
  document.body.removeChild(temp);
  return ok;
}

/* 3A. İNTERAKTİF TEKNİK AĞ ARKA PLANI (HTML5 Canvas)
   -------------------------------------------------------------------------- */
function initBackgroundCanvas() {
  const canvas = document.getElementById("bg-canvas");
  if (!canvas || !canvas.getContext) return;
  const ctx = canvas.getContext("2d");
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let width = 0;
  let height = 0;
  let nodes = [];
  const pointer = { x: null, y: null };
  const LINK_DIST = 138;
  const POINTER_DIST = 175;

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = Math.min(62, Math.max(24, Math.floor((width * height) / 22000)));
    nodes = Array.from({ length: count }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.38,
      vy: (Math.random() - 0.5) * 0.38,
      r: idx % 7 === 0 ? 2.4 : 1.5,
      accent: idx % 7 === 0
    }));
  };

  window.addEventListener("resize", resize, { passive: true });
  window.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse") return;
    pointer.x = event.clientX;
    pointer.y = event.clientY;
  }, { passive: true });
  window.addEventListener("pointerleave", () => {
    pointer.x = null;
    pointer.y = null;
  });

  const drawFrame = () => {
    const isLight = document.documentElement.getAttribute("data-theme") === "light";
    const lineRgb = isLight ? "20, 74, 155" : "116, 192, 252";
    const markRgb = isLight ? "200, 66, 43" : "244, 162, 97";

    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < nodes.length; i += 1) {
      const a = nodes[i];
      if (!prefersReduced) {
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < 0 || a.x > width) a.vx *= -1;
        if (a.y < 0 || a.y > height) a.vy *= -1;
      }

      // Diğer düğümlerle bağlantı çizgileri
      for (let j = i + 1; j < nodes.length; j += 1) {
        const b = nodes[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dist = Math.hypot(dx, dy);
        if (dist < LINK_DIST) {
          const alpha = (1 - dist / LINK_DIST) * (isLight ? 0.16 : 0.2);
          ctx.strokeStyle = `rgba(${lineRgb}, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      // Fareye yakın düğümlerle ince etkileşim çizgisi
      if (pointer.x !== null && pointer.y !== null) {
        const md = Math.hypot(a.x - pointer.x, a.y - pointer.y);
        if (md < POINTER_DIST) {
          const alpha = (1 - md / POINTER_DIST) * (isLight ? 0.3 : 0.42);
          ctx.strokeStyle = `rgba(${markRgb}, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.stroke();
        }
      }

      ctx.fillStyle = a.accent
        ? `rgba(${markRgb}, ${isLight ? 0.65 : 0.82})`
        : `rgba(${lineRgb}, ${isLight ? 0.38 : 0.5})`;
      ctx.beginPath();
      ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
      ctx.fill();
    }

    if (!prefersReduced) requestAnimationFrame(drawFrame);
  };

  resize();
  drawFrame();
}

/* 3C. HERO SÜRÜKLENEBİLİR 3D PORTFOLYO KÜPÜ & KART 3D EĞİLME
   -------------------------------------------------------------------------- */
function initInteractive3D() {
  const stage = document.getElementById("hero-3d-stage");
  const cube = document.getElementById("hero-3d-cube");
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (stage && cube) {
    let rotX = -18;
    let rotY = -32;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;

    const applyCube = () => {
      cube.style.transform = `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
    };

    stage.addEventListener("pointerdown", (event) => {
      dragging = true;
      lastX = event.clientX;
      lastY = event.clientY;
      stage.classList.add("is-dragging");
      stage.setPointerCapture(event.pointerId);
    });

    stage.addEventListener("pointermove", (event) => {
      if (!dragging) return;
      const dx = event.clientX - lastX;
      const dy = event.clientY - lastY;
      lastX = event.clientX;
      lastY = event.clientY;
      rotY += dx * 0.65;
      rotX = Math.max(-85, Math.min(85, rotX - dy * 0.55));
      applyCube();
    });

    const endDrag = () => {
      dragging = false;
      stage.classList.remove("is-dragging");
    };

    stage.addEventListener("pointerup", endDrag);
    stage.addEventListener("pointercancel", endDrag);

    const spinIdle = () => {
      if (!dragging && !prefersReduced) {
        rotY += 0.28;
        applyCube();
      }
      if (!prefersReduced) requestAnimationFrame(spinIdle);
    };

    applyCube();
    if (!prefersReduced) requestAnimationFrame(spinIdle);
  }

  // Kartlara fare konumuna göre hafif 3D eğilme ve ışık yansıması ekle
  if (!prefersReduced) {
    const attachTilt = (el) => {
      if (el.dataset.tiltBound === "1") return;
      el.dataset.tiltBound = "1";
      el.classList.add("tilt-card");

      el.addEventListener("pointermove", (event) => {
        if (event.pointerType !== "mouse") return;
        const rect = el.getBoundingClientRect();
        const px = (event.clientX - rect.left) / rect.width;
        const py = (event.clientY - rect.top) / rect.height;
        const tiltY = (px - 0.5) * 7;
        const tiltX = (0.5 - py) * 7;

        el.style.setProperty("--glare-x", `${(px * 100).toFixed(1)}%`);
        el.style.setProperty("--glare-y", `${(py * 100).toFixed(1)}%`);
        el.style.transform = `perspective(900px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg) translateY(-3px)`;
      });

      el.addEventListener("pointerleave", () => {
        el.style.transform = "";
      });
    };

    document.querySelectorAll(".hobby-card, .award-stamp, .project-card").forEach(attachTilt);
    window.attachTiltToCards = () => {
      document.querySelectorAll(".project-card").forEach(attachTilt);
    };
  }
}

/* 3B. 3 BOYUTLU GİRİŞ ANİMASYONU (Saf CSS 3D + JS Zamanlayıcı)
   -------------------------------------------------------------------------- */
function initIntro3D() {
  const overlay = document.getElementById("intro-3d");
  const fillEl = document.getElementById("intro-fill");
  const pctEl = document.getElementById("intro-pct");
  const statusEl = document.getElementById("intro-status");
  const skipBtn = document.getElementById("intro-skip");
  const replayBtn = document.getElementById("replay-intro-btn");

  if (!overlay) return;

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const DURATION_MS = 2300;
  let rafId = null;
  let finishTimer = null;
  let isPlaying = false;

  const finishIntro = () => {
    if (!isPlaying) return;
    isPlaying = false;

    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    if (finishTimer) {
      clearTimeout(finishTimer);
      finishTimer = null;
    }

    overlay.classList.add("is-leaving");
    overlay.setAttribute("aria-hidden", "true");
    document.body.classList.remove("intro-active");
    document.body.classList.add("hero-entering");

    setTimeout(() => {
      overlay.hidden = true;
      overlay.classList.remove("is-leaving");
    }, 660);

    setTimeout(() => {
      document.body.classList.remove("hero-entering");
    }, 900);
  };

  const playIntro = () => {
    if (prefersReduced) {
      overlay.hidden = true;
      overlay.setAttribute("aria-hidden", "true");
      document.body.classList.remove("intro-active");
      return;
    }

    if (rafId) cancelAnimationFrame(rafId);
    if (finishTimer) clearTimeout(finishTimer);

    isPlaying = true;
    overlay.hidden = false;
    overlay.classList.remove("is-leaving");
    overlay.setAttribute("aria-hidden", "false");
    document.body.classList.add("intro-active");

    const startTime = performance.now();

    const step = (now) => {
      if (!isPlaying) return;
      const elapsed = now - startTime;
      const rawProgress = Math.min(1, elapsed / DURATION_MS);
      const eased = 1 - Math.pow(1 - rawProgress, 3);
      const pct = Math.round(eased * 100);

      if (fillEl) fillEl.style.width = `${pct}%`;
      if (pctEl) pctEl.textContent = `${String(pct).padStart(3, "0")}%`;

      if (statusEl) {
        if (pct < 38) {
          statusEl.textContent = ui("intro1");
        } else if (pct < 78) {
          statusEl.textContent = ui("intro2");
        } else {
          statusEl.textContent = ui("intro3");
        }
      }

      if (rawProgress < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        finishTimer = setTimeout(finishIntro, 180);
      }
    };

    rafId = requestAnimationFrame(step);
  };

  if (skipBtn) {
    skipBtn.addEventListener("click", finishIntro);
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && isPlaying) {
      finishIntro();
    }
  });

  if (replayBtn) {
    replayBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "auto" });
      playIntro();
    });
  }

  playIntro();
}

/* 4. TEMA YÖNETİMİ (Varsayılan: Siyanotip + Dairesel View Transition)
   -------------------------------------------------------------------------- */
function applyTheme(theme) {
  const html = document.documentElement;
  const label = document.getElementById("theme-label");
  const btn = document.getElementById("theme-toggle");
  const metaTheme = document.querySelector('meta[name="theme-color"]');

  html.setAttribute("data-theme", theme);

  if (theme === "dark") {
    if (label) label.textContent = ui("themeToLight");
    if (btn) btn.setAttribute("aria-label", ui("themeToLightAria"));
    if (metaTheme) metaTheme.setAttribute("content", "#050608");
  } else {
    if (label) label.textContent = ui("themeToDark");
    if (btn) btn.setAttribute("aria-label", ui("themeToDarkAria"));
    if (metaTheme) metaTheme.setAttribute("content", "#F2F6FB");
  }
}

function initTheme() {
  const saved = safeGetStorage(STORAGE_THEME_KEY);
  const initialTheme = saved === "light" || saved === "dark" ? saved : "dark";
  applyTheme(initialTheme);

  const toggleBtn = document.getElementById("theme-toggle");
  if (!toggleBtn) return;

  toggleBtn.addEventListener("click", (event) => {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!document.startViewTransition || prefersReduced) {
      applyTheme(next);
      safeSetStorage(STORAGE_THEME_KEY, next);
      return;
    }

    const x = event.clientX || window.innerWidth - 40;
    const y = event.clientY || 34;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const transition = document.startViewTransition(() => {
      applyTheme(next);
      safeSetStorage(STORAGE_THEME_KEY, next);
    });

    transition.ready.then(() => {
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${endRadius}px at ${x}px ${y}px)`
          ]
        },
        {
          duration: 420,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          pseudoElement: "::view-transition-new(root)"
        }
      );
    }).catch(() => {});
  });
}

/* 5. MOBİL MENÜ & AKTİF NAVİGASYON
   -------------------------------------------------------------------------- */
function initNavigation() {
  const menuBtn = document.getElementById("menu-toggle");
  const nav = document.getElementById("main-nav");
  const navLinks = document.querySelectorAll(".nav-link");

  if (menuBtn && nav) {
    const closeMenu = () => {
      nav.classList.remove("is-open");
      menuBtn.setAttribute("aria-expanded", "false");
      menuBtn.setAttribute("aria-label", "Menüyü aç");
    };

    menuBtn.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", String(isOpen));
      menuBtn.setAttribute("aria-label", isOpen ? "Menüyü kapat" : "Menüyü aç");
    });

    navLinks.forEach((link) => link.addEventListener("click", closeMenu));

    document.addEventListener("click", (event) => {
      if (!nav.classList.contains("is-open")) return;
      if (!nav.contains(event.target) && !menuBtn.contains(event.target)) {
        closeMenu();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        closeMenu();
        menuBtn.focus();
      }
    });
  }

  const sections = document.querySelectorAll("main section[id]");
  if ("IntersectionObserver" in window && sections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
          });
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );
    sections.forEach((section) => observer.observe(section));
  }
}

/* 6. OKUMA İLERLEME ÇİZGİSİ, CROSSHAIR & İMLEÇ KOORDİNATI
   -------------------------------------------------------------------------- */
function initScrollAndTelemetry() {
  const progressBar = document.getElementById("scroll-progress-bar");
  const updateProgress = () => {
    if (!progressBar) return;
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
    progressBar.style.width = `${ratio.toFixed(1)}%`;
  };

  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();

  const hero = document.getElementById("hero-frame");
  const coordsEl = document.getElementById("cursor-coords");
  const crossX = document.getElementById("crosshair-x");
  const crossY = document.getElementById("crosshair-y");

  if (hero) {
    hero.addEventListener("pointermove", (event) => {
      if (event.pointerType !== "mouse") return;
      const rect = hero.getBoundingClientRect();
      const x = Math.max(0, Math.round(event.clientX - rect.left));
      const y = Math.max(0, Math.round(event.clientY - rect.top));

      if (crossX) crossX.style.setProperty("--ch-y", `${y}px`);
      if (crossY) crossY.style.setProperty("--ch-x", `${x}px`);

      if (coordsEl) {
        const pad = (n) => String(n).padStart(3, "0");
        coordsEl.innerHTML = `<strong>${ui("coordsLabel")}</strong> X ${pad(x)} &middot; Y ${pad(y)}`;
      }
    });
  }
}

/* 7. GÖRÜNÜR OLUNCA ANİMASYON (Reveal + Yetkinlik Çubukları)
   -------------------------------------------------------------------------- */
function initRevealAnimations() {
  const reveals = document.querySelectorAll(".reveal");
  const bars = document.querySelectorAll(".spec-bar__fill");
  const fillBar = (bar) => {
    bar.style.width = `${bar.getAttribute("data-level") || "0"}%`;
  };

  if (!("IntersectionObserver" in window)) {
    reveals.forEach((el) => el.classList.add("is-visible"));
    bars.forEach(fillBar);
    return;
  }

  const revealObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        entry.target.querySelectorAll(".spec-bar__fill").forEach(fillBar);
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.12 }
  );

  reveals.forEach((el) => revealObserver.observe(el));
}

/* 8. PROJELER: LİSTELEME, FİLTRELEME, GÖRÜNÜM GEÇİŞİ & MODAL
   -------------------------------------------------------------------------- */
function renderProjects() {
  const container = document.getElementById("projects-container");
  const countEl = document.getElementById("result-count");
  if (!container) return;

  const filtered = state.filter === "all"
    ? PROJECTS
    : PROJECTS.filter((project) => project.category === state.filter);

  container.classList.toggle("is-grid", state.view === "grid");
  container.classList.toggle("is-list", state.view === "list");

  if (countEl) {
    countEl.textContent = ui("records", filtered.length, PROJECTS.length);
  }

  container.innerHTML = filtered
    .map((raw) => {
      const project = localizeProject(raw);
      return `
      <article class="project-card" data-project-id="${project.id}" tabindex="0" role="button" aria-label="${ui("ariaOpenProject", project.title)}">
        <div class="project-card__thumb">
          <span class="project-card__badge" aria-hidden="true">${ui("sectionBadge")}</span>
          ${createBlueprintSvg(project.blueprintType)}
        </div>
        <div class="project-card__body">
          <div class="project-card__meta">
            <span>${project.code} &middot; ${project.categoryLabel}</span>
            <span class="project-card__year">${project.year}</span>
          </div>
          <h3 class="project-card__title">${project.title}</h3>
          <p class="project-card__desc">${project.shortDesc}</p>
          <div class="project-card__foot">
            <div class="project-card__tags">
              ${project.tags.slice(0, 3).map((tag) => `<span class="mini-tag">${tag}</span>`).join("")}
            </div>
            <span class="project-card__action">${ui("detail")}</span>
          </div>
        </div>
      </article>
    `;
    })
    .join("");

  container.querySelectorAll(".project-card").forEach((card) => {
    const open = () => openProjectModal(card.dataset.projectId, card);
    card.addEventListener("click", open);
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        open();
      }
    });
  });

  if (typeof window.attachTiltToCards === "function") {
    window.attachTiltToCards();
  }
}

function openProjectModal(projectId, triggerEl) {
  const rawProject = PROJECTS.find((item) => item.id === projectId);
  const modal = document.getElementById("project-modal");
  if (!rawProject || !modal) return;
  const project = localizeProject(rawProject);

  state.lastFocusedElement = triggerEl || document.activeElement;

  document.getElementById("modal-code").textContent = `${project.code} · ${project.categoryLabel} · ${project.year}`;
  document.getElementById("modal-title").textContent = project.title;
  document.getElementById("modal-visual").innerHTML = createBlueprintSvg(project.blueprintType);
  document.getElementById("modal-summary").textContent = project.summary;
  document.getElementById("modal-points").innerHTML = project.points.map((point) => `<li>${point}</li>`).join("");
  document.getElementById("modal-tags").innerHTML = project.tags.map((tag) => `<span class="tag">${tag}</span>`).join("");

  const noteEl = document.getElementById("modal-note");
  const repoEl = document.getElementById("modal-repo");
  const demoEl = document.getElementById("modal-demo");

  if (noteEl) {
    noteEl.textContent = project.noteText || "";
    noteEl.hidden = !project.noteText;
  }

  if (project.repoUrl) {
    repoEl.href = project.repoUrl;
    repoEl.hidden = false;
  } else {
    repoEl.hidden = true;
  }

  if (project.demoUrl) {
    const isInternal = project.demoUrl.startsWith("#");
    demoEl.href = project.demoUrl;
    demoEl.textContent = project.demoLabel || ui("demoDefault");
    demoEl.target = isInternal ? "_self" : "_blank";
    demoEl.rel = isInternal ? "" : "noopener noreferrer";
    demoEl.onclick = isInternal ? () => closeProjectModal() : null;
    demoEl.hidden = false;
  } else {
    demoEl.hidden = true;
  }

  modal.hidden = false;
  document.body.classList.add("modal-open");
  document.getElementById("modal-close").focus();
}

function closeProjectModal() {
  const modal = document.getElementById("project-modal");
  if (!modal || modal.hidden) return;

  modal.hidden = true;
  document.body.classList.remove("modal-open");

  if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === "function") {
    state.lastFocusedElement.focus();
  }
}

function initProjects() {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const viewButtons = document.querySelectorAll(".view-btn");
  const modal = document.getElementById("project-modal");
  const closeBtn = document.getElementById("modal-close");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.filter = btn.dataset.filter;
      filterButtons.forEach((item) => {
        const active = item === btn;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      renderProjects();
    });
  });

  viewButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.view = btn.dataset.view;
      viewButtons.forEach((item) => {
        const active = item === btn;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      renderProjects();
    });
  });

  if (closeBtn) closeBtn.addEventListener("click", closeProjectModal);
  if (modal) {
    modal.addEventListener("click", (event) => {
      if (event.target === modal) closeProjectModal();
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeProjectModal();
  });

  renderProjects();
}

/* 9. LAB-01: BOKS RAUNT ZAMANLAYICISI (Web Audio Gong + SVG Halka)
   -------------------------------------------------------------------------- */
function initBoxingTimer() {
  const card = document.getElementById("boks-timer-card");
  const clockEl = document.getElementById("timer-clock");
  const phaseEl = document.getElementById("timer-phase");
  const roundEl = document.getElementById("timer-round");
  const ringEl = document.getElementById("timer-ring");
  const startBtn = document.getElementById("timer-start-btn");
  const skipBtn = document.getElementById("timer-skip-btn");
  const resetBtn = document.getElementById("timer-reset-btn");
  const soundBtn = document.getElementById("timer-sound-btn");
  const totalEl = document.getElementById("rounds-total");
  const decBtn = document.getElementById("rounds-dec");
  const incBtn = document.getElementById("rounds-inc");
  const presetBtns = document.querySelectorAll(".preset-btn");

  if (!card || !clockEl || !ringEl || !startBtn) return;

  const CIRCUMFERENCE = 2 * Math.PI * 78;
  ringEl.style.strokeDasharray = String(CIRCUMFERENCE.toFixed(2));

  let workSec = 180;
  let restSec = 60;
  let totalRounds = 3;
  let currentRound = 1;
  let phase = "work"; // "work" | "rest" | "done"
  let remaining = workSec;
  let intervalId = null;
  let soundOn = true;

  const formatTime = (sec) => {
    const m = Math.floor(Math.max(0, sec) / 60);
    const s = Math.max(0, sec) % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  };

  // Harici ses dosyası gerektirmeyen sade boks zili/bip üretici
  const playBell = (freq = 660, count = 1) => {
    if (!soundOn) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    try {
      const ctx = new AudioCtx();
      for (let i = 0; i < count; i += 1) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const startAt = ctx.currentTime + i * 0.24;
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, startAt);
        gain.gain.setValueAtTime(0.001, startAt);
        gain.gain.exponentialRampToValueAtTime(0.18, startAt + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, startAt + 0.21);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(startAt);
        osc.stop(startAt + 0.22);
      }
      setTimeout(() => ctx.close().catch(() => {}), count * 300 + 200);
    } catch {
      /* tarayıcı otomatik sesi engellerse konsol hatası üretme */
    }
  };

  const render = () => {
    const phaseTotal = phase === "rest" ? restSec : workSec;
    const ratio = phase === "done" ? 0 : phaseTotal > 0 ? remaining / phaseTotal : 0;
    ringEl.style.strokeDashoffset = String((CIRCUMFERENCE * (1 - ratio)).toFixed(2));
    clockEl.textContent = formatTime(remaining);
    totalEl.textContent = String(totalRounds);
    roundEl.textContent = ui("roundText", Math.min(currentRound, totalRounds), totalRounds);
    soundBtn.textContent = soundOn ? ui("soundOn") : ui("soundOff");

    card.classList.toggle("is-rest", phase === "rest");
    card.classList.toggle("is-done", phase === "done");

    if (phase === "done") {
      phaseEl.textContent = ui("phaseDone");
      startBtn.textContent = ui("btnRestart");
    } else if (intervalId) {
      phaseEl.textContent = phase === "rest" ? ui("phaseRest") : ui("phaseWork");
      startBtn.textContent = ui("btnPause");
    } else {
      phaseEl.textContent = phase === "rest"
        ? ui("phaseRestReady")
        : remaining === workSec && currentRound === 1 ? ui("phaseReady") : ui("phasePaused");
      startBtn.textContent = ui("btnStart");
    }
  };

  const stop = () => {
    if (intervalId) {
      clearInterval(intervalId);
      intervalId = null;
    }
  };

  const advancePhase = () => {
    if (phase === "work") {
      if (currentRound >= totalRounds) {
        stop();
        phase = "done";
        remaining = 0;
        playBell(520, 3);
      } else {
        phase = "rest";
        remaining = restSec;
        playBell(420, 2);
      }
    } else if (phase === "rest") {
      currentRound += 1;
      phase = "work";
      remaining = workSec;
      playBell(720, 1);
    }
    render();
  };

  const tick = () => {
    if (remaining > 1) {
      remaining -= 1;
      render();
    } else {
      advancePhase();
    }
  };

  const reset = () => {
    stop();
    phase = "work";
    currentRound = 1;
    remaining = workSec;
    render();
  };

  startBtn.addEventListener("click", () => {
    if (phase === "done") {
      reset();
    }
    if (intervalId) {
      stop();
    } else {
      if (remaining === workSec && phase === "work") playBell(720, 1);
      intervalId = setInterval(tick, 1000);
    }
    render();
  });

  skipBtn.addEventListener("click", () => {
    if (phase !== "done") advancePhase();
  });

  resetBtn.addEventListener("click", reset);

  soundBtn.addEventListener("click", () => {
    soundOn = !soundOn;
    soundBtn.setAttribute("aria-pressed", String(soundOn));
    soundBtn.textContent = soundOn ? ui("soundOn") : ui("soundOff");
  });

  document.addEventListener("languagechange", render);

  presetBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      workSec = Number(btn.dataset.work);
      restSec = Number(btn.dataset.rest);
      presetBtns.forEach((item) => item.classList.toggle("is-active", item === btn));
      reset();
    });
  });

  decBtn.addEventListener("click", () => {
    totalRounds = Math.max(1, totalRounds - 1);
    if (currentRound > totalRounds) reset();
    render();
  });

  incBtn.addEventListener("click", () => {
    totalRounds = Math.min(12, totalRounds + 1);
    render();
  });

  render();
}

/* 9B. OYUN 1: BOKS REFLEKS TESTİ
   -------------------------------------------------------------------------- */
function initReflexGame() {
  const grid = document.getElementById("reflex-grid");
  const startBtn = document.getElementById("reflex-start-btn");
  const timeEl = document.getElementById("reflex-time");
  const scoreEl = document.getElementById("reflex-score");
  const avgEl = document.getElementById("reflex-avg");
  const bestEl = document.getElementById("reflex-best");
  const statusEl = document.getElementById("reflex-status");

  if (!grid || !startBtn) return;

  const BEST_KEY = "bto125-reflex-best";
  const GAME_SEC = 20;
  const cells = Array.from(grid.querySelectorAll(".reflex-cell"));

  let score = 0;
  let remaining = GAME_SEC;
  let activeIdx = -1;
  let targetShownAt = 0;
  let reactions = [];
  let timerId = null;
  let running = false;
  let best = Number(safeGetStorage(BEST_KEY) || "0");

  const clearTargets = () => {
    cells.forEach((cell) => cell.classList.remove("is-target"));
    activeIdx = -1;
  };

  const showNextTarget = () => {
    clearTargets();
    let next = Math.floor(Math.random() * cells.length);
    if (cells.length > 1 && next === activeIdx) next = (next + 1) % cells.length;
    activeIdx = next;
    targetShownAt = performance.now();
    cells[activeIdx].classList.add("is-target");
  };

  const updateHud = () => {
    timeEl.textContent = `${remaining}s`;
    scoreEl.textContent = String(score);
    bestEl.textContent = ui("reflexBest", best);
    if (reactions.length > 0) {
      const avg = Math.round(reactions.reduce((sum, v) => sum + v, 0) / reactions.length);
      avgEl.textContent = `${avg}ms`;
    } else {
      avgEl.textContent = "—";
    }
    startBtn.textContent = running ? ui("reflexStop") : ui("btnStart");
  };

  const endGame = (manual = false) => {
    running = false;
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
    clearTargets();
    if (!manual && score > best) {
      best = score;
      safeSetStorage(BEST_KEY, String(best));
      statusEl.textContent = ui("reflexNewBest", score);
    } else if (!manual) {
      statusEl.textContent = ui("reflexDone", score);
    } else {
      statusEl.textContent = ui("reflexReady");
    }
    updateHud();
  };

  const startGame = () => {
    score = 0;
    remaining = GAME_SEC;
    reactions = [];
    running = true;
    statusEl.textContent = ui("reflexGo");
    showNextTarget();
    updateHud();

    timerId = setInterval(() => {
      remaining -= 1;
      updateHud();
      if (remaining <= 0) endGame(false);
    }, 1000);
  };

  startBtn.addEventListener("click", () => {
    if (running) endGame(true);
    else startGame();
  });

  cells.forEach((cell, idx) => {
    cell.addEventListener("click", () => {
      if (!running) return;
      if (idx === activeIdx) {
        const dt = Math.round(performance.now() - targetShownAt);
        reactions.push(dt);
        score += 1;
        cell.classList.add("is-hit");
        setTimeout(() => cell.classList.remove("is-hit"), 120);
        showNextTarget();
        updateHud();
      } else {
        cell.classList.add("is-miss");
        setTimeout(() => cell.classList.remove("is-miss"), 160);
      }
    });
  });

  document.addEventListener("languagechange", () => {
    if (!running) statusEl.textContent = ui("reflexReady");
    updateHud();
  });

  statusEl.textContent = ui("reflexReady");
  updateHud();
}

/* 9C. OYUN 2: XOX / TIC-TAC-TOE (AI veya 2 Kişilik)
   -------------------------------------------------------------------------- */
function initXoxGame() {
  const grid = document.getElementById("xox-grid");
  const turnEl = document.getElementById("xox-turn");
  const restartBtn = document.getElementById("xox-restart-btn");
  const resetScoresBtn = document.getElementById("xox-reset-scores-btn");
  const scoreXEl = document.getElementById("xox-score-x");
  const scoreDEl = document.getElementById("xox-score-d");
  const scoreOEl = document.getElementById("xox-score-o");
  const modeBtns = document.querySelectorAll(".xox-mode-btn");

  if (!grid || !turnEl || !restartBtn) return;

  const cells = Array.from(grid.querySelectorAll(".xox-cell"));
  const WIN_LINES = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
  ];

  let board = Array(9).fill("");
  let turn = "X";
  let mode = "ai"; // "ai" | "pvp"
  let over = false;
  let winLine = [];
  let scores = { X: 0, D: 0, O: 0 };
  let aiTimer = null;

  const findWinner = (b) => {
    for (const line of WIN_LINES) {
      const [a, c, d] = line;
      if (b[a] && b[a] === b[c] && b[a] === b[d]) {
        return { player: b[a], line };
      }
    }
    return b.every(Boolean) ? { player: "D", line: [] } : null;
  };

  const pickAiMove = () => {
    const empty = board.map((v, i) => (v === "" ? i : -1)).filter((i) => i !== -1);
    if (empty.length === 0) return -1;

    // 1) Kazanma hamlesi
    for (const i of empty) {
      board[i] = "O";
      const win = findWinner(board);
      board[i] = "";
      if (win && win.player === "O") return i;
    }
    // 2) Engelleme hamlesi
    for (const i of empty) {
      board[i] = "X";
      const win = findWinner(board);
      board[i] = "";
      if (win && win.player === "X") return i;
    }
    // 3) Orta kare boşsa (eğlenceli/adil olması için %75 al)
    if (board[4] === "" && Math.random() < 0.75) return 4;
    // 4) Rastgele boş kare
    return empty[Math.floor(Math.random() * empty.length)];
  };

  const render = () => {
    cells.forEach((cell, idx) => {
      const val = board[idx];
      cell.textContent = val;
      cell.classList.toggle("is-x", val === "X");
      cell.classList.toggle("is-o", val === "O");
      cell.classList.toggle("is-win", winLine.includes(idx));
      cell.disabled = over || val !== "";
    });

    scoreXEl.textContent = String(scores.X);
    scoreDEl.textContent = String(scores.D);
    scoreOEl.textContent = String(scores.O);

    const res = findWinner(board);
    if (res) {
      if (res.player === "D") turnEl.textContent = ui("xoxDrawMsg");
      else turnEl.textContent = ui("xoxWinMsg", res.player);
    } else {
      turnEl.textContent = ui("xoxTurn", turn);
    }
  };

  const makeMove = (idx) => {
    if (over || board[idx] !== "") return;
    board[idx] = turn;
    const res = findWinner(board);
    if (res) {
      over = true;
      winLine = res.line;
      scores[res.player] += 1;
    } else {
      turn = turn === "X" ? "O" : "X";
    }
    render();
  };

  const restart = () => {
    if (aiTimer) {
      clearTimeout(aiTimer);
      aiTimer = null;
    }
    board = Array(9).fill("");
    turn = "X";
    over = false;
    winLine = [];
    render();
  };

  cells.forEach((cell, idx) => {
    cell.addEventListener("click", () => {
      if (over || board[idx] !== "") return;
      if (mode === "ai" && turn === "O") return;
      makeMove(idx);
      if (mode === "ai" && !over && turn === "O") {
        aiTimer = setTimeout(() => {
          const move = pickAiMove();
          if (move !== -1) makeMove(move);
        }, 280);
      }
    });
  });

  modeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      mode = btn.dataset.mode;
      modeBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      restart();
    });
  });

  restartBtn.addEventListener("click", restart);
  resetScoresBtn.addEventListener("click", () => {
    scores = { X: 0, D: 0, O: 0 };
    restart();
  });

  document.addEventListener("languagechange", render);
  render();
}

/* 10. LAB-02: BLUEPRINT px ↔ rem HESAPLAYICI
   -------------------------------------------------------------------------- */
function initUnitCalculator() {
  const baseInput = document.getElementById("calc-base");
  const pxInput = document.getElementById("calc-px");
  const remInput = document.getElementById("calc-rem");
  const outputEl = document.getElementById("calc-css-output");
  const fillEl = document.getElementById("calc-preview-fill");
  const copyBtn = document.getElementById("calc-copy-btn");
  const feedbackEl = document.getElementById("calc-copy-feedback");
  const chipBtns = document.querySelectorAll(".chip-btn");

  if (!baseInput || !pxInput || !remInput || !outputEl) return;

  const roundClean = (value) => Number(value.toFixed(4));

  const updatePreview = (pxVal, remVal) => {
    const safePx = Math.max(0, Number.isFinite(pxVal) ? pxVal : 0);
    const safeRem = Math.max(0, Number.isFinite(remVal) ? remVal : 0);
    outputEl.textContent = `font-size: ${roundClean(safeRem)}rem; /* ${roundClean(safePx)}px */`;
    if (fillEl) {
      const percent = Math.min(100, (safePx / 64) * 100);
      fillEl.style.width = `${percent.toFixed(1)}%`;
    }
    chipBtns.forEach((chip) => {
      chip.classList.toggle("is-active", Number(chip.dataset.px) === roundClean(safePx));
    });
  };

  const getBase = () => {
    const val = parseFloat(baseInput.value);
    return val >= 8 && val <= 32 ? val : 16;
  };

  pxInput.addEventListener("input", () => {
    const px = parseFloat(pxInput.value);
    if (!Number.isFinite(px)) return;
    const rem = roundClean(px / getBase());
    remInput.value = String(rem);
    updatePreview(px, rem);
  });

  remInput.addEventListener("input", () => {
    const rem = parseFloat(remInput.value);
    if (!Number.isFinite(rem)) return;
    const px = roundClean(rem * getBase());
    pxInput.value = String(px);
    updatePreview(px, rem);
  });

  baseInput.addEventListener("input", () => {
    const px = parseFloat(pxInput.value);
    if (!Number.isFinite(px)) return;
    const rem = roundClean(px / getBase());
    remInput.value = String(rem);
    updatePreview(px, rem);
  });

  chipBtns.forEach((chip) => {
    chip.addEventListener("click", () => {
      const px = Number(chip.dataset.px);
      const rem = roundClean(px / getBase());
      pxInput.value = String(px);
      remInput.value = String(rem);
      updatePreview(px, rem);
    });
  });

  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const cssLine = outputEl.textContent.split("/*")[0].trim();
      const copied = await copyTextSafe(cssLine);
      if (feedbackEl) {
        feedbackEl.textContent = copied ? ui("copiedCss", cssLine) : ui("copyShortFail");
        setTimeout(() => {
          feedbackEl.textContent = "";
        }, 2500);
      }
    });
  }

  updatePreview(24, 1.5);
}

/* 10B. LAB-03: HAKEM SKORBOARD & MAÇ PANELİ (Voleybol & Futbol)
   -------------------------------------------------------------------------- */
function initRefereeBoard() {
  const card = document.getElementById("referee-board-card");
  if (!card) return;

  const modeBtns = card.querySelectorAll(".ref-mode-btn");
  const periodBadge = document.getElementById("ref-period-badge");
  const ruleNote = document.getElementById("ref-rule-note");
  const clockGroup = document.getElementById("ref-clock-group");
  const clockEl = document.getElementById("ref-clock");
  const clockToggle = document.getElementById("ref-clock-toggle");
  const clockReset = document.getElementById("ref-clock-reset");
  const endSetBtn = document.getElementById("ref-end-set-btn");
  const resetBtn = document.getElementById("ref-reset-btn");

  const nameA = document.getElementById("ref-name-a");
  const nameB = document.getElementById("ref-name-b");
  const setsAEl = document.getElementById("ref-sets-a");
  const setsBEl = document.getElementById("ref-sets-b");
  const scoreAEl = document.getElementById("ref-score-a");
  const scoreBEl = document.getElementById("ref-score-b");
  const toA = document.getElementById("ref-to-a");
  const toB = document.getElementById("ref-to-b");
  const yA = document.getElementById("ref-y-a");
  const yB = document.getElementById("ref-y-b");
  const rA = document.getElementById("ref-r-a");
  const rB = document.getElementById("ref-r-b");
  const historyEl = document.getElementById("ref-set-history");
  const logEl = document.getElementById("ref-log");

  const data = {
    sport: "volleyball", // "volleyball" | "football"
    scoreA: 0,
    scoreB: 0,
    setsA: 0,
    setsB: 0,
    setNumber: 1,
    toA: 0,
    toB: 0,
    yA: 0,
    yB: 0,
    rA: 0,
    rB: 0,
    setHistory: [],
    logs: [],
    lastBanner: "",
    seconds: 0,
    clockId: null
  };

  const getTeamLabel = (side) => {
    const input = side === "A" ? nameA : nameB;
    return (input && input.value.trim()) || (side === "A" ? ui("refDefA") : ui("refDefB"));
  };

  const formatClock = (sec) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  };

  const addLog = (text) => {
    const stamp = data.sport === "football"
      ? `${Math.floor(data.seconds / 60) + 1}'`
      : `${ui("refSetWord")} ${data.setNumber}`;
    data.logs.unshift(`${stamp} · ${text}`);
    if (data.logs.length > 8) data.logs.pop();
  };

  const stopClock = () => {
    if (data.clockId) {
      clearInterval(data.clockId);
      data.clockId = null;
    }
  };

  const render = () => {
    const isVb = data.sport === "volleyball";

    modeBtns.forEach((btn) => {
      const active = btn.dataset.sport === data.sport;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    card.querySelectorAll(".ref-vb-only").forEach((el) => { el.hidden = !isVb; });
    card.querySelectorAll(".ref-fb-only").forEach((el) => { el.hidden = isVb; });
    clockGroup.hidden = isVb;
    endSetBtn.hidden = !isVb;
    setsAEl.hidden = !isVb;
    setsBEl.hidden = !isVb;

    if (isVb) {
      const baseTarget = data.setNumber === 5 ? 15 : 25;
      const isDeuce = data.scoreA >= baseTarget - 1 && data.scoreB >= baseTarget - 1;
      const dynamicTarget = isDeuce ? Math.max(data.scoreA, data.scoreB) + (data.scoreA === data.scoreB ? 2 : 1) : baseTarget;
      periodBadge.textContent = `${ui("refSetWord")} ${data.setNumber}`;
      if (data.lastBanner) {
        ruleNote.textContent = data.lastBanner;
      } else if (isDeuce) {
        ruleNote.textContent = ui("refVbDeuce", dynamicTarget);
      } else {
        ruleNote.textContent = ui("refVbRule", baseTarget);
      }
    } else {
      const half = data.seconds >= 45 * 60 ? ui("refHalf2") : ui("refHalf1");
      periodBadge.textContent = half;
      ruleNote.textContent = ui("refFbRule");
    }

    clockEl.textContent = formatClock(data.seconds);
    clockToggle.textContent = data.clockId ? ui("btnPause") : ui("btnStart");
    clockReset.textContent = ui("refResetShort");

    scoreAEl.textContent = String(data.scoreA);
    scoreBEl.textContent = String(data.scoreB);
    setsAEl.textContent = `${ui("refSetWord")}: ${data.setsA}`;
    setsBEl.textContent = `${ui("refSetWord")}: ${data.setsB}`;
    toA.textContent = `${ui("refTimeout")}: ${data.toA}/2`;
    toB.textContent = `${ui("refTimeout")}: ${data.toB}/2`;
    yA.textContent = `${ui("refYellow")}: ${data.yA}`;
    yB.textContent = `${ui("refYellow")}: ${data.yB}`;
    rA.textContent = `${ui("refRed")}: ${data.rA}`;
    rB.textContent = `${ui("refRed")}: ${data.rB}`;

    historyEl.textContent = isVb && data.setHistory.length > 0
      ? data.setHistory.join(" · ")
      : "";

    if (data.logs.length === 0) {
      logEl.innerHTML = `<li class="ref-log__empty">${ui("refLogEmpty")}</li>`;
    } else {
      logEl.innerHTML = data.logs.map((item) => `<li>${item}</li>`).join("");
    }
  };

  const finishCurrentSet = (forced = false) => {
    if (data.sport !== "volleyball") return;
    if (data.scoreA === 0 && data.scoreB === 0) return;
    const finishedSet = data.setNumber;
    const sA = data.scoreA;
    const sB = data.scoreB;
    const winner = sA > sB ? "A" : sB > sA ? "B" : null;
    if (winner === "A") data.setsA += 1;
    if (winner === "B") data.setsB += 1;
    data.setHistory.push(`S${finishedSet}: ${sA}-${sB}`);
    const winName = winner ? getTeamLabel(winner) : "";
    addLog(`${ui("refSetEnd")} (${sA}-${sB})${winName ? ` · ${winName}` : ""}`);
    data.lastBanner = winName
      ? ui("refSetFinishedBanner", finishedSet, sA, sB, winName)
      : "";
    if (!forced && winner && (data.setsA >= 3 || data.setsB >= 3)) {
      const matchWin = data.setsA >= 3 ? getTeamLabel("A") : getTeamLabel("B");
      data.lastBanner = ui("refMatchWon", matchWin, data.setsA, data.setsB);
    }
    data.setNumber += 1;
    data.scoreA = 0;
    data.scoreB = 0;
    data.toA = 0;
    data.toB = 0;
  };

  const checkAutoSetEnd = () => {
    if (data.sport !== "volleyball") return;
    const baseTarget = data.setNumber === 5 ? 15 : 25;
    if (
      (data.scoreA >= baseTarget && data.scoreA - data.scoreB >= 2) ||
      (data.scoreB >= baseTarget && data.scoreB - data.scoreA >= 2)
    ) {
      finishCurrentSet(false);
    }
  };

  const resetMatch = () => {
    stopClock();
    data.scoreA = 0;
    data.scoreB = 0;
    data.setsA = 0;
    data.setsB = 0;
    data.setNumber = 1;
    data.toA = 0;
    data.toB = 0;
    data.yA = 0;
    data.yB = 0;
    data.rA = 0;
    data.rB = 0;
    data.setHistory = [];
    data.logs = [];
    data.lastBanner = "";
    data.seconds = 0;
    render();
  };

  modeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.dataset.sport === data.sport) return;
      data.sport = btn.dataset.sport;
      resetMatch();
    });
  });

  document.getElementById("ref-add-a").addEventListener("click", () => {
    data.lastBanner = "";
    data.scoreA += 1;
    addLog(`${data.sport === "football" ? ui("refGoal") : ui("refPoint")} — ${getTeamLabel("A")} (${data.scoreA}-${data.scoreB})`);
    checkAutoSetEnd();
    render();
  });

  document.getElementById("ref-add-b").addEventListener("click", () => {
    data.lastBanner = "";
    data.scoreB += 1;
    addLog(`${data.sport === "football" ? ui("refGoal") : ui("refPoint")} — ${getTeamLabel("B")} (${data.scoreA}-${data.scoreB})`);
    checkAutoSetEnd();
    render();
  });

  document.getElementById("ref-sub-a").addEventListener("click", () => {
    data.scoreA = Math.max(0, data.scoreA - 1);
    render();
  });

  document.getElementById("ref-sub-b").addEventListener("click", () => {
    data.scoreB = Math.max(0, data.scoreB - 1);
    render();
  });

  toA.addEventListener("click", () => {
    if (data.toA >= 2) return;
    data.toA += 1;
    addLog(`${ui("refTimeout")} — ${getTeamLabel("A")} (${data.toA}/2)`);
    render();
  });

  toB.addEventListener("click", () => {
    if (data.toB >= 2) return;
    data.toB += 1;
    addLog(`${ui("refTimeout")} — ${getTeamLabel("B")} (${data.toB}/2)`);
    render();
  });

  yA.addEventListener("click", () => {
    data.yA += 1;
    addLog(`${ui("refYellowCard")} — ${getTeamLabel("A")}`);
    render();
  });

  yB.addEventListener("click", () => {
    data.yB += 1;
    addLog(`${ui("refYellowCard")} — ${getTeamLabel("B")}`);
    render();
  });

  rA.addEventListener("click", () => {
    data.rA += 1;
    addLog(`${ui("refRedCard")} — ${getTeamLabel("A")}`);
    render();
  });

  rB.addEventListener("click", () => {
    data.rB += 1;
    addLog(`${ui("refRedCard")} — ${getTeamLabel("B")}`);
    render();
  });

  endSetBtn.addEventListener("click", () => {
    finishCurrentSet(true);
    render();
  });

  clockToggle.addEventListener("click", () => {
    if (data.clockId) {
      stopClock();
    } else {
      data.clockId = setInterval(() => {
        data.seconds += 1;
        clockEl.textContent = formatClock(data.seconds);
      }, 1000);
    }
    render();
  });

  clockReset.addEventListener("click", () => {
    stopClock();
    data.seconds = 0;
    render();
  });

  resetBtn.addEventListener("click", resetMatch);

  document.addEventListener("languagechange", () => {
    if (nameA.value === "Takım A" && getLang() === "en") nameA.value = "Team A";
    if (nameB.value === "Takım B" && getLang() === "en") nameB.value = "Team B";
    if (nameA.value === "Team A" && getLang() === "tr") nameA.value = "Takım A";
    if (nameB.value === "Team B" && getLang() === "tr") nameB.value = "Takım B";
    render();
  });

  render();
}

/* 11. İLETİŞİM: E-POSTA KOPYALAMA & FORM DOĞRULAMA
   -------------------------------------------------------------------------- */
function initContact() {
  const copyBtn = document.getElementById("copy-email-btn");
  const emailEl = document.getElementById("email-text");
  const feedbackEl = document.getElementById("copy-feedback");

  if (copyBtn && emailEl) {
    copyBtn.addEventListener("click", async () => {
      const copied = await copyTextSafe(emailEl.textContent.trim());
      if (feedbackEl) {
        feedbackEl.textContent = copied ? ui("copiedEmail") : ui("copyFail");
        setTimeout(() => {
          feedbackEl.textContent = "";
        }, 3200);
      }
    });
  }

  const form = document.getElementById("contact-form");
  const messageInput = document.getElementById("sender-message");
  const counterEl = document.getElementById("char-counter");
  const statusEl = document.getElementById("form-status");

  if (messageInput && counterEl) {
    messageInput.addEventListener("input", () => {
      counterEl.textContent = `${messageInput.value.length} / 500`;
    });
  }

  if (!form) return;

  const setFieldError = (inputId, errorId, message) => {
    const input = document.getElementById(inputId);
    const error = document.getElementById(errorId);
    if (input) input.classList.toggle("is-invalid", Boolean(message));
    if (error) error.textContent = message;
  };

  form.addEventListener("reset", () => {
    ["name", "email", "subject", "message"].forEach((key) => {
      setFieldError(`sender-${key}`, `error-${key}`, "");
    });
    if (counterEl) counterEl.textContent = "0 / 500";
    if (statusEl) {
      statusEl.hidden = true;
      statusEl.textContent = "";
    }
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("sender-name").value.trim();
    const email = document.getElementById("sender-email").value.trim();
    const subject = document.getElementById("sender-subject").value.trim();
    const message = document.getElementById("sender-message").value.trim();

    let isValid = true;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    if (name.length < 2) {
      setFieldError("sender-name", "error-name", ui("errName"));
      isValid = false;
    } else {
      setFieldError("sender-name", "error-name", "");
    }

    if (!emailRegex.test(email)) {
      setFieldError("sender-email", "error-email", ui("errEmail"));
      isValid = false;
    } else {
      setFieldError("sender-email", "error-email", "");
    }

    if (subject.length < 3) {
      setFieldError("sender-subject", "error-subject", ui("errSubject"));
      isValid = false;
    } else {
      setFieldError("sender-subject", "error-subject", "");
    }

    if (message.length < 10) {
      setFieldError("sender-message", "error-message", ui("errMsg"));
      isValid = false;
    } else {
      setFieldError("sender-message", "error-message", "");
    }

    if (!isValid || !statusEl) return;

    const targetEmail = emailEl ? emailEl.textContent.trim() : "metehanefearas@gmail.com";
    const mailBody = `Gönderen: ${name} (${email})\n\n${message}`;
    const mailtoHref = `mailto:${encodeURIComponent(targetEmail)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(mailBody)}`;

    statusEl.hidden = false;
    statusEl.innerHTML = "";

    const info = document.createElement("p");
    info.textContent = ui("formDone", name);

    const link = document.createElement("a");
    link.href = mailtoHref;
    link.textContent = ui("openMail");

    statusEl.append(info, link);
  });
}

/* 12. FOOTER & BAŞLATMA
   -------------------------------------------------------------------------- */
function initFooter() {
  const yearEl = document.getElementById("current-year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const printBtn = document.getElementById("print-btn");
  if (printBtn) printBtn.addEventListener("click", () => window.print());
}

document.addEventListener("DOMContentLoaded", () => {
  initLanguage();
  initTheme();
  initBackgroundCanvas();
  initIntro3D();
  initInteractive3D();
  initNavigation();
  initScrollAndTelemetry();
  initRevealAnimations();
  initProjects();
  initReflexGame();
  initXoxGame();
  initBoxingTimer();
  initUnitCalculator();
  initRefereeBoard();
  initContact();
  initFooter();

  document.addEventListener("languagechange", () => {
    applyTheme(document.documentElement.getAttribute("data-theme") || "dark");
    renderProjects();
  });
});
