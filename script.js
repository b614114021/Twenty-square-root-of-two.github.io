const translations = {
  "zh-Hant": {
    brand: "二十根號二",
    navAbout: "關於",
    navWorks: "事蹟",
    navContact: "聯絡",
    heroEyebrow: "森林系數學家 / 虛構人物檔案",
    heroTitle: "二十根號二",
    heroSubtitle: "二十根號二是唸二十根號二嗎",
    heroDesc: "熱愛出數學題，擅長把午餐、捷運和森林裡的光線都變成一道剛好讓人皺眉的題目。",
    heroCta: "交換名片",
    heroAlt: "查看事蹟",
    statOne: "每月虛構題目",
    statTwo: "森林靈感筆記",
    statThree: "讓朋友沉默的機率",
    aboutEyebrow: "About",
    aboutTitle: "關於我",
    profileTitle: "個人檔案",
    profileText: "二十根號二是一位虛構的題目設計師，專門把日常生活拆成未知數，再用溫柔但刁鑽的方式讓大家重新計算世界。",
    interestTitle: "興趣",
    interestText: "出數學題、收集鉛筆屑、研究樹影的斜率，以及把咖啡拉花命名為極限不存在。",
    mottoTitle: "座右銘",
    mottoText: "如果答案太簡單，那就把題目拿去森林裡曬一下午。",
    worksEyebrow: "Highlights",
    worksTitle: "關於我 - 事蹟",
    workOneTitle: "創辦「早安微積分」",
    workOneText: "每天早上 7:02 發出一道讓人醒得很徹底的題目，粉絲數一度達到虛構的 12 萬。",
    workTwoTitle: "完成森林斜率採集計畫",
    workTwoText: "在 33 棵樹影裡找到 108 種函數曲線，並把成果做成可翻頁的口袋筆記。",
    workThreeTitle: "發表「根號系人格測驗」",
    workThreeText: "以 8 題情境題判斷你是有理數、無理數，還是單純午餐沒吃飽。",
    showcaseEyebrow: "Motion Data",
    showcaseTitle: "動態資料牆",
    showcaseText: "每一張卡片都會在滾動時浮現，像一台安靜但很會算的森林系筆電。",
    tileOneTitle: "題目風格",
    tileOneText: "看似生活化，最後會突然需要配方法。",
    tileTwoTitle: "擅長工具",
    tileTwoText: "白板、原子筆、森林光線、非常大的括號。",
    tileThreeTitle: "合作邀約",
    tileThreeText: "題目設計、教育活動、奇怪但可愛的數學企劃。",
    contactEyebrow: "Contact",
    contactTitle: "聯絡我",
    contactText: "想收到一道專屬數學題，或只是想確認二十根號二到底怎麼唸，都歡迎來訊。",
    footer: "© 2026 二十根號二。此網站內容皆為虛構。"
  },
  en: {
    brand: "Twenty Root Two",
    navAbout: "About",
    navWorks: "Proofs",
    navContact: "Contact",
    heroEyebrow: "Forest Mathematician / Fictional Profile",
    heroTitle: "Twenty Root Two",
    heroSubtitle: "Is Twenty Root Two pronounced Twenty Root Two?",
    heroDesc: "A devoted maker of math problems who can turn lunch, subway rides, and forest light into questions that make people pause beautifully.",
    heroCta: "Exchange Card",
    heroAlt: "See Proofs",
    statOne: "Fictional problems monthly",
    statTwo: "Forest idea notes",
    statThree: "Chance of stunned friends",
    aboutEyebrow: "About",
    aboutTitle: "About Me",
    profileTitle: "Profile",
    profileText: "Twenty Root Two is a fictional problem designer who turns daily life into unknown variables, then invites people to recalculate the world with gentle mischief.",
    interestTitle: "Interests",
    interestText: "Writing math problems, collecting pencil dust, studying tree-shadow slopes, and naming latte art after undefined limits.",
    mottoTitle: "Motto",
    mottoText: "If the answer is too simple, leave the question in the forest for an afternoon.",
    worksEyebrow: "Highlights",
    worksTitle: "Proofs and Stories",
    workOneTitle: "Founded Good Morning Calculus",
    workOneText: "Published one very awakening problem every morning at 7:02, briefly reaching a fictional 120K followers.",
    workTwoTitle: "Finished the Forest Slope Survey",
    workTwoText: "Found 108 function curves in the shadows of 33 trees and made the results into a pocket notebook.",
    workThreeTitle: "Released the Radical Personality Test",
    workThreeText: "Eight scenario questions reveal whether you are rational, irrational, or simply hungry.",
    showcaseEyebrow: "Motion Data",
    showcaseTitle: "Animated Data Wall",
    showcaseText: "Each card rises into view while scrolling, like a quiet forest laptop that happens to calculate very well.",
    tileOneTitle: "Problem Style",
    tileOneText: "Looks casual at first, then suddenly requires completing the square.",
    tileTwoTitle: "Favorite Tools",
    tileTwoText: "Whiteboards, ballpoint pens, forest light, and unnecessarily large parentheses.",
    tileThreeTitle: "Collaborations",
    tileThreeText: "Problem design, education events, and strange but charming math concepts.",
    contactEyebrow: "Contact",
    contactTitle: "Contact",
    contactText: "Want a custom math problem, or just need to verify how Twenty Root Two is pronounced? Send a note.",
    footer: "© 2026 Twenty Root Two. All content on this site is fictional."
  }
};

