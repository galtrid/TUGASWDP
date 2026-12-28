// x and y are the pin position on the map, in percent
const places = [
  { name: "Sealed Cave", color: "#4f7fa8", bg: "#b9c6d2", x: 45, y: 58, text: "Narration for the Sealed Cave goes here." },
  { name: "Great Forest of Jura", color: "#5fa84f", bg: "#c3d6bd", x: 60, y: 50, text: "Narration for the Great Forest of Jura goes here." },
  { name: "Tempest", color: "#2f9e9e", bg: "#bcd8d8", x: 52, y: 68, text: "Narration for Tempest goes here." },
  { name: "Dwargon", color: "#b8793a", bg: "#dccbb8", x: 50, y: 30, text: "Narration for Dwargon goes here." },
  { name: "Eurazania", color: "#c9a227", bg: "#e0d8b8", x: 62, y: 85, text: "Narration for Eurazania goes here." },
  { name: "Ingrassia", color: "#6a7fd0", bg: "#c5cbe4", x: 22, y: 52, text: "Narration for Ingrassia goes here." },
  { name: "Ruberios", color: "#b04a6a", bg: "#dfc0ca", x: 14, y: 28, text: "Narration for Ruberios goes here." }
];
let index = 0;

places.forEach((p, i) => {
  const b = document.createElement("button");
  b.className = "box";
  b.textContent = p.name;
  b.addEventListener("click", () => show(i));
  $("thumbs").append(b);
});

function show(i) {
  index = (i + places.length) % places.length;
  const p = places[index];
  $("bg").textContent = p.name.toUpperCase() + " BACKGROUND";
  $("bg").style.backgroundColor = p.bg;
  document.body.style.setProperty("--accent", p.color);
  $("locNo").textContent = `Location 0${index + 1} / ${places.length}`;
  $("locName").textContent = p.name;
  [...$("thumbs").children].forEach((t, n) => t.classList.toggle("active", n === index));
  $("narration").textContent = p.text;
}

// ---------- Map ----------
let scale = 1, mx = 0, my = 0, drag = null;
let myPins = load("tensuwa_pins", []);
const map = $("map");

function moveMap() { map.style.transform = `translate(${mx}px, ${my}px) scale(${scale})`; }
function addPin(x, y, label, cls, onClick) {
  const b = document.createElement("button");
  b.className = "pin " + cls;
  b.style.left = x + "%";
  b.style.top = y + "%";
  b.textContent = label;
  if (onClick) b.addEventListener("click", onClick);
  map.append(b);
}
function drawPins() {
  map.querySelectorAll(".pin").forEach((p) => p.remove());
  places.forEach((p, i) => addPin(p.x, p.y, p.name, "", () => { closeMap(); show(i); }));
  myPins.forEach((p) => addPin(p.x, p.y, "My pin", "mine"));
}
function closeMap() { $("mapModal").hidden = true; }

$("openMap").addEventListener("click", () => {
  $("mapModal").hidden = false;
  scale = Math.max(innerWidth / 1600, innerHeight / 1000);
  mx = (innerWidth - 1600 * scale) / 2;
  my = (innerHeight - 1000 * scale) / 2;
  moveMap();
  drawPins();
});
$("closeMap").addEventListener("click", closeMap);
$("clearPins").addEventListener("click", () => { myPins = []; save("tensuwa_pins", myPins); drawPins(); });

$("mapModal").addEventListener("wheel", (e) => {
  e.preventDefault();
  const newScale = Math.min(4, Math.max(0.4, scale * (e.deltaY < 0 ? 1.15 : 1 / 1.15)));
  mx = e.clientX - (e.clientX - mx) * (newScale / scale); // zoom towards the mouse
  my = e.clientY - (e.clientY - my) * (newScale / scale);
  scale = newScale;
  moveMap();
}, { passive: false });

map.addEventListener("mousedown", (e) => {
  if (e.target.classList.contains("pin")) return;
  drag = { x: e.clientX - mx, y: e.clientY - my };
});
window.addEventListener("mousemove", (e) => {
  if (!drag) return;
  mx = e.clientX - drag.x;
  my = e.clientY - drag.y;
  moveMap();
});
window.addEventListener("mouseup", () => { drag = null; });

map.addEventListener("dblclick", (e) => {
  if (e.target.classList.contains("pin")) return;
  myPins.push({ x: (e.clientX - mx) / scale / 1600 * 100, y: (e.clientY - my) / scale / 1000 * 100 });
  save("tensuwa_pins", myPins);
  drawPins();
});

document.addEventListener("keydown", (e) => {
  if (!$("mapModal").hidden) { if (e.key === "Escape") closeMap(); return; }
  if (e.key === "ArrowLeft") show(index - 1);
  if (e.key === "ArrowRight") show(index + 1);
});
show(0);
