const nominations = [
  ["01","Пара года","COUPLE OF THE YEAR","♛"],
  ["02","Нью года","NEWCOMER OF THE YEAR","✦"],
  ["03","INTEROVSKIY King / Queen","KING & QUEEN","♔"],
  ["04","Оформление года","DESIGN OF THE YEAR","❖"],
  ["05","Мем года","MEME OF THE YEAR","笑"],
  ["06","Участник года","MEMBER OF THE YEAR","✧"],
  ["07","Админ года","ADMIN OF THE YEAR","♜"]
];
const grid = document.querySelector("#nominationGrid");
grid.innerHTML = nominations.map(([number,title,subtitle,symbol]) => `
  <article class="nomination-card">
    <span class="card-number">${number} / CATEGORY</span>
    <span class="card-symbol" aria-hidden="true">${symbol}</span>
    <h3>${title}</h3>
    <p>${subtitle}</p>
  </article>
`).join("");
