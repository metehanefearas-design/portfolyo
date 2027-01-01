/* ==========================================================================
   PAFTA / BTO-125 — TR / ENG Çoklu Dil Sistemi (i18n)
   Mantık: Sayfa ilk yüklendiğinde Türkçe metinler önbelleğe alınır.
   ENG seçildiğinde aşağıdaki EN sözlüğü uygulanır; TR seçildiğinde
   orijinal Türkçe içerik eksiksiz geri yüklenir.
   ========================================================================== */

"use strict";

const STORAGE_LANG_KEY = "bto125-pafta-lang";

const EN_HTML = {
  "doc.title": "Metehan Efe Aras — Technical Portfolio Blueprint | BTO 125",
  "skip": "Skip to content",

  /* Intro */
  "intro.skip": "Skip [ESC]",

  /* Navigation */
  "nav.about": "About",
  "nav.cv": "Resume",
  "nav.skills": "Skills",
  "nav.projects": "Projects",
  "nav.lab": "Lab",
  "nav.contact": "Contact",

  /* Hero */
  "hero.tag": "PERSONAL PORTFOLIO BLUEPRINT &middot; FALL 2026–2027",
  "hero.subtitle":
    "Computer Programming student. I build clean, responsive, and easy-to-understand web projects with HTML, CSS, C, and JavaScript.",
  "hero.ctaProjects": "View Projects",
  "hero.ctaLab": "Try Lab Tools",
  "hero.ctaPdf": "&#8595; Download CV (PDF)",
  "hero.scale": "<strong>SCALE:</strong> 1:1 WEB",
  "hero.location": "<strong>LOCATION:</strong> ANKARA / TR",
  "hero.hint": "Drag &amp; Rotate &middot; 3D",

  /* 3D Cube faces */
  "cube.frontSub": "01 / WEB",
  "cube.backSub": "02 / STYLE",
  "cube.rightSub": "03 / LANG",
  "cube.leftSub": "04 / LAB",
  "cube.topTitle": "BOXING",
  "cube.topSub": "70 KG",
  "cube.bottomTitle": "REFEREE",
  "cube.bottomSub": "4TH YR",

  /* Title block */
  "meta.instLabel": "INSTITUTION",
  "meta.instVal": "OSTİM Technical University &middot; BTMYO",
  "meta.studentLabel": "STUDENT",
  "meta.idLabel": "STUDENT ID",
  "meta.progLabel": "PROGRAM",
  "meta.progVal": "Computer Programming",
  "meta.courseLabel": "COURSE CODE",
  "meta.sheetLabel": "SHEET NO",
  "meta.sheetVal": "A-01 / PORTFOLIO",
  "meta.archLabel": "STACK",
  "meta.archVal": "HTML5 &middot; Pure CSS &middot; JS",

  /* 01 About */
  "about.code": "01 / OVERVIEW",
  "about.title": "About Me",
  "about.desc": "Technical profile, education background, and my interests beyond the screen.",
  "about.bioTitle": "Who Am I?",
  "about.bio1":
    "Hello, I'm <strong>Metehan Efe Aras</strong>. I study Computer Programming at OSTİM Technical University. Throughout the semester, I practiced web interfaces and core programming logic using <strong>HTML, CSS, C, and JavaScript</strong>.",
  "about.bio2":
    "Outside of coding, <strong>boxing</strong> interests me the most. I try to bring the discipline and focus I gain from sports into my coursework. In my free time, I enjoy walking, riding motorcycles, reading books, and spending time with my friends.",
  "about.metric1": "Active Technologies",
  "about.metric2": "Working Mini Tools",
  "about.metric3": "Pure Code / Zero Deps",
  "about.summaryTitle": "Technical Summary",
  "about.tl1Code": "EDUCATION",
  "about.tl1Title": "OSTİM Technical University",
  "about.tl1Desc": "Vocational School of IT &middot; Computer Programming",
  "about.tl2Code": "FOCUS",
  "about.tl2Title": "HTML, CSS, C, and JavaScript",
  "about.tl2Desc": "Web UI design, responsive layouts, DOM interactions, and algorithms in C",
  "about.tl3Code": "GOAL",
  "about.tl3Title": "Growing Through Real Projects",
  "about.tl3Desc": "Publishing and continuously improving coursework on GitHub",

  /* Beyond Code */
  "hobby.tag": "BEYOND CODE",
  "hobby.sub": "Habits that bring discipline, pace, and balance.",
  "hobby.1Title": "Boxing",
  "hobby.1Desc": "Focus, rhythm, and endurance. My favorite sport.",
  "hobby.2Title": "Motorcycles",
  "hobby.2Desc": "The feel of the road, freedom, and rides to clear my mind.",
  "hobby.3Title": "Walking &amp; Sports",
  "hobby.3Desc": "Daily momentum and outdoor walks that refresh the mind.",
  "hobby.4Title": "Reading",
  "hobby.4Desc": "Quiet reading hours that open up new perspectives.",
  "hobby.5Title": "Time with Friends",
  "hobby.5Desc": "Good conversation, sharing, and team energy always matter.",

  /* 02 Resume */
  "cv.code": "02 / TIMELINE &amp; EXPERIENCE",
  "cv.title": "Resume",
  "cv.downloadPdf": "&#8595; Download Resume PDF",
  "cv.desc": "My journey from İskenderun to Ankara, early work experience, sports &amp; refereeing background, and career roadmap.",
  "cv.factsTitle": "Personal Facts",
  "cv.f1Label": "BIRTH",
  "cv.f1Val": "April 24, 2007 &middot; Hatay / İskenderun",
  "cv.f2Label": "FAMILY",
  "cv.f2Val": "3rd of 7-member family (2 older sisters, 2 younger siblings)",
  "cv.f3Label": "RESIDENCE",
  "cv.f3Val": "Çankaya / Ankara",
  "cv.f4Label": "ACTIVE ROLE",
  "cv.f4Val": "Volleyball &amp; Football Referee (4th year)",
  "cv.awardsTitle": "Awards &amp; Active Sports",
  "cv.a1Title": "5th in Turkey",
  "cv.a1Sub": "Volleyball",
  "cv.a2Title": "2nd in Ankara",
  "cv.a2Sub": "Boxing &middot; 70 kg division",
  "cv.a3Title": "3rd in Ankara",
  "cv.a3Sub": "Boxing &middot; 70 kg division",
  "cv.routeTag": "CITY ROUTE (07 CITIES)",
  "cv.routeNote": "Cities I lived in due to my father's civil service career:",
  "cv.city5": "Cyprus",

  "cv.t1Tag": "BEGINNING",
  "cv.t1Title": "A Story Born in İskenderun",
  "cv.t1Body":
    "I was born on April 24, 2007, in İskenderun, Hatay. I'm the 3rd child in a family of 7, with 2 older sisters and 2 younger siblings. Growing up across different cities taught me adaptability and strong communication early on.",
  "cv.t2Age": "AGE 12",
  "cv.t2Tag": "KAYSERİ",
  "cv.t2Title": "First Job — Auto/Industrial Workshop (4 Months)",
  "cv.t2Body":
    "While living in Kayseri during middle school, my father placed me in an industrial workshop to build responsibility after my grades dropped. I worked for 4 months in <strong>-10 &deg;C</strong> winter cold. Seeing that I picked up the work quickly, he re-enrolled me in school. It taught me the value of hard work early in life.",
  "cv.t3Age": "AGE 14",
  "cv.t3Tag": "2.5 YEARS",
  "cv.t3Title": "Wedding Venue &amp; Hospitality Waiter",
  "cv.t3Body":
    "To avoid being a burden on my family, I started working at age 14 at a comprehensive venue covering breakfast service, evening grill, wedding events, and horseback riding activities for <strong>2.5 years</strong>. In volleyball, I earned several achievements including <strong>5th place in Turkey in 2023</strong>.",
  "cv.t4Age": "AGE 15",
  "cv.t4Tag": "FOOTBALL",
  "cv.t4Title": "Kayserispor Youth Academy",
  "cv.t4Body":
    "After volleyball, I became interested in football and played for the <strong>Kayserispor youth academy</strong> at age 15. An injury forced me to stop playing actively, so I later stayed connected to the pitch through refereeing.",
  "cv.t5Age": "AGE 16",
  "cv.t5Tag": "4TH YEAR",
  "cv.t5Title": "Volleyball &amp; Football Refereeing (Ankara)",
  "cv.t5Body":
    "We moved to Ankara after my father's reassignment. Inspired by my childhood volleyball background and my father—who was also a volleyball referee—I became a <strong>volleyball referee</strong> at age 16. Ankara's busy match schedule helped me earn promotions quickly; I am now entering my <strong>4th year</strong>. I also officiate <strong>football</strong> matches, actively refereeing both sports.",
  "cv.t6Tag": "BOXING · 70 KG",
  "cv.t6Title": "Boxing Career &amp; Ankara Rankings",
  "cv.t6Body":
    "Following my lifelong interest in combat sports, I shifted to boxing. In the <strong>70 kg division</strong>, I placed <strong>2nd in Ankara in 2024</strong> and <strong>3rd in Ankara in 2025</strong>. Even with university keeping me busy, I continue training.",
  "cv.t7Age": "TODAY",
  "cv.t7Tag": "GOAL",
  "cv.t7Title": "OSTİM Technical University — Computer Programming",
  "cv.t7Body":
    "I am actively studying <strong>Computer Programming</strong> and improving my HTML, CSS, C, and JavaScript skills. My career path is focused entirely on software and web development.",
  "cv.t8Age": "FUTURE",
  "cv.t8Tag": "PLAN",
  "cv.t8Title": "Internship &amp; Major Industry Goals",
  "cv.t8Body":
    "My immediate plan is to gain hands-on team and project experience through a strong <strong>internship</strong>. Long term, I aim to grow as a software professional and work at leading Turkish defense and industrial organizations.",

  /* 03 Skills */
  "skills.code": "03 / TECHNICAL SPECS",
  "skills.title": "Skills",
  "skills.desc": "Web technologies, tools, and self-assessed proficiency levels I worked with throughout the term.",
  "skills.c1Title": "Interface &amp; Markup",
  "skills.c2Title": "Programming &amp; Interactivity",
  "skills.c3Title": "Tools &amp; Deployment",
  "skills.html": "Semantic HTML5",
  "skills.css": "CSS3 (Flexbox &amp; Grid)",
  "skills.resp": "Responsive Design",
  "skills.c": "C Programming Language",
  "skills.js": "JavaScript (ES6+ Basics)",
  "skills.dom": "DOM &amp; Event Handling",
  "skills.git": "Git &amp; GitHub Pages",
  "skills.vscode": "VS Code &amp; Browser DevTools",
  "skills.a11y": "Web Accessibility &amp; Basic SEO",
  "lvl.good": "Good",
  "lvl.mid": "Intermediate",
  "lvl.dev": "Developing",

  /* 04 Projects */
  "proj.code": "04 / DRAWINGS &amp; PROJECT ARCHIVE",
  "proj.title": "Projects",
  "proj.desc": "Hover cards for section view, filter by category, or open a project blueprint modal.",
  "proj.fAll": "All",
  "proj.fC": "C Lang",
  "proj.fGames": "Games",
  "proj.vGrid": "Grid",
  "proj.vList": "List",
  "games.tag": "PLAYABLE · 02 MINI GAMES",
  "games.sub": "No downloads—play instantly right in your browser.",
  "reflex.tag": "GAME-01 // REFLEX",
  "reflex.title": "Boxing Reflex Test",
  "reflex.desc": "Tap or click the glowing amber target as fast as you can for 20 seconds!",
  "reflex.time": "Time",
  "reflex.score": "Score",
  "reflex.avg": "Avg. React",
  "xox.tag": "GAME-02 // STRATEGY",
  "xox.title": "XOX (Tic-Tac-Toe)",
  "xox.ai": "vs AI",
  "xox.pvp": "2 Players",
  "xox.draw": "Draws",
  "xox.restart": "Play Again",
  "xox.resetScores": "Reset Score",

  /* 05 Lab */
  "lab.code": "05 / INTERACTIVE LAB",
  "lab.title": "Working Mini Tools",
  "lab.desc": "Three live JavaScript tools built specifically for my interests and the blueprint theme—running directly in the browser.",
  "lab.t1Tag": "LAB-01 // INTEREST",
  "lab.t1Title": "Boxing Round Timer",
  "lab.t1Rounds": "Total Rounds:",
  "lab.t1Skip": "Next Phase",
  "lab.t1Reset": "Reset",
  "lab.t2Tag": "LAB-02 // CSS TOOL",
  "lab.t2Title": "px &harr; rem Converter",
  "lab.t2Badge": "LIVE",
  "lab.t2Desc": "An instant unit converter I use while calculating responsive typography and spacing. Edit either field.",
  "lab.t2Base": "Root Font Size (px):",
  "lab.t2Px": "Pixels (px)",
  "lab.t2Copy": "Copy",
  "ref.tag": "LAB-03 // OFFICIATING",
  "ref.title": "Referee Scoreboard &amp; Match Panel",
  "ref.vb": "Volleyball",
  "ref.fb": "Football",
  "ref.endSet": "Finish Set",
  "ref.reset": "Reset Match",
  "ref.logTitle": "MATCH LOG",

  /* 06 Contact */
  "contact.code": "06 / CONNECTION DETAILS",
  "contact.title": "Contact",
  "contact.desc": "Feel free to email me directly or use the form below for projects, collaboration, or feedback.",
  "contact.infoTitle": "Direct Channels",
  "contact.emailLabel": "EMAIL",
  "contact.copyBtn": "Copy",
  "contact.phoneLabel": "PHONE",
  "contact.locLabel": "LOCATION",
  "contact.locVal": "Çankaya / Ankara, Turkey",
  "contact.note":
    "Note: This site is a static GitHub Pages deployment. Form validation runs client-side and offers to open your email app pre-filled.",
  "contact.formTitle": "Draft a Message",
  "contact.nameLabel": 'Full Name <span class="req">*</span>',
  "contact.emailFieldLabel": 'Email <span class="req">*</span>',
  "contact.subjLabel": 'Subject <span class="req">*</span>',
  "contact.msgLabel": 'Message <span class="req">*</span>',
  "contact.submitBtn": "Validate &amp; Prepare",
  "contact.resetBtn": "Clear",

  /* Footer */
  "footer.sheet": "<strong>SHEET:</strong> A-01 / BTO 125",
  "footer.pdf": "&#8595; CV PDF",
  "footer.replay": "3D Intro",
  "footer.print": "Print / PDF",
  "footer.top": "&#8593; Back to Top",

  /* Modal */
  "modal.points": "Key Technical Highlights",
  "modal.tech": "Technologies Used",
  "modal.repo": "GitHub Repo"
};

