let forest = document.getElementById("forest");
let volumes = document.querySelectorAll(".volume");
let volumeName = document.getElementById("volumeName");
let panels = document.querySelectorAll(".panel");
let speeds = [90, 60, 40, 20, 10];
let number = 0;
let timer;

forest.onmousemove = function (event) {
  let x = event.clientX / window.innerWidth - 0.5;
  let positions = [];
  for (let i = 0; i < speeds.length; i++) {
    positions.push(50 + x * speeds[i] + "% 50%");
  }
  forest.style.backgroundPosition = positions.join(", ");
};

function talk(card) {
  card.classList.add("talk");
  setTimeout(function () {
    card.classList.remove("talk");
  }, 2000);
}

function shake() {
  forest.classList.add("shake");
  setTimeout(function () {
    forest.classList.remove("shake");
  }, 400);
}

function show(i) {
  number = i;
  for (let j = 0; j < volumes.length; j++) {
    let far = j - number;
    let turn = 0;
    if (far < 0) turn = 45;
    if (far > 0) turn = -45;
    volumes[j].style.transform = "translateX(" + far * 130 + "px) rotateY(" + turn + "deg)";
    volumes[j].style.zIndex = 10 - Math.abs(far);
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
  if (event.key == "ArrowLeft") prev();
  if (event.key == "ArrowRight") next();
};

window.onscroll = function () {
  for (let i = 0; i < panels.length; i++) {
    if (panels[i].getBoundingClientRect().top < window.innerHeight - 100) {
      panels[i].classList.add("show");
    }
  }
};

show(0);
