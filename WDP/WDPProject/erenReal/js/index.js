let slime = document.getElementById("slime");
let speeds = [90, 60, 40, 20, 10];

document.onmousemove = function (event) {
  let x = event.clientX / window.innerWidth - 0.5;
  let positions = [];
  for (let i = 0; i < speeds.length; i++) {
    positions.push(50 + x * speeds[i] + "% 50%");
  }
  document.body.style.backgroundPosition = positions.join(", ");
};

slime.onclick = function (event) {
  event.preventDefault();
  slime.classList.add("leap");
  setTimeout(function () {
    slime.classList.remove("leap");
    go("lore.html");
  }, 800);
};
