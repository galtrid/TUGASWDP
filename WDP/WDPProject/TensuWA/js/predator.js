// ---------- Mini game ----------
const canvas = $("game"), ctx = canvas.getContext("2d");
const kinds = [
  { label: "CRYSTAL", points: 10, color: "#7fe3f0", chance: 0.4 },
  { label: "STAR", points: 30, color: "#ffe23d", chance: 0.12 },
  { label: "RANGA", points: 20, color: "#b9a7e8", chance: 0.12 },
  { label: "GOLD", points: 50, color: "#f0a830", chance: 0.06 },
  { label: "HAZARD", points: 0, color: "#d9232e", chance: 0.3 }
];
const keys = {};
let best = load("tensuwa_best", 0);
let running = false, score = 0, combo = 0, lives = 3, items = [], playerX = 400, spawn = 0, last = 0;

const levelOf = (s) => 1 + Math.floor(s / 200);
const multiplierOf = (c) => 1 + Math.floor(c / 5);

function updateHud() {
  $("score").textContent = score;
  $("best").textContent = best;
  $("combo").textContent = `${combo} (x${multiplierOf(combo)})`;
  $("level").textContent = levelOf(score);
  $("lives").textContent = lives;
}
function pickKind() {
  let r = Math.random();
  for (const k of kinds) { if (r < k.chance) return k; r -= k.chance; }
  return kinds[0];
}
function hit(item) {
  if (item.kind.label === "HAZARD") {
    lives--;
    combo = 0;
    $("shunaSay").textContent = "Be careful!";
  } else {
    const before = levelOf(score);
    score += item.kind.points * multiplierOf(combo);
    combo++;
    $("beniSay").textContent = combo >= 5 ? "Great combo!" : "Nice!";
    if (levelOf(score) > before) $("sage").textContent = `Notice: level ${levelOf(score)}. Hazards fall faster.`;
  }
  if (score > best) { best = score; save("tensuwa_best", best); drawSkills(); }
  updateHud();
}
function drawBox(x, y, size, color, label) {
  ctx.fillStyle = color;
  ctx.fillRect(x - size / 2, y - size / 2, size, size);
  ctx.fillStyle = "#141414";
  ctx.font = "bold 10px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(label, x, y + 4);
}
function loop(time) {
  if (!running) return;
  const dt = Math.min(0.05, (time - last) / 1000);
  last = time;
  if (keys.ArrowLeft) playerX -= 480 * dt;
  if (keys.ArrowRight) playerX += 480 * dt;
  playerX = Math.max(40, Math.min(760, playerX));

  spawn -= dt;
  if (spawn <= 0) { items.push({ kind: pickKind(), x: 40 + Math.random() * 720, y: -30 }); spawn = 0.6; }

  ctx.clearRect(0, 0, 800, 450);
  items = items.filter((it) => {
    it.y += (it.kind.label === "HAZARD" ? 150 + levelOf(score) * 35 : 160) * dt;
    if (Math.abs(it.x - playerX) < 62 && Math.abs(it.y - 400) < 55) { hit(it); return false; }
    drawBox(it.x, it.y, 50, it.kind.color, it.kind.label);
    return it.y < 480;
  });
  drawBox(playerX, 400, 80, "#8bb5dd", "RIMUWU");

  if (lives <= 0) {
    running = false;
    $("startGame").textContent = "Play again";
    $("startGame").hidden = false;
    $("sage").textContent = `Report: final score ${score}.`;
    return;
  }
  requestAnimationFrame(loop);
}
$("startGame").addEventListener("click", () => {
  running = true; score = 0; combo = 0; lives = 3; items = []; playerX = 400; spawn = 0;
  $("startGame").hidden = true;
  $("startGame").blur();
  updateHud();
  last = performance.now();
  requestAnimationFrame(loop);
});
document.addEventListener("keydown", (e) => { 
  keys[e.key] = true;
});
document.addEventListener("keyup", (e) => { keys[e.key] = false; });

// ---------- Skills ----------
const skills = [
  { name: "Predator", user: "Rimuwu", tier: "Unique", need: 0 },
  { name: "Great Sage", user: "Rimuwu", tier: "Unique", need: 0 },
  { name: "Magic Sense", user: "Rimuwu", tier: "Extra", need: 100 },
  { name: "Shadow Motion", user: "Ranga", tier: "Extra", need: 200 },
  { name: "Black Flame", user: "Benimaru", tier: "Extra", need: 350 },
  { name: "Master Chef", user: "Shion", tier: "Unique", need: 500 },
  { name: "Born Leader", user: "Benimaru", tier: "Unique", need: 750 },
  { name: "Black Lightning", user: "Rimuwu", tier: "Magic", need: 1000 },
  { name: "Raphael", user: "Rimuwu", tier: "Ultimate", need: 1500 },
  { name: "Faust", user: "Veldora", tier: "Ultimate", need: 2000 }
];
let tier = "All";

// Exact string match: is the query somewhere inside the text?
function contains(text, query) {
  text = text.toLowerCase();
  query = query.toLowerCase();
  for (let i = 0; i <= text.length - query.length; i++) {
    let j = 0;
    while (j < query.length && text[i + j] === query[j]) j++;
    if (j === query.length) return true;
  }
  return false;
}
function drawSkills() {
  const q = $("search").value.trim();
  const list = skills.filter((s) => (tier === "All" || s.tier === tier) && (contains(s.name, q) || contains(s.user, q)));
  $("skills").innerHTML = list.map((s) => best >= s.need
    ? `<div class="card"><span class="tag">${s.tier}</span><h3>${s.name}</h3><b>${s.user}</b><p>Skill description goes here.</p></div>`
    : `<div class="card locked"><span class="tag">${s.tier}</span><h3>???</h3><b>Locked</b><p>Reach ${s.need} points in Predator to unlock.</p></div>`
  ).join("") || "<p>No skills found.</p>";
}
["All", "Ultimate", "Unique", "Extra", "Magic"].forEach((t) => {
  const b = document.createElement("button");
  b.textContent = t;
  b.classList.toggle("active", t === tier);
  b.addEventListener("click", () => {
    tier = t;
    [...$("tiers").children].forEach((c) => c.classList.toggle("active", c === b));
    drawSkills();
  });
  $("tiers").append(b);
});
$("search").addEventListener("input", drawSkills);
updateHud();
drawSkills();