const root = document.documentElement;
const langToggle = document.querySelector("#langToggle");
const themeToggle = document.querySelector("#themeToggle");
const canvas = document.querySelector("#formulaCanvas");
const ctx = canvas.getContext("2d");
let currentLang = "zh-Hant";
let particles = [];

function setLanguage(lang) {
  currentLang = lang;
  root.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.dataset.i18n;
    node.textContent = translations[lang][key];
  });
  langToggle.textContent = lang === "zh-Hant" ? "EN" : "繁";
  document.title = lang === "zh-Hant" ? "二十根號二 | 個人電子名片" : "Twenty Root Two | Digital Card";
  animateTextSwap();
}

function setTheme(theme) {
  root.dataset.theme = theme;
  localStorage.setItem("theme", theme);
  themeToggle.setAttribute("aria-label", theme === "dark" ? "切換淺色主題" : "切換深色主題");
}

function animateTextSwap() {
  if (!window.gsap) return;
  gsap.fromTo("[data-i18n]", { y: 8, opacity: 0.25 }, {
    y: 0,
    opacity: 1,
    duration: 0.45,
    stagger: 0.008,
    ease: "power2.out"
  });
}

function initGsap() {
  if (!window.gsap) {
    document.querySelectorAll(".reveal").forEach((el) => {
      el.style.opacity = 1;
    });
    return;
  }
  gsap.registerPlugin(ScrollTrigger);
  let scarePlayed = false;

  gsap.to(".aurora", {
    rotate: 16,
    scale: 1.08,
    duration: 9,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });

  gsap.to(".portrait-card", {
    rotateY: 10,
    rotateX: -2,
    y: -18,
    duration: 5,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });

  gsap.to(".root-symbol", {
    y: -10,
    rotate: -6,
    duration: 2.4,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });

  gsap.to(".floating-formula", {
    y: -14,
    x: 6,
    rotate: 12,
    duration: 2.8,
    repeat: -1,
    yoyo: true,
    stagger: 0.35,
    ease: "sine.inOut"
  });

  gsap.to(".forest-layer.far", {
    x: -12,
    duration: 6,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });

  gsap.to(".forest-layer.near", {
    x: 10,
    duration: 5.2,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });

  gsap.to(".pine-line.back", {
    x: 8,
    duration: 7,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });

  gsap.to(".pine-line.front", {
    x: -7,
    duration: 5.8,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });

  gsap.to(".light-beam", {
    opacity: 0.42,
    x: 10,
    duration: 3.8,
    repeat: -1,
    yoyo: true,
    stagger: 0.4,
    ease: "sine.inOut"
  });

  gsap.to(".genius-halo", {
    rotate: 360,
    duration: 11,
    repeat: -1,
    ease: "none"
  });

  gsap.to(".piercing-gaze i", {
    opacity: 0.28,
    scaleX: 0.72,
    duration: 1.15,
    repeat: -1,
    yoyo: true,
    stagger: 0.12,
    ease: "power2.inOut"
  });

  document.querySelectorAll(".reveal").forEach((el) => {
    gsap.fromTo(el, {
      y: 56,
      opacity: 0,
      filter: "blur(14px)"
    }, {
      y: 0,
      opacity: 1,
      filter: "blur(0px)",
      duration: 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: el,
        start: "top 84%"
      }
    });
  });

  gsap.to(".hero-title", {
    yPercent: -12,
    scale: 0.94,
    opacity: 0.72,
    ease: "none",
    scrollTrigger: {
      trigger: ".hero",
      start: "top top",
      end: "bottom top",
      scrub: true
    }
  });

  document.querySelectorAll("[data-count]").forEach((el) => {
    const value = Number(el.dataset.count);
    const counter = { value: 0 };
    ScrollTrigger.create({
      trigger: el,
      start: "top 85%",
      once: true,
      onEnter: () => gsap.to(counter, {
        value,
        duration: 1.8,
        ease: "power2.out",
        onUpdate: () => {
          el.textContent = `${Math.round(counter.value)}${value === 99 ? "%" : ""}`;
        }
      })
    });
  });

  ScrollTrigger.create({
    trigger: "#works",
    start: "top 58%",
    onEnter: () => {
      if (scarePlayed) return;
      scarePlayed = true;
      playJumpScare();
    },
    onLeaveBack: () => {
      scarePlayed = false;
    }
  });
}

