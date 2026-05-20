const PLAY_URL = "https://viscosit.vercel.app/";
const LANG_KEY = "viscosit_landing_lang";

const I18N = {
  hu: {
    metaDescription:
      "Elindult a játék — győzd le a bossokat, szállj harcba online, és építsd a saját legendád.",
    heroMascotAlt: "VISCOSIT",
    scrollLabel: "Görgess lejjebb",
    aboutTitle: "Itt a VISCOSIT",
    aboutSubtitle:
      "Egy pörgős offline/online játék, amiben bossokat kell legyőzni, és karaktereket szerezni.",
    aboutLead:
      "Elindult a játék! Győzd le a bossokat, szállj harcba online, és szerezd meg az összes karaktert.",
    featuresTitle: "Játékmenet",
    feature1Title: "Offline harc",
    feature1Text:
      "Folyamatosan jönnek a szörnyek. 25 megölt szörnyenként kapsz egy BOSS-t, amit legyőzhetsz. Minden BOSS után erősebbek lesznek a szörnyek.",
    feature2Title: "Online PvP",
    feature2Text: "Játssz online és harcolj a barátaiddal.",
    feature3Title: "Shop & loadout",
    feature3Text: "GEM-ből vásárolj képességeket, állítsd össze az E / Q / F kiosztást.",
    feature4Title: "Pályák",
    feature4Text:
      "Három tematikus aréna: olaj, sivatag, jég. Térképdarabokkal oldhatóak fel a pályák.",
    heroesTitle: "Karakterek",
    heroesSubtitle: "Négy egyedi karakter, külön stílussal",
    heroGoldName: "Arany Búvár",
    heroGoldRarity: "ALAP",
    heroGoldBlurb:
      "Kiegyensúlyozott alap: több HP, stabil mozgás és pontos lövés, ezért jó minden pályára.",
    heroHorseName: "Lovas Vándor",
    heroHorseRarity: "LEGENDARY",
    heroHorseBlurb:
      "Gyorsabb mozgás, kevesebb HP, körözés, vágtázás. A lovas képességeinek köszönhetően lendületes harcra alkalmas.",
    heroNyulfiName: "Nyúlfi",
    heroNyulfiRarity: "MYTHIC",
    heroNyulfiBlurb: "Ugrás a föld alá, ő távolról zavar, pozíciót vált. Nem közelharcos típus.",
    heroCosmoName: "COSMO",
    heroCosmoRarity: "MYTHIC",
    heroCosmoBlurb: "Egy igazi közelharcos. Dash, közeli ütések.",
    ctaTitle: "Készen állsz?",
    ctaText: "Ugorj a tartályba, és kezdd el a játékot!",
    ctaButton: "Játék indítása",
    ctaPending: "Hamarosan elérhető",
    impressumTitle: "Impresszum",
    creditAron: "Füleki-Csernus Áron — Vizionarátius, tervező, projekt megalkotója",
    creditBence: "Ács Bence — tesztelő, tervezésben segített",
    creditKristof: "Szomor Kristóf — tesztelő, tervezésben segített",
    footerBack: "Vissza a tetejére",
    footerCopy: "© VISCOSIT",
  },
  en: {
    metaDescription:
      "The game is live — take down bosses, battle online, and forge your legend.",
    heroMascotAlt: "VISCOSIT",
    scrollLabel: "Scroll down",
    aboutTitle: "VISCOSIT is here",
    aboutSubtitle:
      "A fast-paced offline/online game — defeat bosses and unlock characters.",
    aboutLead:
      "The game is live! Take down bosses, battle online, and unlock every character.",
    featuresTitle: "Gameplay",
    feature1Title: "Offline battles",
    feature1Text:
      "Monsters keep coming. Every 25 kills you face a BOSS. After each BOSS, monsters grow stronger.",
    feature2Title: "Online PvP",
    feature2Text: "Play online and fight your friends.",
    feature3Title: "Shop & loadout",
    feature3Text: "Spend GEM on abilities and shape your E / Q / F loadout.",
    feature4Title: "Maps",
    feature4Text: "Three themed arenas: oil, desert, ice. Unlock maps with map fragments.",
    heroesTitle: "Characters",
    heroesSubtitle: "Four unique characters, each with their own style",
    heroGoldName: "Golden Diver",
    heroGoldRarity: "COMMON",
    heroGoldBlurb:
      "Balanced starter: more HP, steady movement and accurate shots — great on any map.",
    heroHorseName: "Horse Wanderer",
    heroHorseRarity: "LEGENDARY",
    heroHorseBlurb:
      "Faster movement, less HP, circling and galloping. Horse abilities make for a dynamic fight.",
    heroNyulfiName: "Nyulfi",
    heroNyulfiRarity: "MYTHIC",
    heroNyulfiBlurb: "Burrow underground, disrupt from range, reposition. Not a melee brawler.",
    heroCosmoName: "COSMO",
    heroCosmoRarity: "MYTHIC",
    heroCosmoBlurb: "A true melee fighter. Dash and close-range strikes.",
    ctaTitle: "Ready to dive?",
    ctaText: "Jump into the tank and start playing!",
    ctaButton: "Play now",
    ctaPending: "Coming soon",
    impressumTitle: "Credits",
    creditAron: "Füleki-Csernus Áron — Visionary, designer, project creator",
    creditBence: "Ács Bence — tester, contributed to design",
    creditKristof: "Szomor Kristóf — tester, contributed to design",
    footerBack: "Back to top",
    footerCopy: "© VISCOSIT",
  },
};

