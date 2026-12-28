let bgs = document.querySelectorAll(".bg");
let cards = document.querySelectorAll(".card");
let count = document.getElementById("count");
let placeName = document.getElementById("placeName");
let story = document.getElementById("story");

// x and y are where the pin is on the map, in percent
let places = [
  { name: "Sealed Cave", color: "#4f7fa8", x: 62, y: 51, text: "A dark cave full of magic crystals. This is where a small slime woke up and met the Storm Dragon." },
  { name: "Great Forest of Jura", color: "#5fa84f", x: 77, y: 46, text: "A huge forest protected by Veldora's aura. Goblins, wolves and ogres all call it home." },
  { name: "Tempest", color: "#2f9e9e", x: 69, y: 58, text: "The town that Rimuwu built, where every monster can live together in peace." },
  { name: "Dwargon", color: "#b8793a", x: 66, y: 38, text: "The kingdom of the dwarves, hidden inside a mountain. The best blacksmiths work here." },
  { name: "Eurazania", color: "#c9a227", x: 75, y: 64, text: "The land of the beast people. They are proud, strong, and always ready to fight." },
  { name: "Ingrassia", color: "#6a7fd0", x: 45, y: 48, text: "A rich human kingdom with a big white castle. Shizu's students go to school here." },
  { name: "Ruberios", color: "#b04a6a", x: 33, y: 43, text: "A quiet holy empire. The holy knights live here, and they do not like monsters." }
];
let number = 0;
let timer;
let typing;

function show(i) {
  number = i;
  let place = places[number];
  for (let j = 0; j < places.length; j++) {
    bgs[j].classList.remove("show");
    cards[j].style.borderColor = "#222";
  }
  bgs[number].classList.add("show");
  cards[number].style.borderColor = place.color;
  story.style.borderColor = place.color;
  count.textContent = "Location " + (number + 1) + " / " + places.length;
  placeName.textContent = place.name;
  type(place.text);

  clearInterval(timer);                 // start counting again
  timer = setInterval(next, 9000);      // go to the next one by itself
}

function type(text) {
  let letter = 0;
  story.textContent = "";
  clearInterval(typing);                // stop the old text first
  typing = setInterval(function () {
    letter = letter + 1;
    story.textContent = text.slice(0, letter);
    if (letter == text.length) {
      clearInterval(typing);
    }
  }, 40);
}

function next() {
  number = number + 1;
  if (number == places.length) {
    number = 0;                         // after the last one, go to the first
  }
  show(number);
}

function prev() {
  number = number - 1;
  if (number < 0) {
    number = places.length - 1;         // before the first one, go to the last
  }
  show(number);
}


// world map
let mapBox = document.getElementById("mapBox");
let map = document.getElementById("map");
let pins = document.getElementById("pins");
let myPins = JSON.parse(localStorage.getItem("pins")) || [];
let mapOpen = false;
let dragging = false;
let zoom = 1;
let mapX = 0;
let mapY = 0;

function openMap() {
  mapOpen = true;
  mapBox.style.display = "block";
  clearInterval(timer);                 // wait while the map is open
  zoom = 1;
  mapX = (window.innerWidth - 1200) / 2;
  mapY = (window.innerHeight - 929) / 2;
  moveMap();
  showPins();
}

function closeMap() {
  mapOpen = false;
  mapBox.style.display = "none";
  show(number);
}

function moveMap() {
  map.style.transform = "translate(" + mapX + "px, " + mapY + "px) scale(" + zoom + ")";
}

function zoomMap(event) {
  event.preventDefault();
  let old = zoom;
  if (event.deltaY < 0) zoom = zoom * 1.1;
  if (event.deltaY > 0) zoom = zoom / 1.1;
  if (zoom > 4) zoom = 4;
  if (zoom < 0.5) zoom = 0.5;
  mapX = event.clientX - (event.clientX - mapX) * zoom / old;   // keep the mouse on the same spot
  mapY = event.clientY - (event.clientY - mapY) * zoom / old;
  moveMap();
}

function startDrag(event) {
  dragging = true;
}

function dragMap(event) {
  if (dragging == false) return;
  mapX = mapX + event.movementX;
  mapY = mapY + event.movementY;
  moveMap();
}

function stopDrag() {
  dragging = false;
}

function dropPin(event) {
  if (event.target.className != "") return;                     // only on the map picture
  let box = map.getBoundingClientRect();
  let x = (event.clientX - box.left) / box.width * 100;
  let y = (event.clientY - box.top) / box.height * 100;
  myPins.push({ x: x, y: y });
  localStorage.setItem("pins", JSON.stringify(myPins));
  showPins();
}

function clearPins() {
  myPins = [];
  localStorage.removeItem("pins");
  showPins();
}

function addPin(x, y, text) {
  let pin = document.createElement("div");
  pin.className = "pin";
  pin.style.left = x + "%";
  pin.style.top = y + "%";
  pin.textContent = text;
  pins.append(pin);
  return pin;
}

function showPins() {
  pins.innerHTML = "";
  for (let i = 0; i < places.length; i++) {
    let pin = addPin(places[i].x, places[i].y, places[i].name);
    pin.onclick = function () {
      number = i;
      closeMap();                       // closeMap shows the new place
    };
  }
  for (let i = 0; i < myPins.length; i++) {
    let pin = addPin(myPins[i].x, myPins[i].y, "My pin");
    pin.classList.add("mine");
  }
}

document.onkeydown = function (event) {
  if (mapOpen) {
    if (event.key == "Escape") closeMap();
    return;
  }
  if (event.key == "ArrowLeft") prev();
  if (event.key == "ArrowRight") next();
};

show(0);