const EN_PLACEHOLDERS = {
  "sender-name": "e.g. Alex Carter",
  "sender-email": "name@domain.com",
  "sender-subject": "e.g. About BTO 125 project",
  "sender-message": "Write a short message here..."
};

const UI_TEXT = {
  tr: {
    themeToLight: "Açık Tema",
    themeToLightAria: "Açık temaya geç",
    themeToDark: "Koyu Tema",
    themeToDarkAria: "Koyu temaya geç",
    menuOpen: "Menüyü aç",
    menuClose: "Menüyü kapat",
    coordsLabel: "İMLEÇ:",
    intro1: "PAFTA A-01 // BAŞLATILIYOR",
    intro2: "3D KÜP // KALİBRASYON",
    intro3: "BTO-125 // HAZIR",
    records: (shown, total) => `${shown} / ${total} kayıt`,
    detail: "Detay →",
    sectionBadge: "KESİT [↗]",
    demoDefault: "Canlı Önizleme",
    soundOn: "Ses: Açık",
    soundOff: "Ses: Kapalı",
    phaseDone: "BİTTİ!",
    phaseRest: "MOLA",
    phaseWork: "RAUNT",
    phaseRestReady: "MOLA (HAZIR)",
    phaseReady: "HAZIR",
    phasePaused: "DURAKLATILDI",
    btnStart: "Başlat",
    btnPause: "Duraklat",
    btnRestart: "Tekrar Başla",
    roundText: (cur, tot) => `RAUNT ${cur} / ${tot}`,
    copiedEmail: "E-posta adresi panoya kopyalandı.",
    copyFail: "Otomatik kopyalama yapılamadı; adresi seçip kopyalayabilirsin.",
    copiedCss: (line) => `Kopyalandı: ${line}`,
    copyShortFail: "Otomatik kopyalama yapılamadı.",
    errName: "Lütfen en az 2 karakterlik ad soyad gir.",
    errEmail: "Geçerli bir e-posta adresi gir.",
    errSubject: "Lütfen en az 3 karakterlik bir konu yaz.",
    errMsg: "Mesaj en az 10 karakter olmalıdır.",
    formDone: (name) => `Teşekkürler ${name}! Form doğrulaması tamamlandı. Statik yayında doğrudan gönderim yapılmadığı için mesajını e-posta uygulamanla açabilirsin.`,
    openMail: "E-posta uygulamasında aç →",
    ariaOpenProject: (title) => `${title} detaylarını aç`,
    ariaCopyEmail: "E-posta adresini panoya kopyala",
    ariaCloseModal: "Detay penceresini kapat",
    refDefA: "Takım A",
    refDefB: "Takım B",
    refSetWord: "SET",
    refVbRule: (pts) => `${pts} sayı · en az 2 fark`,
    refVbDeuce: (target) => `Uzatma (2 fark)! Yeni hedef: ${target}`,
    refSetFinishedBanner: (num, sA, sB, team) => `SET ${num} bitti (${sA}-${sB}) · ${team} kazandı!`,
    refMatchWon: (team, setsA, setsB) => `Maç tamamlandı: ${team} (${setsA}-${setsB})`,
    refHalf1: "1. YARI",
    refHalf2: "2. YARI",
    refFbRule: "Kronometre · sarı / kırmızı kart takibi",
    refResetShort: "Sıfırla",
    refTimeout: "Mola",
    refYellow: "Sarı",
    refRed: "Kırmızı",
    refYellowCard: "Sarı Kart",
    refRedCard: "Kırmızı Kart",
    refGoal: "Gol",
    refPoint: "Sayı",
    refSetEnd: "Set bitti",
    refLogEmpty: "Henüz maç olayı kaydedilmedi.",
    reflexBest: (b) => `Rekor: ${b}`,
    reflexStop: "Durdur",
    reflexReady: "Hazır mısın?",
    reflexGo: "Yanan hedefe tıkla!",
    reflexDone: (s) => `Süre bitti! Skorun: ${s}`,
    reflexNewBest: (s) => `Yeni rekor! Skor: ${s}`,
    xoxTurn: (p) => `Sıra: ${p}`,
    xoxWinMsg: (p) => `Kazanan: ${p}!`,
    xoxDrawMsg: "Berabere!"
  },
  en: {
    themeToLight: "Light Theme",
    themeToLightAria: "Switch to light theme",
    themeToDark: "Dark Theme",
    themeToDarkAria: "Switch to dark theme",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    coordsLabel: "CURSOR:",
    intro1: "SHEET A-01 // INITIALIZING",
    intro2: "3D CUBE // CALIBRATING",
    intro3: "BTO-125 // READY",
    records: (shown, total) => `${shown} / ${total} items`,
    detail: "Details →",
    sectionBadge: "VIEW [↗]",
    demoDefault: "Live Preview",
    soundOn: "Sound: On",
    soundOff: "Sound: Off",
    phaseDone: "DONE!",
    phaseRest: "REST",
    phaseWork: "ROUND",
    phaseRestReady: "REST (READY)",
    phaseReady: "READY",
    phasePaused: "PAUSED",
    btnStart: "Start",
    btnPause: "Pause",
    btnRestart: "Start Again",
    roundText: (cur, tot) => `ROUND ${cur} / ${tot}`,
    copiedEmail: "Email address copied to clipboard.",
    copyFail: "Could not copy automatically; please select and copy it.",
    copiedCss: (line) => `Copied: ${line}`,
    copyShortFail: "Could not copy automatically.",
    errName: "Please enter at least 2 characters for your name.",
    errEmail: "Please enter a valid email address.",
    errSubject: "Please enter at least 3 characters for the subject.",
    errMsg: "Message must be at least 10 characters long.",
    formDone: (name) => `Thanks ${name}! Your form passed validation. Since static hosting cannot send mail directly, you can open your pre-filled message in your email app.`,
    openMail: "Open in email app →",
    ariaOpenProject: (title) => `Open details for ${title}`,
    ariaCopyEmail: "Copy email address to clipboard",
    ariaCloseModal: "Close details modal",
    refDefA: "Team A",
    refDefB: "Team B",
    refSetWord: "SET",
    refVbRule: (pts) => `${pts} pts · min 2-pt lead`,
    refVbDeuce: (target) => `Deuce (win by 2)! New target: ${target}`,
    refSetFinishedBanner: (num, sA, sB, team) => `SET ${num} finished (${sA}-${sB}) · ${team} won!`,
    refMatchWon: (team, setsA, setsB) => `Match finished: ${team} (${setsA}-${setsB})`,
    refHalf1: "1ST HALF",
    refHalf2: "2ND HALF",
    refFbRule: "Stopwatch · yellow / red card tracking",
    refResetShort: "Reset",
    refTimeout: "Timeout",
    refYellow: "Yellow",
    refRed: "Red",
    refYellowCard: "Yellow Card",
    refRedCard: "Red Card",
    refGoal: "Goal",
    refPoint: "Point",
    refSetEnd: "Set finished",
    refLogEmpty: "No match events recorded yet.",
    reflexBest: (b) => `Best: ${b}`,
    reflexStop: "Stop",
    reflexReady: "Ready?",
    reflexGo: "Hit the glowing target!",
    reflexDone: (s) => `Time's up! Score: ${s}`,
    reflexNewBest: (s) => `New best! Score: ${s}`,
    xoxTurn: (p) => `Turn: ${p}`,
    xoxWinMsg: (p) => `Winner: ${p}!`,
    xoxDrawMsg: "It's a draw!"
  }
};

