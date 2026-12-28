let sky = document.getElementById("sky");
let parade = document.getElementById("parade");
let images = [
  "assets/Scene/shuna.webp",
  "assets/Scene/shion.webp",
  "assets/Scene/gobta.webp",
  "assets/Scene/milim.webp",
  "assets/Scene/veldora.webp",
  "assets/Scene/ranga.webp",
  "assets/Scene/benimaru.webp",
  "assets/Scene/rimuru.webp"
];

for (let i = 0; i < 100; i++) {
  let star = document.createElement("div");
  star.className = "star";
  star.style.left = Math.random() * 100 + "%";
  star.style.top = Math.random() * 80 + "%";
  star.style.animationDelay = Math.random() * 2 + "s";
  sky.prepend(star);
}

for (let i = 0; i < images.length * 2; i++) {
  let img = document.createElement("img");
  img.src = images[i % images.length];
  img.alt = "";
  parade.append(img);
}
