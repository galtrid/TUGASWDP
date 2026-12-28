let canvas = document.getElementById("game");
let ctx = canvas.getContext("2d");
let startButton = document.getElementById("startButton");
let shunaSay = document.getElementById("shunaSay");
let benimaruSay = document.getElementById("benimaruSay");
let sage = document.getElementById("sage");

function loadImage(src) {
  let img = new Image();
  img.src = src;
  return img;
}

let slime = loadImage("../assets/Splash/rimuwu.png");
let crystal = { img: loadImage("../assets/Game/crystal-cluster.png"), color: "#7fe3f0", points: 10 };
let star = { img: loadImage("../assets/Game/star-swirl.png"), color: "#ffe23d", points: 30 };
let ranga = { img: loadImage("../assets/Scene/ranga.webp"), color: "#b9a7e8", points: 20 };
let gold = { img: loadImage("../assets/Game/crystal-cluster.png"), color: "#f0a830", points: 50 };
let arrow = { img: loadImage("../assets/Game/broadhead-arrow.png"), color: "tomato", points: 0 };     // 0 points = it hurts
let fireball = { img: loadImage("../assets/Game/fireball.png"), color: "tomato", points: 0 };

// the more times it is written here, the more often it falls
let kinds = [crystal, crystal, crystal, crystal, star, ranga, ranga, gold, arrow, arrow, fireball, fireball];

let best = Number(localStorage.getItem("best"));
let score = 0;
let combo = 0;
let level = 1;
let lives = 3;
let items = [];
let keys = {};
let timer;
let playing = false;
let time = 0;               // goes up by 1 every frame, 50 frames = 1 second
let x = 400;                // where the slime is
let y = 0;                  // how high the slime is
let jump = 0;               // how fast the slime goes up
let wave = null;            // the shockwave on the ground
let target = null;          // where the holy knight will attack

function startGame() {
  score = 0;
  combo = 0;
  level = 1;
  lives = 3;
  items = [];
  keys = {};
  time = 0;
  x = 400;
  y = 0;
  jump = 0;
  wave = null;
  target = null;
  playing = true;
  startButton.style.display = "none";
  shunaSay.textContent = "Good luck!";
  benimaruSay.textContent = "Show them your power!";
  sage.textContent = "Notice: eat the crystals, avoid the red ones.";
  showScore();
  clearInterval(timer);
  timer = setInterval(play, 20);
}

function stopGame() {
  playing = false;
  clearInterval(timer);
  startButton.textContent = "Play again";
  startButton.style.display = "block";
  shunaSay.textContent = "You did your best!";
  benimaruSay.textContent = "Let's try again!";
  sage.textContent = "Report: your final score is " + score + ".";
}

function showScore() {
  document.getElementById("score").textContent = score;
  document.getElementById("best").textContent = best;
  document.getElementById("combo").textContent = combo + " (x" + (1 + Math.floor(combo / 5)) + ")";
  document.getElementById("level").textContent = level;
  document.getElementById("lives").textContent = lives;
}

function eat(points) {
  score = score + points * (1 + Math.floor(combo / 5));
  combo = combo + 1;
  benimaruSay.textContent = "Nice!";
  if (combo >= 5) benimaruSay.textContent = "Great combo!";

  let newLevel = 1 + Math.floor(score / 200);
  if (newLevel > level) {
    level = newLevel;
    sage.textContent = "Notice: level " + level + ". The red ones fall faster.";
    if (level == 2) sage.textContent = "Warning: shockwaves on the ground. Jump over them!";
    if (level == 3) sage.textContent = "Warning: a holy knight is aiming at you. Leave the red area!";
  }
  if (score > best) {
    best = score;
    localStorage.setItem("best", best);
    showSkills();                       // maybe a new skill is unlocked
  }
  showScore();
}

function hurt() {
  lives = lives - 1;
  combo = 0;
  shunaSay.textContent = "Be careful!";
  showScore();
}

// this runs every frame
function play() {
  time = time + 1;
  ctx.clearRect(0, 0, 800, 450);
  moveSlime();
  moveItems();
  if (level >= 2) moveWave();
  if (level >= 3) moveKnight();
  ctx.drawImage(slime, x - 50, 370 - y, 100, 73);
  if (lives <= 0) stopGame();
}

function moveSlime() {
  if (keys["ArrowLeft"]) x = x - 9;
  if (keys["ArrowRight"]) x = x + 9;
  if (x < 50) x = 50;
  if (x > 750) x = 750;

  if ((keys["ArrowUp"] || keys[" "]) && y == 0) jump = 14;
  y = y + jump;
  jump = jump - 1;                      // gravity
  if (y <= 0) {
    y = 0;
    jump = 0;
  }
}