function playJumpScare() {
  if (!window.gsap) return;

  const tl = gsap.timeline();
  tl.set(".jump-scare", { autoAlpha: 1 })
    .set(".scare-formulas span", { opacity: 0, scale: 0.4, x: 0, y: 0, rotate: 0 })
    .fromTo(".scare-flash", { opacity: 0 }, { opacity: 1, duration: 0.04 })
    .to("main, .site-header", { x: -14, duration: 0.035, repeat: 7, yoyo: true, ease: "steps(1)" }, 0)
    .to(".scare-face", {
      scale: 1.16,
      rotate: 4,
      duration: 0.18,
      ease: "back.out(3.8)"
    }, 0.02)
    .to(".scare-eye", {
      scaleX: 1.8,
      height: 18,
      duration: 0.09,
      repeat: 3,
      yoyo: true,
      ease: "power4.inOut"
    }, 0.08)
    .to(".scare-formulas span", {
      opacity: 1,
      scale: 1.35,
      x: () => gsap.utils.random(-70, 70),
      y: () => gsap.utils.random(-55, 55),
      rotate: () => gsap.utils.random(-18, 18),
      duration: 0.16,
      stagger: 0.025,
      ease: "power4.out"
    }, 0.1)
    .to(".scare-face", {
      scale: 0.92,
      opacity: 0,
      filter: "blur(18px)",
      duration: 0.28,
      ease: "power3.in"
    }, 0.62)
    .to(".scare-formulas span, .scare-flash", {
      opacity: 0,
      duration: 0.18,
      ease: "power2.out"
    }, 0.68)
    .set("main, .site-header", { clearProps: "x" })
    .set(".scare-face", { clearProps: "opacity,filter,scale,rotate" })
    .set(".jump-scare", { autoAlpha: 0 });
}

function resizeCanvas() {
  canvas.width = window.innerWidth * window.devicePixelRatio;
  canvas.height = window.innerHeight * window.devicePixelRatio;
  ctx.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0);
  particles = Array.from({ length: Math.min(80, Math.floor(window.innerWidth / 16)) }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    speed: 0.25 + Math.random() * 0.8,
    size: 12 + Math.random() * 24,
    text: ["√2", "∑", "π", "x²", "20", "∫"][Math.floor(Math.random() * 6)]
  }));
}

function drawFormulaRain() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  const color = root.dataset.theme === "dark" ? "rgba(180, 255, 210, 0.42)" : "rgba(4, 91, 52, 0.22)";
  ctx.fillStyle = color;
  ctx.font = "700 18px -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif";

  particles.forEach((p) => {
    ctx.globalAlpha = Math.max(0.16, p.size / 40);
    ctx.fillText(p.text, p.x, p.y);
    p.y += p.speed;
    p.x += Math.sin((p.y + p.size) * 0.01) * 0.18;
    if (p.y > window.innerHeight + 30) {
      p.y = -30;
      p.x = Math.random() * window.innerWidth;
    }
  });

  requestAnimationFrame(drawFormulaRain);
}

langToggle.addEventListener("click", () => {
  setLanguage(currentLang === "zh-Hant" ? "en" : "zh-Hant");
});

themeToggle.addEventListener("click", () => {
  setTheme(root.dataset.theme === "dark" ? "light" : "dark");
});

window.addEventListener("resize", resizeCanvas);

setTheme(localStorage.getItem("theme") || "dark");
setLanguage("zh-Hant");
resizeCanvas();
drawFormulaRain();
initGsap();
