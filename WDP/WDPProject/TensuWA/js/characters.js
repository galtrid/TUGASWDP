// stats: Power, Magic, Speed, Brains (0 to 100). Sample values, edit freely.
const characters = [
  { name: "Rimuwu", race: "Slime - Demon Lord", quote: "Quote goes here.", color: "#8bb5dd", stats: [95, 99, 85, 99] },
  { name: "Benimaru", race: "Kijin - Commander", quote: "Quote goes here.", color: "#e58a7b", stats: [90, 80, 82, 78] },
  { name: "Shion", race: "Kijin - Secretary", quote: "Quote goes here.", color: "#b7a0dc", stats: [96, 60, 75, 40] },
  { name: "Shuna", race: "Kijin - Priestess", quote: "Quote goes here.", color: "#f0b3c6", stats: [45, 92, 60, 90] },
  { name: "Gobta", race: "Hobgoblin - Captain", quote: "Quote goes here.", color: "#a9cf8e", stats: [50, 40, 80, 45] },
  { name: "Veldora", race: "True Dragon - Storm Dragon", quote: "Quote goes here.", color: "#7f9fe0", stats: [99, 99, 90, 60] }
];
const labels = ["Power", "Magic", "Speed", "Brains"];
let index = 0;

$("stats").innerHTML = labels.map((l) => `<div class="stat">${l}<div class="bar"><i></i></div></div>`).join("");
characters.forEach((c, i) => {
  const b = document.createElement("button");
  b.className = "box";
  b.textContent = c.name;
  b.addEventListener("click", () => show(i));
  $("thumbs").append(b);
});

function show(i) {
  index = (i + characters.length) % characters.length;
  const c = characters[index];
  $("charNo").textContent = "No. 0" + (index + 1);
  $("charName").textContent = c.name;
  $("charRace").textContent = c.race;
  $("charQuote").textContent = c.quote;
  $("colorArt").textContent = c.name + " - COLOR ART";
  $("mangaArt").textContent = c.name + " - MANGA ART";
  document.body.style.setProperty("--accent", c.color);
  document.querySelectorAll(".bar i").forEach((bar, n) => { bar.style.width = c.stats[n] + "%"; });
  [...$("thumbs").children].forEach((t, n) => t.classList.toggle("active", n === index));
}
$("prevChar").addEventListener("click", () => show(index - 1));
$("nextChar").addEventListener("click", () => show(index + 1));
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") show(index - 1);
  if (e.key === "ArrowRight") show(index + 1);
});
show(0);
