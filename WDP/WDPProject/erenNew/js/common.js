let transitions = {
  "index.html": { style: "iris", sound: "ぷよん" },
  "lore.html": { style: "slash", sound: "ザシュ" },
  "characters.html": { style: "flip", sound: "パラッ" },
  "world.html": { style: "iris", sound: "ゴゴゴ" },
  "predator.html": { style: "zoom", sound: "ドドド" },
  "guild.html": { style: "flip", sound: "バン" },
  "credits.html": { style: "slash", sound: "キラッ" }
};

function goTo(link) {
  if (document.querySelector(".ink") != null) return;
  let page = link.split("#")[0];
  let ink = document.createElement("div");
  let sound = document.createElement("span");
  ink.className = "ink " + transitions[page].style;
  sound.textContent = transitions[page].sound;
  ink.append(sound);
  document.documentElement.append(ink);
  shakeScreen();
  setTimeout(function () {
    location.href = link;
  }, 700);
}

function shakeScreen() {
  document.body.classList.add("quake");
  setTimeout(function () {
    document.body.classList.remove("quake");
  }, 400);
}

document.onclick = function (event) {
  let a = event.target.closest("a");
  if (a == null || event.ctrlKey || event.shiftKey || event.metaKey) return;
  let link = a.getAttribute("href");
  let page = link.split("#")[0];
  if (transitions[page] == undefined) return;
  if (link.includes("#") && location.pathname.endsWith(page)) return;
  event.preventDefault();
  goTo(link);
};

window.onpageshow = function () {
  let ink = document.querySelector(".ink");
  if (ink != null) ink.remove();
  let slime = document.querySelector(".leap");
  if (slime != null) slime.classList.remove("leap");
};
