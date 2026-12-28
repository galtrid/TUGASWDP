let ink = document.getElementById("ink");
let links = document.querySelectorAll("a");

function go(page) {
  if (page == "index.html") {
    ink.className = "iris";
    ink.textContent = "ぷよん";
  }
  if (page == "lore.html") {
    ink.className = "slash";
    ink.textContent = "ザシュ";
  }
  if (page == "characters.html") {
    ink.className = "flip";
    ink.textContent = "パラッ";
  }
  if (page == "world.html") {
    ink.className = "iris";
    ink.textContent = "ゴゴゴ";
  }
  if (page == "predator.html") {
    ink.className = "zoom";
    ink.textContent = "ドドド";
  }
  if (page == "guild.html") {
    ink.className = "flip";
    ink.textContent = "バン";
  }
  if (page == "credits.html") {
    ink.className = "slash";
    ink.textContent = "キラッ";
  }
  setTimeout(function () {
    location.href = page;
  }, 600);
}

for (let i = 0; i < links.length; i++) {
  let page = links[i].getAttribute("href");
  if (page.includes("#")) continue;
  links[i].onclick = function (event) {
    event.preventDefault();
    go(page);
  };
}

window.onpageshow = function () {
  ink.className = "";
};
