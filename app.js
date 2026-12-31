/* ============================================================
   app.js — Happy New Year 2027 Interactive Experience
   Zero external dependencies; safe for both file:// and http://
   ============================================================ */
(function () {
  "use strict";

  // === Data ===
  const HERO_CODE_LINES = [
    'celebrate(2027, { joy: Infinity, worries: 0, luck: "SSR" });',
    'git commit -m "feat: hello bright & joyful 2027!"',
    'await deploy("丁未羊年", { health: "100%", smile: "always" });',
    'npm run happiness -- --with-friends --extra-fireworks',
    'const year2027 = { bugs: 0, coffee: "warm", dreams: "shipped" };',
  ];

  const FORTUNES = [
    {
      rarity: "SSR 超好运",
      title: "喜气「羊」「羊」· 万事皆甜",
      desc: "2027 丁未火羊年把最暖的一束光留给了你！今年不仅好事成双，连平日里的小麻烦也会识趣绕路。",
      quest: "拍一张今天最让你觉得温暖的画面，设为手机小组件。",
      colorName: "鎏金暖阳",
      color: "#FFD166",
      code: 'year2027.grant({ blessing: "sweetness", streak: 365 });',
    },
    {
      rarity: "SP 闪闪发光",
      title: "代码零 Bug · 准点拥抱晚霞",
      desc: "灵感像烟花一样源源不断，编译永远一次通过，上线风平浪静，留出大把时间好好生活。",
      quest: "写完手头这件事就伸个大懒腰，奖励自己十分钟发呆。",
      colorName: "星海晴空",
      color: "#56CCF2",
      code: 'build.run({ errors: 0, overtime: false, sunset: "caught" });',
    },
    {
      rarity: "SSR 超好运",
      title: "口袋鼓鼓 · 财运「羊」帆起航",
      desc: "努力和眼光都会被温柔兑现，正财稳稳当当，小惊喜时不时敲门，想吃的想买的都能轻松拿下。",
      quest: "在备忘录记下一个今年最想实现的小小奖励计划。",
      colorName: "朱砂珊瑚",
      color: "#FF5E62",
      code: 'wallet.balance += Math.floor(Math.random() * 99999);',
    },
    {
      rarity: "PRO 稳稳幸福",
      title: "吃好睡香 · 能量满格 100%",
      desc: "没有什么比身体健康、一觉睡到自然醒更奢侈啦。今年胃口极好，睡眠安稳，走路都带风。",
      quest: "今晚试着提前半小时放下手机，早点钻进温暖被窝。",
      colorName: "翡翠青柠",
      color: "#34D399",
      code: 'health.status = "EXCELLENT"; sleep.quality = 0.99;',
    },
    {
      rarity: "SP 闪闪发光",
      title: "双向奔赴 · 笑声常伴身旁",
      desc: "喜欢的人都在发光，想见的人很快相逢。今年会有数不清的开心饭局、拥抱和热气腾腾的深夜畅聊。",
      quest: "现在就给一位好久没聊的朋友发一句「2027 新年快乐」。",
      colorName: "桃花樱粉",
      color: "#FF75A0",
      code: 'friends.connect({ laughter: "unlimited", distance: 0 });',
    },
    {
      rarity: "SSR 超好运",
      title: "「羊」眉吐气 · 梦想顺利通关",
      desc: "去年酝酿已久的计划会在今年春天悄悄发芽，每一次勇敢迈出的一步，都会带你去往更好的风景。",
      quest: "给你的大目标拆出一个今天 5 分钟就能开干的小动作。",
      colorName: "柑橘橙光",
      color: "#FF9F43",
      code: 'dream.progress = "UNLOCKED"; retry.needed = false;',
    },
    {
      rarity: "PRO 稳稳幸福",
      title: "自由随心 · 看遍山海与日出",
      desc: "你的 2027 地图将点亮好几个新坐标！去吹海风、看雪山、尝当地小吃，收集一整年闪亮回忆。",
      quest: "收藏一个你今年超想去的城市或小众景点。",
      colorName: "晴天碧蓝",
      color: "#38BDF8",
      code: 'map.explore(["sea", "mountain", "cafe", "sunrise"]);',
    },
    {
      rarity: "SP 闪闪发光",
      title: "锦鲤附体 · 处处遇到小确幸",
      desc: "绿灯一路畅通，抢票意外成功，咖啡拉花刚好是一颗爱心，外卖总是比预期早到五分钟。",
      quest: "出门时留意身边一个让你会心一笑的小细节。",
      colorName: "薰衣草紫",
      color: "#A78BFA",
      code: 'serendipity.enable({ greenLights: true, extraFries: 2 });',
    },
    {
      rarity: "PRO 稳稳幸福",
      title: "松弛感拉满 · 不再急着内耗",
      desc: "学会和自己温柔和解，允许偶尔慢慢走。你的节奏本来就很棒，每一步都算数。",
      quest: "对着镜子夸自己一件最近做得特别棒的小事。",
      colorName: "奶油杏黄",
      color: "#FCD34D",
      code: 'mind.setMode("chill"); worries.forEach(w => w.archive());',
    },
    {
      rarity: "SSR 超好运",
      title: "灵感爆棚 · 创作高光时刻",
      desc: "无论是写字、做饭、剪片子还是敲代码，今年你做出的作品会连自己都忍不住反复欣赏。",
      quest: "花 15 分钟做一件纯粹出于「好玩」的小创作。",
      colorName: "电光莓粉",
      color: "#FB7185",
      code: 'creativity.boost(2.7); // side effects: pure joy',
    },
    {
      rarity: "PRO 稳稳幸福",
      title: "家常烟火 · 平安顺遂四季暖",
      desc: "窗外有四季更迭，屋里有灯火可亲。愿你所爱之人岁岁平安，餐桌永远热气腾腾。",
      quest: "和家人聊聊过年最想一起吃的那道拿手菜。",
      colorName: "暖灯琥珀",
      color: "#F59E0B",
      code: 'home.warmth = "MAX"; family.health = "ALL_GREEN";',
    },
    {
      rarity: "SP 闪闪发光",
      title: "学啥都会 · 技能树全线点亮",
      desc: "新的一年好奇心满格，困扰很久的知识点突然豁然开朗，解锁让你超有成就感的新本领。",
      quest: "挑一个你一直好奇的小技能，今天先看 5 分钟入门。",
      colorName: "薄荷苏打",
      color: "#2DD4BF",
      code: 'skills.levelUp({ speed: "2x", curiosity: Infinity });',
    },
    {
      rarity: "SSR 超好运",
      title: "人气满格 · 贵人一路相助",
      desc: "你的真诚和幽默会吸引来超多同频的伙伴，遇到卡壳时总有热心人刚好伸出援手。",
      quest: "真诚感谢一位最近帮过你的人，哪怕只是一个小忙。",
      colorName: "蜜桃泡泡",
      color: "#F9A8D4",
      code: 'karma.sync({ kindnessSent: "∞", kindnessBack: "∞" });',
    },
    {
      rarity: "PRO 稳稳幸福",
      title: "美食雷达 · 顿顿都是好味道",
      desc: "今年几乎不踩雷！街角新开的店超好吃，自己随手炒的菜香到邻居敲门，快乐就这么简单。",
      quest: "这周安排一顿你一直想吃却还没去打卡的美食。",
      colorName: "焦糖橙红",
      color: "#FB923C",
      code: 'food.recommend({ delicious: true, calories: "ignored" });',
    },
    {
      rarity: "SP 闪闪发光",
      title: "勇气加成 · 敢去试就一定赚",
      desc: "今年所有你犹豫要不要开启的新尝试，大概率都会带来比预期丰厚十倍的惊喜回报。",
      quest: "别等「完美时机」了，今天就发第一条草稿或迈第一步。",
      colorName: "极光青蓝",
      color: "#22D3EE",
      code: 'courage.try(() => startNewAdventure(2027));',
    },
    {
      rarity: "SSR 超好运",
      title: "笑口常开 · 快乐溢出屏幕",
      desc: "2027 的主线任务只有一条：认真体验快乐！愿你的笑声比新年烟花还响亮、还灿烂。",
      quest: "在本页狂按三下空格键，送自己一场私人烟花秀！",
      colorName: "彩虹糖金",
      color: "#FDE047",
      code: 'while (year === 2027) { smile(); celebrate(); }',
    },
    {
      rarity: "PRO 稳稳幸福",
      title: "节奏明快 · 忙时有光闲时有风",
      desc: "工作专注高效，休息彻底尽兴，再也不用把周末浪费在愧疚上，生活手感好到飞起。",
      quest: "提前把本周最期待的一件休息日活动写进日历。",
      colorName: "晴空丁香",
      color: "#C4B5FD",
      code: 'life.balance({ focus: "deep", rest: "guilt-free" });',
    },
    {
      rarity: "SP 闪闪发光",
      title: "好戏开场 · 最好的正在路上",
      desc: "把过往的温暖收进行囊，把期待交给眼前的每一天。你比自己想象中更闪闪发光！",
      quest: "写下一条心愿放飞孔明灯，让夜空替你保管这份期待。",
      colorName: "烟火玫瑰",
      color: "#F43F5E",
      code: 'export const story2027 = "better than ever";',
    },
  ];

  const CARD_MESSAGES = [
    "愿 2027 的每一天都像烟花一样绚烂，身体健康、烦恼清零，所有美好都如约而至！",
    "丁未羊年到，祝你喜气「羊」「羊」、口袋鼓鼓，代码少 Bug，笑声不断电！",
    "把 2026 的疲惫打包归档，把新年的阳光和好运全量上线。祝你岁岁欢愉，万事胜意！",
    "新的一年，愿你吃好睡香、自由热烈，有爱可依、有梦可追，眼里永远住着星星！",
    "2027 新年快乐！愿每一份真诚的付出都被温柔回馈，你值得世间所有可爱的好运。",
  ];

  const PAD_CONFIG = [
    { note: 523.25, color: ["#FFD166", "#FFF3B0", "#FF9F43"], label: "Do · 开心", shape: "ring" },
    { note: 587.33, color: ["#FF9F43", "#FFD166", "#FF5E62"], label: "Re · 好运", shape: "chrysanthemum" },
    { note: 659.25, color: ["#FF5E62", "#FF9966", "#FFD166"], label: "Mi · 团圆", shape: "heart" },
    { note: 783.99, color: ["#FF75A0", "#FFC2D4", "#FFD166"], label: "Sol · 发财", shape: "star" },
    { note: 880.0, color: ["#A78BFA", "#DDD6FE", "#FF75A0"], label: "La · 健康", shape: "ring" },
    { note: 1046.5, color: ["#56CCF2", "#B8F2FF", "#FFD166"], label: "Do+ · 暴富", shape: "star" },
    { action: "confetti", note: 1174.66, label: "礼花喷射" },
    { action: "finale", note: 1318.5, label: "大烟花齐放" },
  ];

  // Cheerful upbeat pentatonic New Year melody (padIndex, delayMs)
  const MELODY_SEQ = [
    [0, 0], [0, 260], [3, 520], [3, 780], [4, 1040], [4, 1300], [3, 1560],
    [2, 2020], [2, 2280], [1, 2540], [1, 2800], [0, 3060], [6, 3320],
    [3, 3780], [3, 4040], [5, 4300], [4, 4560], [3, 4820], [2, 5080], [1, 5340],
    [0, 5660], [2, 5880], [3, 6100], [5, 6340], [7, 6580],
  ];

  const JOKES = [
    "为什么 2027 程序员特别开心？因为农历是丁未「羊」年，终于可以「羊」眉吐气、再也不用「马」不停蹄改 Bug 了！",
    "新年许愿：希望我的钱包像 node_modules 一样越来越重，烦恼像 console.log 一样上线全清空。",
    "医生：你今年要多补充维生素。我：好的，我现在就多写点 Vitamin-Joy() 函数！",
    "2027 目标：早睡早起。进度：正在凌晨开心地放电子烟花。结论：先开心再说，计划支持热更新！",
  ];

  // === Storage helpers ===
  function safeGet(key, fallback) {
    try {
      const val = localStorage.getItem(key);
      return val === null ? fallback : val;
    } catch {
      return fallback;
    }
  }
  function safeSet(key, val) {
    try {
      localStorage.setItem(key, val);
    } catch {
      // Ignore storage quota / private mode issues
    }
  }

  // === State ===
  let fireworkCount = 0;
  let energyMilestone = 20;
  let fortuneCount = 0;
  let lastFortuneIdx = -1;
  let currentFortune = null;
  let wishes = [];
  try {
    wishes = JSON.parse(safeGet("ny2027_wishes", "[]"));
    if (!Array.isArray(wishes)) wishes = [];
  } catch {
    wishes = [];
  }
  let heroClickCount = 0;
  let heroClickTimer = null;
  let melodyPlaying = false;
  let melodyTimers = [];
  let posterStyle = "twilight";
  let cardMsgIdx = 0;
  let lastFocusedBeforeModal = null;

  // === DOM References ===
  const htmlEl = document.documentElement;
  const topbar = document.getElementById("topbar");
  const skyCanvas = document.getElementById("sky-canvas");
  const soundToggle = document.getElementById("sound-toggle");
  const soundLabel = document.getElementById("sound-label");
  const themeToggle = document.getElementById("theme-toggle");
  const themeLabel = document.getElementById("theme-label");
  const motionToggle = document.getElementById("motion-toggle");
  const motionLabel = document.getElementById("motion-label");

  const heroYearTrigger = document.getElementById("hero-year-trigger");
  const heroCodeLine = document.getElementById("hero-code-line");
  const btnLaunchFinale = document.getElementById("btn-launch-finale");
  const btnConfettiCannon = document.getElementById("btn-confetti-cannon");

  const statUptime = document.getElementById("stat-uptime");
  const statUptimeSub = document.getElementById("stat-uptime-sub");
  const statProgress = document.getElementById("stat-progress");
  const statProgressBar = document.getElementById("stat-progress-bar");
  const statLunar = document.getElementById("stat-lunar");
  const statLunarSub = document.getElementById("stat-lunar-sub");
  const statFireworks = document.getElementById("stat-fireworks");
  const statEnergyBar = document.getElementById("stat-energy-bar");
  const statEnergySub = document.getElementById("stat-energy-sub");
  const energyBadge = document.getElementById("energy-badge");
  const energyCard = document.querySelector(".stat-card--energy");

  const fortuneCard = document.getElementById("fortune-card");
  const fortuneCountEl = document.getElementById("fortune-count");
  const fortuneRarity = document.getElementById("fortune-rarity");
  const fortuneColorDot = document.getElementById("fortune-color-dot");
  const fortuneColorName = document.getElementById("fortune-color-name");
  const fortuneTitle = document.getElementById("fortune-title");
  const fortuneDesc = document.getElementById("fortune-desc");
  const fortuneQuest = document.getElementById("fortune-quest");
  const fortuneCode = document.getElementById("fortune-code");
  const btnDrawFortune = document.getElementById("btn-draw-fortune");
  const btnDrawLabel = document.getElementById("btn-draw-label");
  const btnCopyFortune = document.getElementById("btn-copy-fortune");

  const wishForm = document.getElementById("wish-form");
  const wishInput = document.getElementById("wish-input");
  const wishCountEl = document.getElementById("wish-count");
  const wishBuildStatus = document.getElementById("wish-build-status");
  const wishBuildText = document.getElementById("wish-build-text");
  const wishWall = document.getElementById("wish-wall");
  const btnClearWishes = document.getElementById("btn-clear-wishes");

  const padGrid = document.getElementById("pad-grid");
  const padButtons = Array.from(padGrid.querySelectorAll(".pad"));
  const btnPlayMelody = document.getElementById("btn-play-melody");
  const btnMelodyLabel = document.getElementById("btn-melody-label");
  const beatBars = Array.from(document.querySelectorAll("#beat-visualizer span"));

  const terminalLog = document.getElementById("terminal-log");
  const terminalForm = document.getElementById("terminal-form");
  const terminalInput = document.getElementById("terminal-input");

  const cardModal = document.getElementById("card-modal");
  const openCardModalBtn = document.getElementById("open-card-modal");
  const openCardSecondaryBtn = document.getElementById("btn-open-card-secondary");
  const closeCardModalBtn = document.getElementById("close-card-modal");
  const posterCanvas = document.getElementById("poster-canvas");
  const cardToInput = document.getElementById("card-to");
  const cardMsgInput = document.getElementById("card-msg");
  const cardFromInput = document.getElementById("card-from");
  const btnCycleMsg = document.getElementById("btn-cycle-msg");
  const btnDownloadPoster = document.getElementById("btn-download-poster");
  const btnCopyCardText = document.getElementById("btn-copy-card-text");
  const stylePickBtns = Array.from(document.querySelectorAll(".style-pick"));
  const toastRegion = document.getElementById("toast-region");

  // === Initialize FX Engine ===
  const skyFX = new window.SkyFXEngine(skyCanvas, onFireworkBurst);

  function onFireworkBurst() {
    fireworkCount += 1;
    statFireworks.textContent = String(fireworkCount);
    const level = Math.floor(fireworkCount / 20) + 1;
    const progress = (fireworkCount % 20) / 20;
    const isExactMilestone = fireworkCount > 0 && fireworkCount % 20 === 0;

    energyBadge.textContent = `Lv.${level}`;
    statEnergyBar.style.width = `${isExactMilestone ? 100 : progress * 100}%`;

    if (isExactMilestone) {
      energyCard.classList.add("is-maxed");
      statEnergySub.textContent = `解锁 Lv.${level} 彩虹大狂欢！`;
      showToast(`快乐能量满格！解锁 Lv.${level} 彩虹烟花狂欢`);
      skyFX.launchFinale(true);
      setTimeout(() => energyCard.classList.remove("is-maxed"), 3000);
    } else {
      const remain = 20 - (fireworkCount % 20);
      statEnergySub.textContent = `再放 ${remain} 发解锁 Lv.${level + 1} 彩虹大狂欢`;
    }
  }

  // === Toast ===
  function showToast(message) {
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = message;
    toastRegion.appendChild(el);
    setTimeout(() => {
      el.classList.add("is-leaving");
      setTimeout(() => el.remove(), 240);
    }, 2600);
  }

  // === Clipboard helper ===
  async function copyText(text, successMsg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(successMsg);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        showToast(successMsg);
      } catch {
        showToast("复制失败，请手动选中复制");
      }
      ta.remove();
    }
  }

  // === Theme, Sound, Motion Toggles ===
  function applyTheme(theme) {
    const normalized = theme === "carnival" ? "carnival" : "twilight";
    htmlEl.setAttribute("data-theme", normalized);
    skyFX.setTheme(normalized);
    themeToggle.setAttribute("aria-pressed", String(normalized === "carnival"));
    themeLabel.textContent = normalized === "carnival" ? "星夜" : "暖阳";
    safeSet("ny2027_theme", normalized);
  }

  const savedTheme = safeGet("ny2027_theme", "twilight");
  applyTheme(savedTheme);

  themeToggle.addEventListener("click", () => {
    const next = htmlEl.getAttribute("data-theme") === "carnival" ? "twilight" : "carnival";
    applyTheme(next);
    skyFX.fireConfetti(window.innerWidth * 0.5, 110, 32);
    showToast(next === "carnival" ? "已切换至「暖阳派对」主题" : "已切换至「星夜烟花」主题");
  });

  soundToggle.addEventListener("click", () => {
    const next = !window.JoyAudio.isEnabled();
    window.JoyAudio.setEnabled(next);
    soundToggle.setAttribute("aria-pressed", String(next));
    soundLabel.textContent = next ? "音效开" : "音效";
    showToast(next ? "音效已开启！敲敲节拍或点夜空试试" : "音效已静音");
  });

  let motionReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function updateMotionUI() {
    htmlEl.classList.toggle("reduce-motion", motionReduced);
    skyFX.setReducedMotion(motionReduced);
    motionToggle.setAttribute("aria-pressed", String(motionReduced));
    motionLabel.textContent = motionReduced ? "动态特效：精简" : "动态特效：开";
  }
  updateMotionUI();
  motionToggle.addEventListener("click", () => {
    motionReduced = !motionReduced;
    updateMotionUI();
    showToast(motionReduced ? "已开启精简动态模式，护眼更流畅" : "已恢复完整烟花动态效果");
  });

  // === Sticky header shadow ===
  window.addEventListener("scroll", () => {
    topbar.classList.toggle("is-scrolled", window.scrollY > 18);
  }, { passive: true });

  // === Click anywhere on sky/background to launch fireworks ===
  document.addEventListener("pointerdown", (e) => {
    if (!cardModal.hidden) return;
    const interactive = e.target.closest(
      "button, a, input, textarea, select, .glass-card, .topbar, .hero__year-wrap, .modal__panel, .code-toast"
    );
    if (interactive) return;
    skyFX.launchFirework(e.clientX, e.clientY, { big: Math.random() > 0.65 });
  });

  // === Hero interactions ===
  let codeLineIdx = 0;
  setInterval(() => {
    codeLineIdx = (codeLineIdx + 1) % HERO_CODE_LINES.length;
    heroCodeLine.textContent = HERO_CODE_LINES[codeLineIdx];
  }, 4200);

  heroYearTrigger.addEventListener("click", () => {
    heroYearTrigger.classList.remove("is-popping");
    void heroYearTrigger.offsetWidth;
    heroYearTrigger.classList.add("is-popping");
    const rect = heroYearTrigger.getBoundingClientRect();
    skyFX.launchFirework(rect.left + rect.width * 0.5, rect.top + 40, {
      big: true,
      shape: Math.random() > 0.5 ? "heart" : "star",
    });

    heroClickCount += 1;
    clearTimeout(heroClickTimer);
    heroClickTimer = setTimeout(() => { heroClickCount = 0; }, 2200);
    if (heroClickCount === 5) {
      heroClickCount = 0;
      skyFX.launchFinale(true);
      showToast("触发隐藏彩蛋！2027 彩虹烟花连发");
    }
  });

  btnLaunchFinale.addEventListener("click", () => {
    skyFX.launchFinale(false);
    showToast("漫天烟花已升空，2027 新年快乐！");
  });

  btnConfettiCannon.addEventListener("click", () => {
    skyFX.fireConfetti(window.innerWidth * 0.2, window.innerHeight * 0.58, 48);
    skyFX.fireConfetti(window.innerWidth * 0.8, window.innerHeight * 0.58, 48);
    showToast("快乐彩带已送达，接住好运！");
  });

  // === Live 2027 Telemetry Ticker ===
  const pad2 = (n) => String(Math.floor(n)).padStart(2, "0");
  const start2027 = new Date("2027-01-01T00:00:00+08:00").getTime();
  const end2027 = new Date("2028-01-01T00:00:00+08:00").getTime();
  const lunar2027 = new Date("2027-02-06T00:00:00+08:00").getTime();

  function formatDuration(ms) {
    const totalSec = Math.max(0, Math.floor(ms / 1000));
    const days = Math.floor(totalSec / 86400);
    const hrs = Math.floor((totalSec % 86400) / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;
    return `${days}天 ${pad2(hrs)}:${pad2(mins)}:${pad2(secs)}`;
  }

  function tickClock() {
    const now = Date.now();
    if (now >= start2027) {
      const elapsed = now - start2027;
      statUptime.textContent = formatDuration(elapsed);
      statUptimeSub.textContent = "自 2027-01-01 00:00:00 起 · 运行丝滑";
      const pct = Math.min(100, Math.max(0, (elapsed / (end2027 - start2027)) * 100));
      statProgress.textContent = `${pct.toFixed(5)}%`;
      statProgressBar.style.width = `${Math.max(1.2, pct)}%`;
    } else {
      statUptime.textContent = `T- ${formatDuration(start2027 - now)}`;
      statUptimeSub.textContent = "2027 即将闪亮上线";
      statProgress.textContent = "0.00000%";
      statProgressBar.style.width = "0%";
    }

    if (now < lunar2027) {
      statLunar.textContent = formatDuration(lunar2027 - now);
      statLunarSub.textContent = "农历正月初一 · 丁未火羊年";
    } else {
      statLunar.textContent = "春节已上线!";
      statLunarSub.textContent = "丁未羊年大吉 · 恭喜发财！";
    }
  }
  tickClock();
  setInterval(tickClock, 1000);

  // === Fortune Card Flipper ===
  function renderFortune(item) {
    fortuneRarity.textContent = item.rarity;
    fortuneColorDot.style.background = item.color;
    fortuneColorDot.style.boxShadow = `0 0 10px ${item.color}`;
    fortuneColorName.textContent = item.colorName;
    fortuneTitle.textContent = item.title;
    fortuneDesc.textContent = item.desc;
    fortuneQuest.textContent = item.quest;
    fortuneCode.textContent = item.code;
  }

  function drawFortune() {
    let idx = Math.floor(Math.random() * FORTUNES.length);
    if (idx === lastFortuneIdx) idx = (idx + 1) % FORTUNES.length;
    lastFortuneIdx = idx;
    currentFortune = FORTUNES[idx];

    fortuneCount += 1;
    fortuneCountEl.textContent = `已抽 ${fortuneCount} 次`;
    btnDrawLabel.textContent = "再抽一签";
    btnCopyFortune.disabled = false;

    const alreadyFlipped = fortuneCard.classList.contains("is-flipped");
    if (alreadyFlipped) {
      fortuneCard.classList.remove("is-flipped");
      setTimeout(() => {
        renderFortune(currentFortune);
        fortuneCard.classList.add("is-flipped");
      }, 280);
    } else {
      renderFortune(currentFortune);
      fortuneCard.classList.add("is-flipped");
    }

    if (window.JoyAudio) window.JoyAudio.playFortuneFanfare();
    const rect = btnDrawFortune.getBoundingClientRect();
    skyFX.fireConfetti(rect.left + rect.width / 2, rect.top, 26);
  }

  btnDrawFortune.addEventListener("click", drawFortune);
  btnCopyFortune.addEventListener("click", () => {
    if (!currentFortune) return;
    const text = `【2027 新年好运签 · ${currentFortune.rarity}】\n${currentFortune.title}\n${currentFortune.desc}\n今日快乐任务：${currentFortune.quest}\n${currentFortune.code}`;
    copyText(text, "好运签文已复制，快去分享吧！");
  });

  // === Wish Compiler & Lantern Wall ===
  const WISH_COLORS = ["#FFD166", "#FF75A0", "#56CCF2", "#34D399", "#FF9F43", "#A78BFA"];

  function renderWishWall() {
    wishWall.innerHTML = "";
    wishes.forEach((wish, idx) => {
      const li = document.createElement("li");
      li.className = "wish-tag";

      const dot = document.createElement("span");
      dot.className = "wish-tag__dot";
      dot.style.background = WISH_COLORS[idx % WISH_COLORS.length];
      dot.setAttribute("aria-hidden", "true");

      const textSpan = document.createElement("span");
      textSpan.textContent = wish.text;

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "wish-tag__del";
      delBtn.setAttribute("aria-label", `删除心愿：${wish.text}`);
      delBtn.textContent = "×";
      delBtn.addEventListener("click", () => {
        wishes.splice(idx, 1);
        safeSet("ny2027_wishes", JSON.stringify(wishes));
        renderWishWall();
      });

      li.append(dot, textSpan, delBtn);
      wishWall.appendChild(li);
    });
    wishCountEl.textContent = `已放飞 ${wishes.length} 盏`;
    btnClearWishes.hidden = wishes.length === 0;
  }

  function submitWish(rawText) {
    const clean = String(rawText || "").trim().slice(0, 28);
    if (!clean) {
      wishBuildText.textContent = "warn — 先写一句你的 2027 心愿再放飞吧";
      wishInput.focus();
      return;
    }

    wishBuildStatus.classList.add("is-building");
    wishBuildText.textContent = "> linting worries... 0 errors! 正在打包温暖灯笼...";
    wishInput.value = "";

    setTimeout(() => {
      wishes.unshift({ text: clean, ts: Date.now() });
      if (wishes.length > 24) wishes = wishes.slice(0, 24);
      safeSet("ny2027_wishes", JSON.stringify(wishes));
      renderWishWall();

      wishBuildStatus.classList.remove("is-building");
      wishBuildText.textContent = `done — 「${clean}」已成功部署至 2027 星空！`;

      skyFX.spawnWishLantern(clean);
      skyFX.launchFirework(window.innerWidth * (0.28 + Math.random() * 0.44), window.innerHeight * 0.28);
      showToast("心愿孔明灯已升空，祝你梦想成真！");
    }, 520);
  }

  wishForm.addEventListener("submit", (e) => {
    e.preventDefault();
    submitWish(wishInput.value);
  });

  document.querySelectorAll(".preset-chips .chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      wishInput.value = chip.getAttribute("data-wish") || "";
      wishInput.focus();
    });
  });

  btnClearWishes.addEventListener("click", () => {
    wishes = [];
    safeSet("ny2027_wishes", "[]");
    renderWishWall();
    wishBuildText.textContent = "cleared — 心愿墙已清空，重新许愿吧";
  });

  renderWishWall();

  // Launch 2 gentle ambient wishes on first load so the sky feels immediately festive
  setTimeout(() => {
    const sample = wishes[0] ? wishes[0].text : "2027 平安喜乐";
    skyFX.spawnWishLantern(sample);
  }, 1100);

  // === Beat Visualizer Helper ===
  function pulseBeatBars(seedIdx) {
    beatBars.forEach((bar, i) => {
      const dist = Math.abs(i - ((seedIdx * 3) % beatBars.length));
      const boost = Math.max(0.18, 1 - dist * 0.14) * (0.7 + Math.random() * 0.45);
      bar.style.height = `${Math.round(6 + boost * 22)}px`;
      bar.style.opacity = `${Math.min(1, 0.35 + boost * 0.65)}`;
    });
    clearTimeout(pulseBeatBars._timer);
    pulseBeatBars._timer = setTimeout(() => {
      beatBars.forEach((bar) => {
        bar.style.height = "6px";
        bar.style.opacity = "0.32";
      });
    }, 260);
  }

  // === Synth Pad ===
  function triggerPad(index, silentAudioAutoEnable = false) {
    const cfg = PAD_CONFIG[index];
    const btn = padButtons[index];
    if (!cfg || !btn) return;

    if (silentAudioAutoEnable && !window.JoyAudio.isEnabled()) {
      window.JoyAudio.setEnabled(true);
      soundToggle.setAttribute("aria-pressed", "true");
      soundLabel.textContent = "音效开";
    }

    btn.classList.add("is-active");
    setTimeout(() => btn.classList.remove("is-active"), 180);
    pulseBeatBars(index);

    if (cfg.action === "confetti") {
      skyFX.fireConfetti(window.innerWidth * 0.5, window.innerHeight * 0.65, 56);
    } else if (cfg.action === "finale") {
      skyFX.launchFinale(true);
    } else {
      window.JoyAudio.playChime(cfg.note, 0.62, 0.16, "triangle");
      const x = window.innerWidth * (0.15 + index * 0.13);
      const y = window.innerHeight * (0.18 + (index % 2) * 0.14);
      skyFX.launchFirework(x, y, { palette: cfg.color, shape: cfg.shape, quiet: false });
    }
  }

  padButtons.forEach((btn, idx) => {
    btn.addEventListener("click", () => triggerPad(idx, false));
  });

  function stopMelody() {
    melodyPlaying = false;
    melodyTimers.forEach((id) => clearTimeout(id));
    melodyTimers = [];
    btnMelodyLabel.textContent = "自动演奏快乐旋律";
  }

  btnPlayMelody.addEventListener("click", () => {
    if (melodyPlaying) {
      stopMelody();
      return;
    }
    if (!window.JoyAudio.isEnabled()) {
      window.JoyAudio.setEnabled(true);
      soundToggle.setAttribute("aria-pressed", "true");
      soundLabel.textContent = "音效开";
      showToast("已自动为你打开音效，欣赏快乐旋律");
    }
    melodyPlaying = true;
    btnMelodyLabel.textContent = "停止演奏";

    MELODY_SEQ.forEach(([padIdx, delay]) => {
      const id = setTimeout(() => {
        if (!melodyPlaying) return;
        triggerPad(padIdx, false);
      }, delay);
      melodyTimers.push(id);
    });

    const endId = setTimeout(() => stopMelody(), 7100);
    melodyTimers.push(endId);
  });

  // === Interactive Console ===
  function appendTermLine(text, kind = "info") {
    const line = document.createElement("div");
    line.className = `term-line term-line--${kind}`;
    line.textContent = text;
    terminalLog.appendChild(line);
    terminalLog.scrollTop = terminalLog.scrollHeight;
  }

  function runTerminalCmd(raw) {
    const trimmed = String(raw || "").trim();
    if (!trimmed) return;
    appendTermLine(`2027 › ${trimmed}`, "cmd");

    const [cmdRaw, ...rest] = trimmed.split(/\s+/);
    const cmd = cmdRaw.toLowerCase();
    const arg = rest.join(" ");

    switch (cmd) {
      case "help":
        appendTermLine("可用命令：joy | firework | party | wish <心愿> | fortune | coffee | joke | bug | matrix | date | theme | ls | clear", "info");
        break;
      case "joy":
      case "happy":
        appendTermLine("2027 新年快乐！正在为你全量推送阳光、好运与大大的拥抱。", "joy");
        skyFX.fireConfetti(window.innerWidth * 0.5, window.innerHeight * 0.5, 42);
        break;
      case "firework":
      case "fw":
        appendTermLine("砰！定制烟花已升空，愿你的 2027 一样璀璨！", "ok");
        skyFX.launchFirework(undefined, undefined, { big: true, shape: "star" });
        skyFX.launchFirework(undefined, undefined, { big: true, shape: "heart" });
        break;
      case "party":
        appendTermLine("开启狂欢派对模式！准备迎接彩虹烟花雨...", "joy");
        skyFX.launchFinale(true);
        break;
      case "wish":
      case "lantern":
        if (!arg) {
          appendTermLine("用法：wish 家人健康平安（会把心愿挂上孔明灯飞走）", "muted");
        } else {
          submitWish(arg);
          appendTermLine(`已委托心愿编译器放飞：「${arg.slice(0, 28)}」`, "ok");
        }
        break;
      case "fortune":
        drawFortune();
        appendTermLine(`已为你翻开一张好运签：${currentFortune ? currentFortune.title : "SSR"}`, "joy");
        break;
      case "coffee":
        appendTermLine("已为你泡好一杯暖呼呼的拿铁，温度 62℃，烦恼溶解度 100%。", "ok");
        break;
      case "bug":
        appendTermLine("扫描 2027 运势代码... 未发现任何 Bug，只有满屏的惊喜彩蛋！", "ok");
        break;
      case "joke":
        appendTermLine(JOKES[Math.floor(Math.random() * JOKES.length)], "joy");
        break;
      case "matrix":
        appendTermLine("拒绝！2027 这么快乐的日子，才不要冷冰冰的绿色代码雨！送你一把彩色礼花。", "joy");
        skyFX.fireConfetti(window.innerWidth * 0.35, window.innerHeight * 0.55, 55);
        break;
      case "date":
        appendTermLine(`当前时间：${new Date().toLocaleString("zh-CN")} · 丁未羊年春节：2027-02-06`, "info");
        break;
      case "theme": {
        const next = htmlEl.getAttribute("data-theme") === "carnival" ? "twilight" : "carnival";
        applyTheme(next);
        appendTermLine(`主题已切换为：${next === "carnival" ? "暖阳派对" : "星夜烟花"}`, "ok");
        break;
      }
      case "ls":
        appendTermLine("health/  happiness/  family/  fortune.json  wishes.lantern  fireworks.canvas", "info");
        break;
      case "2027":
        appendTermLine("2027.0.0 — 喜气「羊」「羊」，健康常伴，快乐无上限！", "joy");
        skyFX.launchFinale(false);
        break;
      case "clear":
        terminalLog.innerHTML = "";
        break;
      default:
        appendTermLine(`收到「${trimmed}」，虽然不是内置命令，但我还是想祝你 2027 超级开心！（输入 help 查看彩蛋命令）`, "muted");
        skyFX.launchFirework();
    }
  }

  appendTermLine("欢迎来到 2027 快乐祝福终端 v2027.0", "ok");
  appendTermLine("系统状态：开心度 100% · 焦虑占用 0 MB · 丁未羊年喜气就绪", "info");
  appendTermLine("提示：点击上方快捷词，或输入 help 探索更多彩蛋命令", "muted");

  terminalForm.addEventListener("submit", (e) => {
    e.preventDefault();
    runTerminalCmd(terminalInput.value);
    terminalInput.value = "";
  });

  document.querySelectorAll(".term-pill").forEach((pill) => {
    pill.addEventListener("click", () => runTerminalCmd(pill.getAttribute("data-cmd")));
  });

  // === Greeting Card Poster Studio (1080x1440 PNG) ===
  function wrapCanvasText(ctx, text, maxWidth) {
    const chars = Array.from(text);
    const lines = [];
    let current = "";
    for (const ch of chars) {
      if (ch === "\n") {
        lines.push(current);
        current = "";
        continue;
      }
      const test = current + ch;
      if (ctx.measureText(test).width > maxWidth && current) {
        lines.push(current);
        current = ch;
      } else {
        current = test;
      }
    }
    if (current) lines.push(current);
    return lines;
  }

  function drawPoster() {
    const ctx = posterCanvas.getContext("2d");
    const W = 1080;
    const H = 1440;
    const recipient = (cardToInput.value.trim() || "亲爱的你").slice(0, 16);
    const message = (cardMsgInput.value.trim() || CARD_MESSAGES[0]).slice(0, 80);
    const sender = (cardFromInput.value.trim() || "一个想你开心的人").slice(0, 16);

    const themes = {
      twilight: {
        bg1: "#160E2F",
        bg2: "#2C1647",
        bg3: "#1B1E4B",
        glow1: "rgba(255, 209, 102, 0.34)",
        glow2: "rgba(255, 94, 126, 0.3)",
        ink: "#FFF9F0",
        sub: "#E6DAF6",
        accent: "#FFD166",
        accent2: "#FF75A0",
        cardBg: "rgba(22, 14, 46, 0.74)",
        cardBorder: "rgba(255, 214, 130, 0.38)",
        fwColors: ["#FFD166", "#FF75A0", "#56CCF2", "#FF9F43"],
      },
      coral: {
        bg1: "#FFF5EB",
        bg2: "#FFE3E8",
        bg3: "#FFF9E6",
        glow1: "rgba(255, 166, 43, 0.38)",
        glow2: "rgba(255, 94, 98, 0.25)",
        ink: "#26163C",
        sub: "#57436D",
        accent: "#E11D48",
        accent2: "#EA580C",
        cardBg: "rgba(255, 255, 255, 0.88)",
        cardBorder: "rgba(225, 29, 72, 0.28)",
        fwColors: ["#E11D48", "#F59E0B", "#EC4899", "#0284C7"],
      },
      aurora: {
        bg1: "#0F1E3A",
        bg2: "#1C2E5A",
        bg3: "#2A1B4E",
        glow1: "rgba(52, 211, 153, 0.34)",
        glow2: "rgba(86, 204, 242, 0.32)",
        ink: "#F8FDFF",
        sub: "#D1F0FA",
        accent: "#5CE1E6",
        accent2: "#FFD166",
        cardBg: "rgba(15, 28, 56, 0.74)",
        cardBorder: "rgba(92, 225, 230, 0.42)",
        fwColors: ["#34D399", "#56CCF2", "#FFD166", "#A78BFA"],
      },
    };
    const t = themes[posterStyle] || themes.twilight;

    // Background gradient
    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, t.bg1);
    bg.addColorStop(0.55, t.bg2);
    bg.addColorStop(1, t.bg3);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Subtle tech dot grid
    ctx.fillStyle = posterStyle === "coral" ? "rgba(180,90,70,0.09)" : "rgba(255,240,210,0.07)";
    for (let gx = 48; gx < W; gx += 48) {
      for (let gy = 48; gy < H; gy += 48) {
        ctx.beginPath();
        ctx.arc(gx, gy, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Warm radial blooms
    const g1 = ctx.createRadialGradient(200, 220, 20, 200, 220, 480);
    g1.addColorStop(0, t.glow1);
    g1.addColorStop(1, "transparent");
    ctx.fillStyle = g1;
    ctx.fillRect(0, 0, W, H);

    const g2 = ctx.createRadialGradient(880, 1180, 20, 880, 1180, 520);
    g2.addColorStop(0, t.glow2);
    g2.addColorStop(1, "transparent");
    ctx.fillStyle = g2;
    ctx.fillRect(0, 0, W, H);

    // Stylized geometric firework bursts
    function drawBurst(cx, cy, radius, color, rays) {
      ctx.save();
      ctx.translate(cx, cy);
      for (let i = 0; i < rays; i++) {
        const ang = (Math.PI * 2 * i) / rays;
        ctx.strokeStyle = color;
        ctx.lineWidth = i % 2 === 0 ? 5 : 3;
        ctx.lineCap = "round";
        ctx.globalAlpha = 0.72;
        ctx.beginPath();
        ctx.moveTo(Math.cos(ang) * radius * 0.3, Math.sin(ang) * radius * 0.3);
        ctx.lineTo(Math.cos(ang) * radius, Math.sin(ang) * radius);
        ctx.stroke();

        ctx.fillStyle = color;
        ctx.globalAlpha = 0.92;
        ctx.beginPath();
        ctx.arc(Math.cos(ang) * (radius + 14), Math.sin(ang) * (radius + 14), i % 2 === 0 ? 5.5 : 3.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
    drawBurst(200, 250, 108, t.fwColors[0], 14);
    drawBurst(890, 305, 128, t.fwColors[1], 16);
    drawBurst(922, 1272, 74, t.fwColors[2], 12);
    drawBurst(154, 1276, 66, t.fwColors[3], 10);

    // Outer frame
    ctx.strokeStyle = t.cardBorder;
    ctx.lineWidth = 3;
    ctx.beginPath();
    skyFX.roundRect(ctx, 56, 56, W - 112, H - 112, 48);
    ctx.stroke();

    // Top badge
    ctx.fillStyle = t.cardBg;
    ctx.strokeStyle = t.cardBorder;
    ctx.lineWidth = 2;
    skyFX.roundRect(ctx, W / 2 - 220, 116, 440, 58, 29);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = t.accent;
    ctx.font = '600 24px "JetBrains Mono", monospace';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("v2027.0 · 丁未羊年快乐", W / 2, 146);

    // Giant 2027
    const yearGrad = ctx.createLinearGradient(220, 260, 860, 480);
    yearGrad.addColorStop(0, posterStyle === "coral" ? "#E11D48" : "#FFF6D6");
    yearGrad.addColorStop(0.5, t.accent);
    yearGrad.addColorStop(1, t.accent2);
    ctx.fillStyle = yearGrad;
    ctx.font = '700 248px "Fredoka", "Space Grotesk", system-ui, sans-serif';
    ctx.fillText("2027", W / 2, 390);

    // Greeting title
    ctx.fillStyle = t.ink;
    ctx.font = '700 66px "PingFang SC", "Microsoft YaHei UI", sans-serif';
    ctx.fillText("新 年 快 乐", W / 2, 540);

    ctx.fillStyle = t.accent;
    ctx.font = '600 30px "JetBrains Mono", monospace';
    ctx.fillText("HAPPY NEW YEAR · JOY++", W / 2, 608);

    // Message Card
    ctx.fillStyle = t.cardBg;
    ctx.strokeStyle = t.cardBorder;
    ctx.lineWidth = 2.5;
    skyFX.roundRect(ctx, 118, 690, W - 236, 460, 36);
    ctx.fill();
    ctx.stroke();

    // Recipient
    ctx.textAlign = "left";
    ctx.fillStyle = t.accent;
    ctx.font = '700 40px "PingFang SC", "Microsoft YaHei UI", sans-serif';
    ctx.fillText(`致：${recipient}`, 176, 774);

    // Wrapped blessing text
    ctx.fillStyle = t.ink;
    ctx.font = '500 38px "PingFang SC", "Microsoft YaHei UI", sans-serif';
    const lines = wrapCanvasText(ctx, message, W - 352);
    lines.slice(0, 4).forEach((ln, idx) => {
      ctx.fillText(ln, 176, 862 + idx * 62);
    });

    // Sender
    ctx.textAlign = "right";
    ctx.fillStyle = t.sub;
    ctx.font = '600 34px "PingFang SC", "Microsoft YaHei UI", sans-serif';
    ctx.fillText(`—— ${sender}`, W - 176, 1094);

    // Footer stamp
    ctx.textAlign = "center";
    ctx.fillStyle = t.sub;
    ctx.font = '500 24px "JetBrains Mono", monospace';
    ctx.fillText("deploy(2027, { joy: Infinity, worries: 0 });", W / 2, 1264);

    ctx.fillStyle = t.accent;
    ctx.font = '600 26px "PingFang SC", "Microsoft YaHei UI", sans-serif';
    ctx.fillText("愿你新的一年 · 平安喜乐 · 闪闪发光", W / 2, 1318);
  }

  function openCardModal() {
    lastFocusedBeforeModal = document.activeElement;
    cardModal.hidden = false;
    document.body.style.overflow = "hidden";
    drawPoster();
    closeCardModalBtn.focus();
  }

  function closeCardModal() {
    cardModal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === "function") {
      lastFocusedBeforeModal.focus();
    }
  }

  openCardModalBtn.addEventListener("click", openCardModal);
  openCardSecondaryBtn.addEventListener("click", openCardModal);
  closeCardModalBtn.addEventListener("click", closeCardModal);
  cardModal.addEventListener("click", (e) => {
    if (e.target && e.target.getAttribute("data-close-modal") === "true") {
      closeCardModal();
    }
  });

  [cardToInput, cardMsgInput, cardFromInput].forEach((el) => {
    el.addEventListener("input", drawPoster);
  });

  btnCycleMsg.addEventListener("click", () => {
    cardMsgIdx = (cardMsgIdx + 1) % CARD_MESSAGES.length;
    cardMsgInput.value = CARD_MESSAGES[cardMsgIdx];
    drawPoster();
  });

  stylePickBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      stylePickBtns.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      posterStyle = btn.getAttribute("data-poster-style") || "twilight";
      drawPoster();
    });
  });

  btnDownloadPoster.addEventListener("click", () => {
    drawPoster();
    const link = document.createElement("a");
    link.download = `Happy-New-Year-2027-${Date.now()}.png`;
    link.href = posterCanvas.toDataURL("image/png");
    link.click();
    skyFX.fireConfetti(window.innerWidth * 0.5, window.innerHeight * 0.5, 44);
    showToast("高清 2027 贺卡已开始下载！");
  });

  btnCopyCardText.addEventListener("click", () => {
    const to = cardToInput.value.trim() || "亲爱的你";
    const msg = cardMsgInput.value.trim() || CARD_MESSAGES[0];
    const from = cardFromInput.value.trim() || "你的朋友";
    copyText(`致 ${to}：\n${msg}\n—— ${from}\n#2027新年快乐 #丁未羊年大吉`, "贺卡祝福语已复制！");
  });

  // === Keyboard shortcuts & Konami Easter Egg ===
  const KONAMI = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
  let konamiIdx = 0;

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !cardModal.hidden) {
      closeCardModal();
      return;
    }

    // Track Konami code anywhere
    const expected = KONAMI[konamiIdx];
    if (e.key.toLowerCase() === expected.toLowerCase()) {
      konamiIdx += 1;
      if (konamiIdx === KONAMI.length) {
        konamiIdx = 0;
        skyFX.launchFinale(true);
        showToast("KONAMI 彩蛋已解锁！2027 超级彩虹派对！");
        appendTermLine("★ KONAMI CODE ACTIVATED — 快乐值溢出屏幕啦！", "joy");
      }
    } else {
      konamiIdx = 0;
    }

    const activeTag = document.activeElement ? document.activeElement.tagName : "";
    const inField = activeTag === "INPUT" || activeTag === "TEXTAREA" || activeTag === "SELECT";
    if (inField || !cardModal.hidden) return;

    if (e.code === "Space" && activeTag !== "BUTTON" && activeTag !== "A") {
      e.preventDefault();
      skyFX.launchFirework(undefined, undefined, { big: Math.random() > 0.4 });
      return;
    }

    if (/^[1-8]$/.test(e.key)) {
      triggerPad(Number(e.key) - 1, false);
    }
  });

  // === Opening Celebratory Welcome Burst ===
  setTimeout(() => {
    skyFX.launchFirework(window.innerWidth * 0.22, window.innerHeight * 0.24, { big: true, quiet: true });
  }, 350);
  setTimeout(() => {
    skyFX.launchFirework(window.innerWidth * 0.78, window.innerHeight * 0.22, { big: true, quiet: true });
  }, 750);
  setTimeout(() => {
    skyFX.launchFirework(window.innerWidth * 0.5, window.innerHeight * 0.17, { big: true, shape: "star", quiet: true });
  }, 1150);
})();
