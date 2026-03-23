// Calm Feelings & My Day mini games
let currentLanguage = "en";

const uiTexts = {
  appTitle: { en: "Feelings & My Day", zh: "情绪和我的一天" },
  appSubtitle: {
    en: "A calm game about emotions and daily routines.",
    zh: "一个关于情绪和每天生活步骤的安静小游戏。",
  },
  modeFeelings: { en: "Feelings", zh: "情绪" },
  modeRoutine: { en: "My Day", zh: "我的一天" },
  feelingsHelp: {
    en: "Tap the face that matches the feeling word.",
    zh: "点选和情绪词一样的表情脸。",
  },
  feelingsPromptLabel: {
    en: "Find this feeling:",
    zh: "找到这种情绪：",
  },
  feelingsNextButton: { en: "New Feeling", zh: "下一种情绪" },
  routineTitle: { en: "My Day", zh: "我的一天" },
  routineHelp: {
    en: "Tap the cards in the order that you like to do these things.",
    zh: "按你做事情的顺序点选卡片。",
  },
  routinePromptLabel: { en: "Routine:", zh: "步骤：" },
  routineResetButton: { en: "Try Again", zh: "再来一次" },
  routineNextGameButton: { en: "Next game", zh: "下一个游戏" },
  feelingsMessageCorrect: {
    en: "Nice job! You found the feeling.",
    zh: "做得好！你找到了这种情绪。",
  },
  feelingsMessageWrong: {
    en: "That is a different feeling. You can try again.",
    zh: "这是一种不同的情绪，可以再试一次。",
  },
  routineMessageNext: {
    en: "Great! Now choose what comes next.",
    zh: "很好！现在选接下来要做的事情。",
  },
  routineMessageDone: {
    en: "Wonderful! You finished this routine.",
    zh: "太棒了！你完成了这一组步骤。",
  },
  routineMessageWrong: {
    en: "That happens at a different time.",
    zh: "这一步应该在别的时候做哦。",
  },
};

const feelings = [
  { key: "happy", emoji: "😊", word: { en: "Happy", zh: "开心" } },
  { key: "sad", emoji: "😢", word: { en: "Sad", zh: "难过" } },
  { key: "angry", emoji: "😠", word: { en: "Angry", zh: "生气" } },
  { key: "scared", emoji: "😨", word: { en: "Scared", zh: "害怕" } },
  { key: "tired", emoji: "😴", word: { en: "Tired", zh: "累了" } },
  { key: "excited", emoji: "🤩", word: { en: "Excited", zh: "兴奋" } },
  { key: "calm", emoji: "😌", word: { en: "Calm", zh: "平静" } },
  { key: "worried", emoji: "😟", word: { en: "Worried", zh: "担心" } },
  { key: "proud", emoji: "😌", word: { en: "Proud", zh: "骄傲" } },
  { key: "frustrated", emoji: "😣", word: { en: "Frustrated", zh: "挫折" } },
  { key: "confused", emoji: "😕", word: { en: "Confused", zh: "困惑" } },
  { key: "lonely", emoji: "🥺", word: { en: "Lonely", zh: "孤单" } },
];

const extraEmojis = ["🙂", "🙃", "😐", "😇", "🤔", "😌"];

