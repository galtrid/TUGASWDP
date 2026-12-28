// ---------- Validation (no RegEx allowed) ----------
function isLetter(c) { return (c >= "a" && c <= "z") || (c >= "A" && c <= "Z"); }
function isDigit(c) { return c >= "0" && c <= "9"; }

function checkName(name) {
  if (name.length < 3 || name.length > 20) return "Name must be 3 to 20 characters.";
  for (const c of name) if (!isLetter(c) && c !== " ") return "Use only letters and spaces.";
  return "";
}
function checkEmail(email) {
  if (email === "") return "Email is required.";
  let at = -1, count = 0;
  for (let i = 0; i < email.length; i++) {
    const c = email[i];
    if (c.trim() === "") return "Email cannot contain spaces.";
    if (c === "@") { at = i; count++; }
    const special = !isLetter(c) && !isDigit(c);
    const before = email[i - 1];
    if (i > 0 && special && !isLetter(before) && !isDigit(before)) return "Email cannot have special characters in a row.";
  }
  if (count !== 1) return "Email must have exactly one @.";
  const first = email[0], last = email[email.length - 1];
  if (first === "@" || first === "." || last === "@" || last === ".") return "Email cannot start or end with @ or a dot.";
  if (email.indexOf(".", at) === -1) return "Email needs a dot after the @.";
  return "";
}

// ---------- Live card ----------
function getJob() {
  const picked = document.querySelector("input[name=job]:checked");
  return picked ? picked.value : "";
}
function updateCard() {
  $("cardName").textContent = $("name").value.trim() || "-";
  $("cardRace").textContent = $("race").value || "-";
  $("cardJob").textContent = getJob() || "-";
  $("avatar").textContent = ($("race").value || "AVATAR").toUpperCase();
  $("cardId").textContent = "No. ----";
  $("cardRank").textContent = "?";
  $("stamp").hidden = true;
}
$("form").addEventListener("input", updateCard);

// ---------- Submit ----------
$("form").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = $("name").value.trim();
  const errors = {
    nameError: checkName(name),
    emailError: checkEmail($("email").value),
    raceError: $("race").value ? "" : "Pick a race.",
    jobError: getJob() ? "" : "Pick a class.",
    oathError: $("oath").checked ? "" : "You must take the oath."
  };
  let valid = true;
  for (const id in errors) {
    $(id).textContent = errors[id];
    if (errors[id]) valid = false;
  }
  if (!valid) {
    $("shunaSay").textContent = "Oh no! Please check the red notes.";
    updateCard();
    return;
  }
  const ranks = ["F", "E", "D", "C", "B", "A", "S"];
  const member = {
    id: 1000 + Math.floor(Math.random() * 9000),
    name: name, race: $("race").value, job: getJob(),
    rank: ranks[Math.floor(Math.random() * ranks.length)]
  };
  const members = load("tensuwa_members", []);
  members.push(member);
  save("tensuwa_members", members);

  $("form").reset();
  updateCard();
  $("cardName").textContent = member.name;
  $("cardRace").textContent = member.race;
  $("cardJob").textContent = member.job;
  $("avatar").textContent = member.race.toUpperCase();
  $("cardId").textContent = "No. " + member.id;
  $("cardRank").textContent = member.rank;
  $("stamp").hidden = false;
  $("shunaSay").textContent = "Approved! Welcome to Tempest!";
  drawBoard();
});

// ---------- Quest board ----------
function drawBoard() {
  const members = load("tensuwa_members", []);
  $("total").textContent = members.length;
  $("board").innerHTML = "";
  members.slice(-8).reverse().forEach((m) => {
    const card = document.createElement("div");
    card.className = "card";
    [`No. ${m.id}`, m.name, `${m.race} - ${m.job}`, `Rank ${m.rank}`].forEach((line) => {
      const p = document.createElement("p");
      p.textContent = line;
      card.append(p);
    });
    $("board").append(card);
  });
}
$("clearBoard").addEventListener("click", () => { localStorage.removeItem("tensuwa_members"); drawBoard(); });
drawBoard();