const TR_CACHE = new Map();
const TR_PLACEHOLDERS = new Map();
let currentLang = "tr";

function getLang() {
  return currentLang;
}

function ui(key, ...args) {
  const dict = UI_TEXT[currentLang] || UI_TEXT.tr;
  const val = dict[key];
  return typeof val === "function" ? val(...args) : (val || "");
}

function snapshotTurkishDefaults() {
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (!TR_CACHE.has(key)) TR_CACHE.set(key, el.innerHTML);
  });
  TR_CACHE.set("doc.title", document.title);

  Object.keys(EN_PLACEHOLDERS).forEach((id) => {
    const input = document.getElementById(id);
    if (input && !TR_PLACEHOLDERS.has(id)) {
      TR_PLACEHOLDERS.set(id, input.getAttribute("placeholder") || "");
    }
  });
}

function applyLanguage(lang) {
  currentLang = lang === "en" ? "en" : "tr";
  document.documentElement.setAttribute("lang", currentLang);

  try {
    localStorage.setItem(STORAGE_LANG_KEY, currentLang);
  } catch {
    /* depolama erişimi kapalıysa geç */
  }

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (currentLang === "en" && EN_HTML[key] !== undefined) {
      el.innerHTML = EN_HTML[key];
    } else if (TR_CACHE.has(key)) {
      el.innerHTML = TR_CACHE.get(key);
    }
  });

  document.title = currentLang === "en" ? EN_HTML["doc.title"] : (TR_CACHE.get("doc.title") || document.title);

  Object.keys(EN_PLACEHOLDERS).forEach((id) => {
    const input = document.getElementById(id);
    if (!input) return;
    input.setAttribute(
      "placeholder",
      currentLang === "en" ? EN_PLACEHOLDERS[id] : (TR_PLACEHOLDERS.get(id) || "")
    );
  });

  // Aria etiketlerini güncelle
  const copyEmailBtn = document.getElementById("copy-email-btn");
  if (copyEmailBtn) copyEmailBtn.setAttribute("aria-label", ui("ariaCopyEmail"));
  const modalCloseBtn = document.getElementById("modal-close");
  if (modalCloseBtn) modalCloseBtn.setAttribute("aria-label", ui("ariaCloseModal"));

  // Dil düğmesi aktif durumları
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    const active = btn.dataset.lang === currentLang;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", String(active));
  });

  // main.js içindeki dinamik bileşenleri yeniden çiz
  document.dispatchEvent(new CustomEvent("languagechange", { detail: { lang: currentLang } }));
}

function initLanguage() {
  snapshotTurkishDefaults();

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.dataset.lang !== currentLang) {
        applyLanguage(btn.dataset.lang);
      }
    });
  });

  let saved = "tr";
  try {
    const stored = localStorage.getItem(STORAGE_LANG_KEY);
    if (stored === "en" || stored === "tr") saved = stored;
  } catch {
    saved = "tr";
  }

  applyLanguage(saved);
}