const routineGames = [
  {
    id: "morning",
    name: { en: "Morning steps", zh: "早晨步骤" },
    steps: [
      { id: "wake", emoji: "⏰", label: { en: "Wake up", zh: "起床" } },
      { id: "toilet", emoji: "🚽", label: { en: "Toilet", zh: "上厕所" } },
      {
        id: "brush",
        emoji: "🪥",
        label: { en: "Brush teeth", zh: "刷牙" },
      },
      {
        id: "dress",
        emoji: "👕",
        label: { en: "Get dressed", zh: "穿衣服" },
      },
      {
        id: "breakfast",
        emoji: "🥣",
        label: { en: "Eat breakfast", zh: "吃早饭" },
      },
    ],
  },
  {
    id: "school_morning",
    name: { en: "Going to school", zh: "去学校" },
    steps: [
      { id: "bag", emoji: "🎒", label: { en: "Pack my bag", zh: "收拾书包" } },
      {
        id: "shoes",
        emoji: "👟",
        label: { en: "Put on shoes", zh: "穿鞋子" },
      },
      {
        id: "door",
        emoji: "🚪",
        label: { en: "Go to the door", zh: "走到门口" },
      },
      {
        id: "car",
        emoji: "🚗",
        label: { en: "Ride in the car", zh: "坐车" },
      },
      {
        id: "school",
        emoji: "🏫",
        label: { en: "Arrive at school", zh: "到学校" },
      },
    ],
  },
  {
    id: "class_start",
    name: { en: "Start of class", zh: "开始上课" },
    steps: [
      { id: "hello", emoji: "👋", label: { en: "Say hello", zh: "打招呼" } },
      {
        id: "seat",
        emoji: "🪑",
        label: { en: "Sit in my seat", zh: "坐好" },
      },
      {
        id: "listen",
        emoji: "👂",
        label: { en: "Listen to teacher", zh: "听老师说" },
      },
      {
        id: "book",
        emoji: "📖",
        label: { en: "Open my book", zh: "打开书本" },
      },
      {
        id: "write",
        emoji: "✏️",
        label: { en: "Write on my paper", zh: "在纸上写" },
      },
    ],
  },
  {
    id: "study",
    name: { en: "Study time", zh: "学习时间" },
    steps: [
      { id: "desk", emoji: "🪑", label: { en: "Sit at desk", zh: "坐在桌前" } },
      {
        id: "books",
        emoji: "📚",
        label: { en: "Look at my books", zh: "看书本" },
      },
      {
        id: "task",
        emoji: "🧩",
        label: { en: "Do my work", zh: "做作业" },
      },
      {
        id: "check",
        emoji: "✅",
        label: { en: "Check my work", zh: "检查作业" },
      },
      {
        id: "put_away",
        emoji: "📦",
        label: { en: "Put things away", zh: "把东西收好" },
      },
    ],
  },
  {
    id: "lunch",
    name: { en: "Lunch time", zh: "午饭时间" },
    steps: [
      {
        id: "wash",
        emoji: "🧼",
        label: { en: "Wash my hands", zh: "洗手" },
      },
      {
        id: "tray",
        emoji: "🍽️",
        label: { en: "Get my lunch", zh: "拿午饭" },
      },
      {
        id: "sit",
        emoji: "🪑",
        label: { en: "Sit at the table", zh: "坐在桌边" },
      },
      {
        id: "eat",
        emoji: "🥪",
        label: { en: "Eat my food", zh: "吃东西" },
      },
      {
        id: "clean",
        emoji: "🧽",
        label: { en: "Clean my place", zh: "收拾桌面" },
      },
    ],
  },
  {
    id: "playground",
    name: { en: "Playground time", zh: "操场时间" },
    steps: [
      {
        id: "outside",
        emoji: "🌤️",
        label: { en: "Go outside", zh: "到外面去" },
      },
      {
        id: "ask_friend",
        emoji: "🗣️",
        label: { en: "Ask to play", zh: "问要不要一起玩" },
      },
      {
        id: "take_turns",
        emoji: "🔁",
        label: { en: "Take turns", zh: "轮流玩" },
      },
      {
        id: "share",
        emoji: "🤝",
        label: { en: "Share toys", zh: "分享玩具" },
      },
      {
        id: "line_up",
        emoji: "📏",
        label: { en: "Line up to go in", zh: "排队回教室" },
      },
    ],
  },
  {
    id: "after_school",
    name: { en: "After school", zh: "放学后" },
    steps: [
      {
        id: "pack_bag",
        emoji: "🎒",
        label: { en: "Pack my bag", zh: "收拾书包" },
      },
      {
        id: "goodbye",
        emoji: "👋",
        label: { en: "Say goodbye", zh: "说再见" },
      },
      {
        id: "car_home",
        emoji: "🚗",
        label: { en: "Ride home", zh: "坐车回家" },
      },
      {
        id: "snack",
        emoji: "🍎",
        label: { en: "Have a snack", zh: "吃点心" },
      },
      {
        id: "relax",
        emoji: "😌",
        label: { en: "Quiet relax time", zh: "安静放松一下" },
      },
    ],
  },
  {
    id: "toys",
    name: { en: "Toy time", zh: "玩玩具时间" },
    steps: [
      {
        id: "pick_toy",
        emoji: "🧸",
        label: { en: "Pick a toy", zh: "选一个玩具" },
      },
      {
        id: "play_mat",
        emoji: "🟦",
        label: { en: "Sit on play mat", zh: "坐在游戏垫上" },
      },
      {
        id: "build",
        emoji: "🧱",
        label: { en: "Build or pretend", zh: "搭建或假装游戏" },
      },
      {
        id: "share_toy",
        emoji: "🤲",
        label: { en: "Share my toy", zh: "分享玩具" },
      },
      {
        id: "put_away_toys",
        emoji: "🧺",
        label: { en: "Put toys away", zh: "把玩具收好" },
      },
    ],
  },
  {
    id: "evening",
    name: { en: "Evening steps", zh: "晚上步骤" },
    steps: [
      {
        id: "dinner",
        emoji: "🍽️",
        label: { en: "Eat dinner", zh: "吃晚饭" },
      },
      {
        id: "talk",
        emoji: "💬",
        label: { en: "Talk with family", zh: "和家人聊天" },
      },
      {
        id: "screen_time",
        emoji: "📺",
        label: { en: "Short screen time", zh: "看一会儿屏幕" },
      },
      {
        id: "play",
        emoji: "🧩",
        label: { en: "Quiet play", zh: "安静玩一会儿" },
      },
      {
        id: "tidy",
        emoji: "🧹",
        label: { en: "Tidy the room", zh: "整理房间" },
      },
    ],
  },
  {
    id: "wash_up",
    name: { en: "Wash up", zh: "洗漱" },
    steps: [
      {
        id: "bath",
        emoji: "🛁",
        label: { en: "Bath or shower", zh: "洗澡或淋浴" },
      },
      {
        id: "soap",
        emoji: "🧴",
        label: { en: "Use soap", zh: "抹上香皂" },
      },
      {
        id: "rinse",
        emoji: "🚿",
        label: { en: "Rinse off", zh: "冲洗干净" },
      },
      {
        id: "towel",
        emoji: "🧻",
        label: { en: "Dry with towel", zh: "用毛巾擦干" },
      },
      {
        id: "pjs",
        emoji: "🩳",
        label: { en: "Put on pajamas", zh: "穿上睡衣" },
      },
    ],
  },
  {
    id: "bedtime",
    name: { en: "Bedtime", zh: "睡觉时间" },
    steps: [
      {
        id: "brush_teeth",
        emoji: "🪥",
        label: { en: "Brush teeth", zh: "刷牙" },
      },
      {
        id: "story",
        emoji: "📚",
        label: { en: "Read a story", zh: "听故事" },
      },
      {
        id: "hug",
        emoji: "🤗",
        label: { en: "Hug goodnight", zh: "抱一抱说晚安" },
      },
      {
        id: "lights",
        emoji: "💡",
        label: { en: "Turn off lights", zh: "关灯" },
      },
      {
        id: "sleep",
        emoji: "😴",
        label: { en: "Go to sleep", zh: "睡觉" },
      },
    ],
  },
  {
    id: "weekend_fun",
    name: { en: "Weekend fun", zh: "周末玩耍" },
    steps: [
      {
        id: "park",
        emoji: "🏞️",
        label: { en: "Go to the park", zh: "去公园" },
      },
      {
        id: "swing",
        emoji: "🪁",
        label: { en: "Play on swings", zh: "玩秋千" },
      },
      {
        id: "picnic",
        emoji: "🧺",
        label: { en: "Have a picnic", zh: "野餐" },
      },
      {
        id: "game",
        emoji: "🎲",
        label: { en: "Play a game", zh: "玩游戏" },
      },
      {
        id: "home",
        emoji: "🏠",
        label: { en: "Go back home", zh: "回家" },
      },
    ],
  },
  {
    id: "tourist",
    name: { en: "Tourist day", zh: "旅游一天" },
    steps: [
      {
        id: "map",
        emoji: "🗺️",
        label: { en: "Look at the map", zh: "看地图" },
      },
      {
        id: "bus",
        emoji: "🚌",
        label: { en: "Take the bus", zh: "坐公交车" },
      },
      {
        id: "museum",
        emoji: "🏛️",
        label: { en: "Visit the museum", zh: "参观博物馆" },
      },
      {
        id: "photo",
        emoji: "📸",
        label: { en: "Take a photo", zh: "拍照片" },
      },
      {
        id: "icecream",
        emoji: "🍦",
        label: { en: "Eat ice cream", zh: "吃冰激凌" },
      },
    ],
  },
];

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function initModeSwitching() {
  const buttons = Array.from(document.querySelectorAll(".mode-button"));
  const modes = {
    feelings: document.getElementById("feelings-mode"),
    routine: document.getElementById("routine-mode"),
  };

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.dataset.mode;

      buttons.forEach((b) => b.classList.remove("mode-button--active"));
      btn.classList.add("mode-button--active");

      Object.values(modes).forEach((section) =>
        section.classList.remove("mode--active")
      );
      modes[mode].classList.add("mode--active");
    });
  });

  if (buttons[0]) {
    buttons[0].classList.add("mode-button--active");
  }
}

