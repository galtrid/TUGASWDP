// ----- forest -----
let layers = document.querySelectorAll(".layer");

function moveForest(event) {
  let x = event.clientX / window.innerWidth - 0.5;    // -0.5 is left, 0.5 is right
  let y = event.clientY / window.innerHeight - 0.5;
  for (let i = 0; i < layers.length; i++) {
    let speed = i * 15;                               // front layers move more
    layers[i].style.transform = "translate(" + (-x * speed) + "px, " + (-y * speed) + "px)";
  }
}

function talk(character) {
  character.classList.add("talk");
  setTimeout(function () {
    character.classList.remove("talk");
  }, 1500);
}

function shake() {
  document.body.classList.add("shake");
  setTimeout(function () {
    document.body.classList.remove("shake");
  }, 400);
}


// ----- manga volumes -----
let volumes = document.getElementById("volumes");
let volumeName = document.getElementById("volumeName");
let images = [
  "../assets/Manga/vol01.jpg",
  "../assets/Manga/vol02.jpg",
  "../assets/Manga/vol03.jpg",
  "../assets/Manga/vol04.jpg",
  "../assets/Manga/vol05.jpg",
  "../assets/Manga/vol06.jpg",
  "../assets/Manga/vol07.jpg",
  "../assets/Manga/vol08.jpg",
  "../assets/Manga/vol09.jpg",
  "../assets/Manga/vol10.jpg"
];
let number = 0;
let timer;

// make one picture for every volume
for (let i = 0; i < images.length; i++) {
  let img = document.createElement("img");
  img.src = images[i];
  img.alt = "Volume " + (i + 1);
  img.onclick = function () {
    number = i;
    showVolume();
  };
  volumes.append(img);
}

function showVolume() {
  for (let i = 0; i < images.length; i++) {
    let img = volumes.children[i];
    let far = i - number;                             // 0 is the middle one
    if (far > 5) far = far - images.length;           // so the last one is beside the first one
    if (far < -5) far = far + images.length;

    let turn = 0;
    if (far < 0) turn = 40;
    if (far > 0) turn = -40;

    img.style.transform = "translateX(" + far * 160 + "px) translateZ(" + Math.abs(far) * -100 + "px) rotateY(" + turn + "deg)";
    img.style.zIndex = 10 - Math.abs(far);
    if (Math.abs(far) > 2) {
      img.style.opacity = 0;
      img.style.pointerEvents = "none";
    } else {
      img.style.opacity = 1;
      img.style.pointerEvents = "auto";
    }
  }
  volumeName.textContent = "Vol. " + (number + 1);

  clearInterval(timer);                               // start counting again
  timer = setInterval(next, 4000);                    // go to the next one by itself
}

function next() {
  number = number + 1;
  if (number == images.length) {
    number = 0;                   // after the last one, go to the first
  }
  showVolume();
}

function prev() {
  number = number - 1;
  if (number < 0) {
    number = images.length - 1;   // before the first one, go to the last
  }
  showVolume();
}

document.onkeydown = function (event) {
  if (event.target.tagName == "VIDEO") return;        // the trailer uses the arrow keys too
  if (event.key == "ArrowLeft") prev();
  if (event.key == "ArrowRight") next();
};

showVolume();


// ----- story panels -----
let panels = document.querySelectorAll(".panel");

function showPanels() {
  for (let i = 0; i < panels.length; i++) {
    if (panels[i].getBoundingClientRect().top < window.innerHeight - 100) {
      panels[i].classList.add("show");
    }
  }
}

window.onscroll = showPanels;
showPanels();
