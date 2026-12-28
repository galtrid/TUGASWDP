let dossier = document.getElementById("dossier");
let color = document.getElementById("color");
let manga = document.getElementById("manga");
let index = document.getElementById("index");
let charName = document.getElementById("charName");
let race = document.getElementById("race");
let quote = document.getElementById("quote");
let fills = document.querySelectorAll(".fill");
let cards = document.querySelectorAll(".card");

// stats: power, magic, speed, brains
let characters = [
  { name: "Rimuwu", file: "rimuru", race: "Slime - Demon Lord", quote: "Let's all get along and have fun!", color: "#8bb5dd", stats: [95, 99, 85, 99] },
  { name: "Benimaru", file: "benimaru", race: "Kijin - Commander", quote: "I will protect Tempest.", color: "#e58a7b", stats: [90, 80, 82, 78] },
  { name: "Shion", file: "shion", race: "Kijin - Secretary", quote: "Lunch is ready!", color: "#b7a0dc", stats: [96, 60, 75, 40] },
  { name: "Shuna", file: "shuna", race: "Kijin - Priestess", quote: "Welcome home!", color: "#f0b3c6", stats: [45, 92, 60, 90] },
  { name: "Gobta", file: "gobta", race: "Hobgoblin - Captain", quote: "I'm on it!", color: "#a9cf8e", stats: [50, 40, 80, 45] },
  { name: "Veldora", file: "veldora", race: "True Dragon - Storm Dragon", quote: "Kwahaha!", color: "#7f9fe0", stats: [99, 99, 90, 60] }
];
let number = 0;

function show(i) {
  number = i;
  let c = characters[number];
  color.src = "../assets/Characters/" + c.file + ".png";
  manga.src = "../assets/Manga/m_" + c.file + ".webp";
  index.textContent = "No. 0" + (number + 1);
  charName.textContent = c.name;
  race.textContent = c.race;
  quote.textContent = c.quote;
  dossier.style.backgroundColor = c.color;

  for (let j = 0; j < fills.length; j++) {
    fills[j].style.width = c.stats[j] + "%";
    fills[j].style.backgroundColor = c.color;
  }
  for (let j = 0; j < cards.length; j++) {
    cards[j].classList.remove("picked");
  }
  cards[number].classList.add("picked");
}

function next() {
  number = number + 1;
  if (number == characters.length) {
    number = 0;                       // after the last one, go to the first
  }
  show(number);
}

function prev() {
  number = number - 1;
  if (number < 0) {
    number = characters.length - 1;   // before the first one, go to the last
  }
  show(number);
}

document.onkeydown = function (event) {
  if (event.key == "ArrowLeft") prev();
  if (event.key == "ArrowRight") next();
};

show(0);