function initLanguageSwitching() {
  const buttons = Array.from(document.querySelectorAll(".lang-button"));

  function applyLanguage(lang) {
    currentLanguage = lang;

    buttons.forEach((btn) =>
      btn.classList.toggle("lang-button--active", btn.dataset.lang === lang)
    );

    const appTitle = document.getElementById("app-title");
    const appSubtitle = document.getElementById("app-subtitle");
    const feelingsTitle = document.getElementById("feelings-title");
    const feelingsHelp = document.getElementById("feelings-help");
    const feelingsPromptLabel = document.getElementById(
      "feelings-prompt-label"
    );
    const feelingsNext = document.getElementById("feelings-next");
    const routineTitle = document.getElementById("routine-title");
    const routineHelp = document.getElementById("routine-help");
    const routinePromptLabel = document.getElementById("routine-prompt-label");
    const routineReset = document.getElementById("routine-reset");
    const routineNextGame = document.getElementById("routine-next-game");
    const modeButtons = Array.from(document.querySelectorAll(".mode-button"));

    if (appTitle) appTitle.textContent = uiTexts.appTitle[lang];
    if (appSubtitle) appSubtitle.textContent = uiTexts.appSubtitle[lang];
    if (feelingsTitle)
      feelingsTitle.textContent = uiTexts.modeFeelings[lang];
    if (feelingsHelp) feelingsHelp.textContent = uiTexts.feelingsHelp[lang];
    if (feelingsPromptLabel)
      feelingsPromptLabel.textContent = uiTexts.feelingsPromptLabel[lang];
    if (feelingsNext)
      feelingsNext.textContent = uiTexts.feelingsNextButton[lang];

    if (routineTitle) routineTitle.textContent = uiTexts.routineTitle[lang];
    if (routineHelp) routineHelp.textContent = uiTexts.routineHelp[lang];
    if (routinePromptLabel)
      routinePromptLabel.textContent = uiTexts.routinePromptLabel[lang];
    if (routineReset)
      routineReset.textContent = uiTexts.routineResetButton[lang];
    if (routineNextGame)
      routineNextGame.textContent = uiTexts.routineNextGameButton[lang];

    if (modeButtons[0])
      modeButtons[0].textContent = uiTexts.modeFeelings[lang];
    if (modeButtons[1])
      modeButtons[1].textContent = uiTexts.modeRoutine[lang];

    if (window.refreshFeelingsLanguage) {
      window.refreshFeelingsLanguage();
    }
    if (window.refreshRoutineLanguage) {
      window.refreshRoutineLanguage();
    }
  }

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.dataset.lang || "en";
      applyLanguage(lang);
    });
  });

  applyLanguage(currentLanguage);
}

