let form = document.getElementById("form");
let nameInput = document.getElementById("nameInput");
let emailInput = document.getElementById("emailInput");
let raceInput = document.getElementById("raceInput");
let oath = document.getElementById("oath");
let shunaSay = document.getElementById("shunaSay");
let card = document.getElementById("card");
let avatar = document.getElementById("avatar");
let board = document.getElementById("board");

let avatars = {
  "": "../assets/Splash/rimuwu.png",
  "Slime": "../assets/Splash/rimuwu.png",
  "Kijin": "../assets/Scene/benimaru.webp",
  "Hobgoblin": "../assets/Scene/gobta.webp",
  "Human": "../assets/Manga/m_shizu.webp",
  "True Dragon": "../assets/Scene/veldora.webp"
};
let ranks = ["F", "E", "D", "C", "B", "A", "S"];
let members = JSON.parse(localStorage.getItem("members")) || [];


// validation, no RegEx
function isLetter(c) {
  return (c >= "a" && c <= "z") || (c >= "A" && c <= "Z");
}

function isNumber(c) {
  return c >= "0" && c <= "9";
}

function checkName(text) {
  if (text.length < 3 || text.length > 20) return "Name must be 3 to 20 characters.";
  for (let i = 0; i < text.length; i++) {
    if (!isLetter(text[i]) && text[i] != " ") return "Name can only have letters and spaces.";
  }
  return "";
}

function checkEmail(text) {
  if (text == "") return "Email must be filled.";

  let at = 0;                           // how many @
  let special = false;                  // was the last character special?
  for (let i = 0; i < text.length; i++) {
    let c = text[i];
    if (c.trim() == "") return "Email cannot have spaces.";
    if (c == "@") at = at + 1;
    if (isLetter(c) || isNumber(c)) {
      special = false;
    } else {
      if (special) return "Email cannot have 2 special characters in a row.";
      special = true;
    }
  }
  if (at != 1) return "Email must have one @.";

  let first = text[0];
  let last = text[text.length - 1];
  if (first == "@" || first == "." || last == "@" || last == ".") return "Email cannot start or end with @ or a dot.";
  if (text.indexOf(".", text.indexOf("@")) == -1) return "Email must have a dot after the @.";
  return "";
}


// guild card
function getJob() {
  let job = document.querySelector("input[name=job]:checked");
  if (job == null) return "";
  return job.value;
}

function showCard(id, name, race, job, rank) {
  document.getElementById("cardId").textContent = "No. " + id;
  document.getElementById("cardName").textContent = name || "-";
  document.getElementById("cardRace").textContent = race || "-";
  document.getElementById("cardJob").textContent = job || "-";
  document.getElementById("cardRank").textContent = rank;
  avatar.src = avatars[race];
}

function updateCard() {
  card.classList.remove("approved");
  showCard("----", nameInput.value.trim(), raceInput.value, getJob(), "?");
}

function shake() {
  card.classList.add("shake");
  setTimeout(function () {
    card.classList.remove("shake");
  }, 400);
}

function register(event) {
  event.preventDefault();               // do not reload the page
  let name = nameInput.value.trim();
  let race = raceInput.value;
  let job = getJob();

  let nameError = checkName(name);
  let emailError = checkEmail(emailInput.value);
  let raceError = "";
  let jobError = "";
  let oathError = "";
  if (race == "") raceError = "Pick a race.";
  if (job == "") jobError = "Pick a class.";
  if (oath.checked == false) oathError = "You must follow the rules.";

  document.getElementById("nameError").textContent = nameError;
  document.getElementById("emailError").textContent = emailError;
  document.getElementById("raceError").textContent = raceError;
  document.getElementById("jobError").textContent = jobError;
  document.getElementById("oathError").textContent = oathError;

  if (nameError + emailError + raceError + jobError + oathError != "") {
    shunaSay.textContent = "Oh no! Please check the red notes.";
    updateCard();
    shake();
    return;
  }

  let id = 1000 + Math.floor(Math.random() * 9000);           // 1000 to 9999
  let rank = ranks[Math.floor(Math.random() * ranks.length)];
  members.push({ id: id, name: name, race: race, job: job, rank: rank });
  localStorage.setItem("members", JSON.stringify(members));

  form.reset();
  showCard(id, name, race, job, rank);
  card.classList.add("approved");
  shunaSay.textContent = "Approved! Welcome to Tempest!";
  showBoard();
}


// quest board
function addText(poster, text) {
  let p = document.createElement("p");
  p.textContent = text;
  poster.append(p);
}

function showBoard() {
  document.getElementById("total").textContent = members.length;
  board.innerHTML = "";
  for (let i = members.length - 1; i >= 0 && i >= members.length - 8; i--) {    // the newest 8
    let poster = document.createElement("div");
    poster.className = "poster";
    addText(poster, "No. " + members[i].id);
    addText(poster, members[i].name);
    addText(poster, members[i].race + " - " + members[i].job);
    addText(poster, "Rank " + members[i].rank);
    board.append(poster);
  }
}

function clearBoard() {
  members = [];
  localStorage.removeItem("members");
  showBoard();
}

updateCard();
showBoard();
