
const nominations = [
  {
    slug: "king",
    title: "INTEROVSKIY KING",
    candidates: ["Шейх", "Жан", "Юки", "Фишер", "Аид", "Тхам"]
  },
  {
    slug: "queen",
    title: "INTEROVSKIY QUEEN",
    candidates: ["Лина", "Лия", "Касти", "Вайлес", "Диора", "Хису"]
  },
  {
    slug: "couple",
    title: "Пара года",
    candidates: [
      "Марти Жан", "Шейх Тамерлан", "Риндо Касти",
      "Шейх Саня", "Хису Амир", "Фрайт Мэвис",
      "Фархад Фрайт", "Жан Эмир", "Аид Ричи", "Тимур Лия"
    ]
  },
  {
    slug: "newcomer",
    title: "Нью года",
    candidates: ["Фишер", "Хису", "Кико", "Марти"]
  },
  {
    slug: "design",
    title: "Оформление года",
    candidates: ["Мики", "Фишер", "Риндо", "Лина", "Костя", "Вайлес"]
  },
  {
    slug: "meme",
    title: "Мем года",
    candidates: [
      "Не злить Аида", "Шалава деревянная", "Мэвис др",
      "Ричи рыба", "Моя сучка в рамку", "Извинения Юки",
      "Войдовская"
    ]
  },
  {
    slug: "member",
    title: "Участник года",
    candidates: ["Риндо", "Фишер", "Ди", "Хису", "Алан", "Айсог"]
  },
  {
    slug: "admin",
    title: "Админ года",
    candidates: [
      "Юки", "Шейх", "Касти", "Лия", "Марти",
      "Лина", "Вайлес", "Кико", "Рене"
    ]
  },
  {
    slug: "shame",
    title: "Позор года",
    candidates: ["Фархад", "Фрайт", "Мэвис", "Тимур", "Лаура"]
  },
  {
    slug: "interaction",
    title: "Интерактив года",
    candidates: [
      "Какое ты божество греческой мифологии",
      "Ассоциации от Марти",
      "Твой талисман и твоя сила во вселенной Леди Баг и Супер-Кот",
      "Кто вы из Атаки титанов",
      "Кто ты из стримеров и ютуберов",
      "Какая ты принцесса Диснея",
      "Кто ты из Marvel"
    ]
  }
];

const grid = document.querySelector("#nominationGrid");

if (grid) {
  grid.innerHTML = nominations.map((item, index) => `
    <button class="nomination-card ${index < 2 ? "featured" : ""}"
      data-nomination="${item.slug}">
      <span class="card-number">${String(index + 1).padStart(2, "0")} / NOMINATION</span>
      <span class="card-symbol">${index < 2 ? "♛" : "✦"}</span>
      <h3>${item.title}</h3>
      <span class="card-open">ОТКРЫТЬ НОМИНАЦИЮ →</span>
    </button>
  `).join("");
}

const main = document.querySelector("main");

if (main && grid) {
  const voteScreen = document.createElement("section");
  voteScreen.id = "voteScreen";
  voteScreen.className = "vote-screen";
  voteScreen.hidden = true;
  grid.parentElement.appendChild(voteScreen);

  grid.addEventListener("click", (event) => {
    const card = event.target.closest("[data-nomination]");
    if (!card) return;

    const nomination = nominations.find(
      item => item.slug === card.dataset.nomination
    );
    if (!nomination) return;

    grid.hidden = true;
    voteScreen.hidden = false;

    voteScreen.innerHTML = `
      <button class="back-button" id="backToNominations">
        ← НАЗАД К НОМИНАЦИЯМ
      </button>
      <p class="gold-label">INTEROVSKIE AWARDS 2026</p>
      <h2>${nomination.title}</h2>
      <p class="vote-description">Выбери одного кандидата</p>
      <div class="candidate-grid">
        ${nomination.candidates.map((candidate, index) => `
          <button class="candidate-card" data-candidate="${index}">
            <span class="candidate-number">
              ${String(index + 1).padStart(2, "0")}
            </span>
            <span class="candidate-name">${candidate}</span>
            <span class="candidate-select">ВЫБРАТЬ</span>
          </button>
        `).join("")}
      </div>
      <button class="vote-submit" id="voteSubmit" disabled>
        ПРОГОЛОСОВАТЬ
      </button>
      <p class="vote-message" id="voteMessage">
        Отправка голосов пока не подключена.
      </p>
    `;

    let selectedCandidate = null;

    voteScreen.querySelectorAll(".candidate-card").forEach(button => {
      button.addEventListener("click", () => {
        voteScreen.querySelectorAll(".candidate-card").forEach(card => {
          card.classList.remove("selected");
        });

        button.classList.add("selected");
        selectedCandidate = nomination.candidates[
          Number(button.dataset.candidate)
        ];

        voteScreen.querySelector("#voteSubmit").disabled = false;
        voteScreen.querySelector("#voteMessage").textContent =
          `Выбран кандидат: ${selectedCandidate}`;
      });
    });

    voteScreen.querySelector("#voteSubmit").addEventListener("click", () => {
      voteScreen.querySelector("#voteMessage").textContent =
        "Выбор сделан. Подключение безопасной отправки голосов будет следующим шагом.";
    });

    voteScreen.querySelector("#backToNominations").addEventListener("click", () => {
      voteScreen.hidden = true;
      grid.hidden = false;
    });
  });
}