function initFeelingsGame() {
  const wordEl = document.getElementById("feeling-word");
  const cardsRoot = document.getElementById("feeling-cards");
  const messageEl = document.getElementById("feeling-message");
  const nextBtn = document.getElementById("feelings-next");

  let currentTarget = null;

  function setMessage(text, good) {
    messageEl.textContent = text;
    messageEl.classList.remove("message--good", "message--bad");
    if (good === true) messageEl.classList.add("message--good");
    if (good === false) messageEl.classList.add("message--bad");
  }

  function buildRound() {
    const feeling = feelings[Math.floor(Math.random() * feelings.length)];
    currentTarget = feeling;
    wordEl.textContent = feeling.word[currentLanguage];
    setMessage("", null);

    const wrongOptions = shuffle(
      feelings.filter((f) => f.key !== feeling.key)
    ).slice(0, 2);

    const options = shuffle([feeling, ...wrongOptions]).map((opt, index) => {
      const emoji =
        opt.key === feeling.key
          ? opt.emoji
          : extraEmojis[
              (index + Math.floor(Math.random() * 5)) % extraEmojis.length
            ] || opt.emoji;
      return { ...opt, emoji };
    });

    cardsRoot.innerHTML = "";
    options.forEach((opt) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "face-card";
      card.innerHTML = `
        <span class="face-emoji" aria-hidden="true">${opt.emoji}</span>
        <span class="face-label">${opt.word[currentLanguage]}</span>
      `;

      card.addEventListener("click", () => {
        const correct = opt.key === currentTarget.key;
        setMessage(
          correct
            ? uiTexts.feelingsMessageCorrect[currentLanguage]
            : uiTexts.feelingsMessageWrong[currentLanguage],
          correct
        );

        Array.from(cardsRoot.children).forEach((node) =>
          node.classList.remove("face-card--correct", "face-card--wrong")
        );
        card.classList.add(
          correct ? "face-card--correct" : "face-card--wrong"
        );
      });

      cardsRoot.appendChild(card);
    });
  }

  nextBtn.addEventListener("click", buildRound);
  buildRound();

  window.refreshFeelingsLanguage = () => {
    buildRound();
  };
}

