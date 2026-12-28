let forest = document.getElementById("forest");
let layers = document.querySelectorAll(".layer");

let speeds = [5, 10, 20, 28, 50];

forest.onmousemove = function (event) {
  let x = event.clientX / window.innerWidth - 0.5;
  for (let i = 0; i < layers.length; i++) {
    layers[i].style.transform = "translateX(" + -x * speeds[i] + "px)";
  }
};

function talk(npc, text) {
  let old = npc.querySelector(".bubble");
  if (old != null) return;
  let bubble = document.createElement("p");
  bubble.className = "bubble";
  bubble.textContent = text;
  npc.append(bubble);
  npc.classList.add("jump");
  setTimeout(function () {
    npc.classList.remove("jump");
  }, 500);
  setTimeout(function () {
    bubble.remove();
  }, 2000);
}

function veldoraTalk(npc) {
  talk(npc, "Kwahaha!");
  forest.classList.add("quake");
  setTimeout(function () {
    forest.classList.remove("quake");
  }, 400);
}


let volumes = document.querySelectorAll(".volume");
let volumeName = document.getElementById("volumeName");
let number = 0;
let timer;

function show(i) {
  number = i;
  for (let j = 0; j < volumes.length; j++) {
    let far = j - number;
    if (far > 5) far = far - volumes.length;
    if (far < -5) far = far + volumes.length;

    let turn = 0;
    if (far < 0) turn = 45;
    if (far > 0) turn = -45;
    let deep = Math.abs(far);
    volumes[j].style.transform = "translateX(" + far * 150 + "px) translateZ(" + -deep * 120 + "px) rotateY(" + turn + "deg)";
    volumes[j].style.zIndex = 10 - deep;
    volumes[j].style.opacity = 1;
    if (deep > 3) volumes[j].style.opacity = 0;
  }
  volumeName.textContent = "Vol. " + (number + 1);

  clearInterval(timer);
  timer = setInterval(next, 4000);
}

function next() {
  number = number + 1;
  if (number == volumes.length) {
    number = 0;
  }
  show(number);
}

function prev() {
  number = number - 1;
  if (number < 0) {
    number = volumes.length - 1;
  }
  show(number);
}

document.onkeydown = function (event) {
  if (event.target.tagName == "VIDEO") return;
  if (event.key == "ArrowLeft") prev();
  if (event.key == "ArrowRight") next();
};


let panels = document.querySelectorAll(".panel");

function showPanels() {
  for (let i = 0; i < panels.length; i++) {
    if (panels[i].getBoundingClientRect().top < window.innerHeight * 0.85) {
      panels[i].classList.add("seen");
    }
  }
}

window.onscroll = showPanels;

show(0);
showPanels();