function getLang() {
  return localStorage.getItem(LANG_KEY) === "en" ? "en" : "hu";
}

function setLang(lang) {
  localStorage.setItem(LANG_KEY, lang === "en" ? "en" : "hu");
  applyLang(lang === "en" ? "en" : "hu");
}

function t(lang, key) {
  var pack = I18N[lang] || I18N.hu;
  return pack[key] != null ? pack[key] : key;
}

function applyLang(lang) {
  document.documentElement.lang = lang;

  var meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute("content", t(lang, "metaDescription"));

  document.querySelectorAll("[data-i18n]").forEach(function (el) {
    var key = el.getAttribute("data-i18n");
    if (key) el.textContent = t(lang, key);
  });

  var mascot = document.querySelector(".hero-mascot");
  if (mascot) mascot.setAttribute("alt", t(lang, "heroMascotAlt"));

  var scrollBtn = document.getElementById("hero-scroll");
  if (scrollBtn) scrollBtn.setAttribute("aria-label", t(lang, "scrollLabel"));

  document.querySelectorAll(".lang-btn").forEach(function (btn) {
    var active = btn.getAttribute("data-lang") === lang;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", active ? "true" : "false");
  });

  updatePlayButton(lang);
}

function updatePlayButton(lang) {
  var btn = document.getElementById("play-btn");
  if (!btn) return;

  var url = (PLAY_URL || "").trim();
  var hasUrl = url.length > 0;

  btn.textContent = hasUrl ? t(lang, "ctaButton") : t(lang, "ctaPending");
  btn.classList.toggle("is-pending", !hasUrl);

  if (hasUrl) {
    btn.href = url;
    btn.removeAttribute("aria-disabled");
    if (url.startsWith("http")) {
      btn.setAttribute("target", "_blank");
      btn.setAttribute("rel", "noopener noreferrer");
    } else {
      btn.removeAttribute("target");
      btn.removeAttribute("rel");
    }
  } else {
    btn.href = "#play";
    btn.setAttribute("aria-disabled", "true");
    btn.removeAttribute("target");
    btn.removeAttribute("rel");
  }
}

document.addEventListener("DOMContentLoaded", function () {
  applyLang(getLang());

  document.querySelectorAll(".lang-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      setLang(btn.getAttribute("data-lang"));
    });
  });

  var scrollBtn = document.getElementById("hero-scroll");
  var about = document.getElementById("about");
  if (scrollBtn && about) {
    scrollBtn.addEventListener("click", function () {
      about.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  var playBtn = document.getElementById("play-btn");
  if (playBtn) {
    playBtn.addEventListener("click", function (e) {
      if (!(PLAY_URL || "").trim()) e.preventDefault();
    });
  }
});
