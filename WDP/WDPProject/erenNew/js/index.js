let layers = document.querySelectorAll(".layer");
let slime = document.getElementById("slime");

let speeds = [5, 10, 14, 20, 28, 36, 50];

document.onmousemove = function (event) {
  let x = event.clientX / window.innerWidth - 0.5;
  let y = event.clientY / window.innerHeight - 0.5;
  for (let i = 0; i < layers.length; i++) {
    layers[i].style.transform = "translate(" + -x * speeds[i] + "px, " + -y * speeds[i] / 2 + "px)";
  }
};

function enter() {
  slime.classList.add("leap");
  setTimeout(function () {
    goTo("lore.html");
  }, 800);
}
