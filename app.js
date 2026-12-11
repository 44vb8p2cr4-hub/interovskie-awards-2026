
const nominations = [
  {
    number: "01",
    title: "INTEROVSKIY KING",
    subtitle: "KING OF THE YEAR",
    symbol: "♛",
    featured: true
  },
  {
    number: "02",
    title: "INTEROVSKIY QUEEN",
    subtitle: "QUEEN OF THE YEAR",
    symbol: "♛",
    featured: true
  },
  {
    number: "03",
    title: "Пара года",
    subtitle: "COUPLE OF THE YEAR",
    symbol: "♡"
  },
  {
    number: "04",
    title: "Нью года",
    subtitle: "NEWCOMER OF THE YEAR",
    symbol: "✦"
  },
  {
    number: "05",
    title: "Оформление года",
    subtitle: "DESIGN OF THE YEAR",
    symbol: "❖"
  },
  {
    number: "06",
    title: "Мем года",
    subtitle: "MEME OF THE YEAR",
    symbol: "笑"
  },
  {
    number: "07",
    title: "Участник года",
    subtitle: "MEMBER OF THE YEAR",
    symbol: "✧"
  },
  {
    number: "08",
    title: "Админ года",
    subtitle: "ADMIN OF THE YEAR",
    symbol: "♜"
  },
  {
    number: "09",
    title: "Позор года",
    subtitle: "FLOP OF THE YEAR",
    symbol: "✕"
  },
  {
    number: "10",
    title: "Интерактив года",
    subtitle: "INTERACTION OF THE YEAR",
    symbol: "✧"
  }
];

const grid = document.querySelector("#nominationGrid");

grid.innerHTML = nominations.map(item => `
  <article class="nomination-card ${item.featured ? "featured" : ""}">
    <span class="card-number">
      ${item.number} / ${item.featured ? "MAIN TITLE" : "CATEGORY"}
    </span>

    <span class="card-symbol">${item.symbol}</span>

    <h3>${item.title}</h3>

    <p>${item.subtitle}</p>
  </article>
`).join("");
