// Shared by every page: helpers, navbar and footer
const $ = (id) => document.getElementById(id);

function load(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch (e) { return fallback; }
}
function save(key, value) { localStorage.setItem(key, JSON.stringify(value)); }

const pages = [
  { file: "lore.html", name: "Lore" },
  { file: "characters.html", name: "Characters" },
  { file: "world.html", name: "World" },
  { file: "predator.html", name: "Predator" },
  { file: "guild.html", name: "Guild" },
  { file: "credits.html", name: "Credits" }
];
const lastPart = location.pathname.split("/").pop();
const current = pages.findIndex((p) => p.file === lastPart);

if ($("navbar")) {
  const links = pages.map((p, i) => {
    const link = `<a href="${p.file}" class="${i === current ? "active" : ""}">0${i + 1} ${p.name}</a>`;
    if (i !== 0) return link;
    return `<div class="drop">${link}<div class="drop-menu">
      <a href="lore.html#forest">Jura forest</a><a href="lore.html#manga">Manga volumes</a>
      <a href="lore.html#trailer">Trailer</a><a href="lore.html#story">The story so far</a>
      <a href="lore.html#rules">Three rules</a></div></div>`;
  });
  links.splice(3, 0, `<a href="index.html" class="logo">TENSUWA</a>`);
  $("navbar").innerHTML = `<nav class="nav">${links.join("")}</nav>`;
}

if ($("footer")) {
  const next = pages[current + 1];
  const nextLink = next ? `To be continued - <a href="${next.file}">Chapter 0${current + 2}</a>` : "The end";
  $("footer").innerHTML = `<div class="foot"><div><h2>${nextLink}</h2><small>Credit line goes here.</small></div>
    <a class="btn red" href="index.html">Back to cover</a></div>`;
}