function moveItems() {
  if (time % 30 == 0) {
    let kind = kinds[Math.floor(Math.random() * kinds.length)];
    items.push({ kind: kind, x: 40 + Math.random() * 720, y: -30 });
  }

  for (let i = items.length - 1; i >= 0; i--) {     // from the back, because we remove some
    let item = items[i];
    if (item.kind.points == 0) {
      item.y = item.y + 3 + level;                  // faster every level
    } else {
      item.y = item.y + 3.5;
    }

    ctx.fillStyle = item.kind.color;
    ctx.beginPath();
    ctx.arc(item.x, item.y, 28, 0, Math.PI * 2);
    ctx.fill();
    ctx.drawImage(item.kind.img, item.x - 22, item.y - 22, 44, 44);

    let touch = Math.abs(item.x - x) < 65 && Math.abs(item.y - (405 - y)) < 50;
    if (touch && item.kind.points == 0) hurt();
    if (touch && item.kind.points > 0) eat(item.kind.points);
    if (touch || item.y > 480) items.splice(i, 1);
  }
}

function moveWave() {
  if (wave == null && time % 300 == 0) {
    wave = { x: -30, speed: 7 };                    // from the left
    if (Math.random() < 0.5) wave = { x: 830, speed: -7 };    // or from the right
  }
  if (wave == null) return;

  wave.x = wave.x + wave.speed;
  ctx.fillStyle = "tomato";
  ctx.beginPath();
  ctx.arc(wave.x, 450, 30, Math.PI, Math.PI * 2);
  ctx.fill();

  if (Math.abs(wave.x - x) < 55 && y < 30) {
    hurt();
    wave = null;
  } else if (wave.x < -40 || wave.x > 840) {
    wave = null;
  }
}

function moveKnight() {
  if (target == null && time % 400 == 0) {
    target = { x: x, time: 0 };                     // remember where the slime is now
  }
  if (target == null) return;

  target.time = target.time + 1;
  if (target.time < 50) {
    ctx.fillStyle = "rgba(255, 0, 0, 0.3)";         // warning for 1 second
  } else {
    ctx.fillStyle = "white";                        // attack
  }
  ctx.fillRect(target.x - 40, 0, 80, 450);

  if (target.time == 50 && Math.abs(target.x - x) < 80) hurt();
  if (target.time > 60) target = null;
}

document.onkeydown = function (event) {
  if (playing == false || event.target.tagName == "INPUT") return;
  keys[event.key] = true;
  if (event.key == " " || event.key.startsWith("Arrow")) {
    event.preventDefault();                         // do not scroll the page
  }
};

document.onkeyup = function (event) {
  keys[event.key] = false;
};


// veldora and ranga
let flyby = document.getElementById("flyby");
let veldora = document.getElementById("veldora");
let rangaRun = document.getElementById("ranga");

window.onscroll = function () {
  let box = flyby.getBoundingClientRect();
  let far = (window.innerHeight - box.top) / (window.innerHeight + box.height);    // 0 is before, 1 is after
  let road = box.width + 500;
  veldora.style.left = box.width - far * road + "px";
  rangaRun.style.left = -500 + far * road + "px";
};


// skills
let search = document.getElementById("search");
let skillBox = document.getElementById("skills");
let tiers = document.querySelectorAll(".tier");
let tier = "All";
let skills = [
  { name: "Predator", user: "Rimuwu", tier: "Unique", need: 10, text: "Eats anything and keeps it in an endless stomach." },
  { name: "Great Sage", user: "Rimuwu", tier: "Unique", need: 50, text: "A calm voice that can answer almost anything." },
  { name: "Magic Sense", user: "Rimuwu", tier: "Extra", need: 100, text: "Sees and hears by feeling the magic in the air." },
  { name: "Shadow Motion", user: "Ranga", tier: "Extra", need: 200, text: "Moves from one shadow to another." },
  { name: "Black Flame", user: "Benimaru", tier: "Extra", need: 350, text: "A black fire that burns everything it touches." },
  { name: "Master Chef", user: "Shion", tier: "Unique", need: 500, text: "The result is always what she wants, even the taste." },
  { name: "Born Leader", user: "Benimaru", tier: "Unique", need: 750, text: "Makes the whole army stronger." },
  { name: "Black Lightning", user: "Rimuwu", tier: "Magic", need: 1000, text: "Calls a black thunder from the sky." },
  { name: "Raphael", user: "Rimuwu", tier: "Ultimate", need: 1500, text: "Great Sage after it evolved. It knows even more." },
  { name: "Faust", user: "Veldora", tier: "Ultimate", need: 2000, text: "Looks for the truth behind everything." }
];

function pickTier(button) {
  for (let i = 0; i < tiers.length; i++) {
    tiers[i].classList.remove("picked");
  }
  button.classList.add("picked");
  tier = button.textContent;
  showSkills();
}

function showSkills() {
  let query = search.value.toLowerCase();
  let html = "";
  for (let i = 0; i < skills.length; i++) {
    let skill = skills[i];
    let sameTier = tier == "All" || tier == skill.tier;
    let sameText = skill.name.toLowerCase().includes(query) || skill.user.toLowerCase().includes(query);
    if (sameTier == false || sameText == false) continue;

    if (best >= skill.need) {
      html += "<div class='skill'>" + skill.tier + "<h3>" + skill.name + "</h3><b>" + skill.user + "</b><p>" + skill.text + "</p></div>";
    } else {
      html += "<div class='skill locked'>" + skill.tier + "<h3>???</h3><b>Locked</b><p>Reach " + skill.need + " points to unlock.</p></div>";
    }
  }
  if (html == "") html = "<p>No skills found.</p>";
  skillBox.innerHTML = html;
}

showScore();
showSkills();