function initRoutineGame() {
  const cardsRoot = document.getElementById("routine-cards");
  const messageEl = document.getElementById("routine-message");
  const resetBtn = document.getElementById("routine-reset");
  const nextGameBtn = document.getElementById("routine-next-game");
  const routineNameEl = document.getElementById("routine-name");

  let gameIndex = 0;
  let stepIndex = 0;
  let clickCount = 0;

  function currentGame() {
    return routineGames[gameIndex];
  }

  function clearMessage() {
    messageEl.textContent = "";
    messageEl.classList.remove("message--good", "message--bad");
  }

  function setMessage(text, good) {
    messageEl.textContent = text;
    messageEl.classList.remove("message--good", "message--bad");
    if (good === true) messageEl.classList.add("message--good");
    if (good === false) messageEl.classList.add("message--bad");
  }

  function resetGame() {
    stepIndex = 0;
    clickCount = 0;
    clearMessage();
    nextGameBtn.style.display = "none";
    renderCards();
  }

  function renderCards() {
    const game = currentGame();
    routineNameEl.textContent = game.name[currentLanguage];

    cardsRoot.innerHTML = "";
    const shuffled = shuffle(game.steps);

    shuffled.forEach((step) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "routine-card";
      card.dataset.id = step.id;
      card.innerHTML = `
        <span class="routine-title">${step.label[currentLanguage]}</span>
        <span class="routine-icon" aria-hidden="true">${step.emoji}</span>
        <span class="routine-step-label"></span>
      `;
      cardsRoot.appendChild(card);
    });

    updateHighlights();
  }

  function updateHighlights() {
    const cards = Array.from(cardsRoot.children);
    cards.forEach((card) => {
      card.classList.remove(
        "routine-card--current",
        "routine-card--done",
        "routine-card--wrong"
      );
    });

    const game = currentGame();
    const targetStep = game.steps[stepIndex];
    if (!targetStep) return;

    const nextCard = cardsRoot.querySelector(`[data-id="${targetStep.id}"]`);
    if (nextCard) {
      nextCard.classList.add("routine-card--current");
      const label = nextCard.querySelector(".routine-step-label");
      if (label) label.textContent = "Next";
    }
  }

  function handleClick(event) {
    const target = event.target.closest(".routine-card");
    if (!target) return;

    const game = currentGame();
    const expected = game.steps[stepIndex];
    if (!expected) return;

    const isCorrect = target.dataset.id === expected.id;
    const label = target.querySelector(".routine-step-label");

    // Increase and show the order number for every click
    clickCount += 1;
    if (label) {
      label.textContent = `${clickCount}`;
    }

    if (isCorrect) {
      target.classList.remove("routine-card--current");
      target.classList.add("routine-card--done");
      stepIndex += 1;

      if (stepIndex >= game.steps.length) {
        setMessage(uiTexts.routineMessageDone[currentLanguage], true);
        nextGameBtn.style.display =
          gameIndex < routineGames.length - 1 ? "inline-block" : "none";
      } else {
        setMessage(uiTexts.routineMessageNext[currentLanguage], true);
        updateHighlights();
      }
    } else {
      target.classList.add("routine-card--wrong");
      setMessage(uiTexts.routineMessageWrong[currentLanguage], false);
      setTimeout(() => {
        target.classList.remove("routine-card--wrong");
      }, 800);
    }
  }

  resetBtn.addEventListener("click", () => {
    resetGame();
  });

  nextGameBtn.addEventListener("click", () => {
    if (gameIndex < routineGames.length - 1) {
      gameIndex += 1;
    } else {
      gameIndex = 0;
    }
    resetGame();
  });

  cardsRoot.addEventListener("click", handleClick);

  resetGame();

  window.refreshRoutineLanguage = () => {
    resetGame();
  };
}

window.addEventListener("DOMContentLoaded", () => {
  initModeSwitching();
  initLanguageSwitching();
  initFeelingsGame();
  initRoutineGame();
});

