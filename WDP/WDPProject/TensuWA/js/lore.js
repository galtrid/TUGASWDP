// Forest characters: speech bubble
document.querySelectorAll(".npc").forEach((npc) => {
  npc.addEventListener("click", () => {
    if (npc.querySelector(".say")) return;
    const say = document.createElement("span");
    say.className = "say";
    say.textContent = npc.dataset.say;
    npc.append(say);
    setTimeout(() => say.remove(), 1500);
  });
});

// Coverflow: volumes 01 to 10
const total = 10;
let vol = 0;
for (let i = 0; i < total; i++) {
  const b = document.createElement("button");
  b.className = "box vol";
  b.textContent = "VOLUME " + String(i + 1).padStart(2, "0");
  b.addEventListener("click", () => showVol(i));
  $("coverflow").append(b);
}
function showVol(i) {
  vol = (i + total) % total;
  [...$("coverflow").children].forEach((c, n) => {
    const d = n - vol, side = Math.sign(d);
    c.style.transform = `translateX(${d * 130 + side * 60}px) translateZ(${-Math.abs(d) * 90}px) rotateY(${-side * 40}deg)`;
    c.style.zIndex = total - Math.abs(d);
    c.style.opacity = Math.abs(d) > 3 ? 0 : 1;
    c.style.pointerEvents = Math.abs(d) > 3 ? "none" : "auto";
  });
  $("volName").textContent = "Vol. " + String(vol + 1).padStart(2, "0");
}
$("prevVol").addEventListener("click", () => showVol(vol - 1));
$("nextVol").addEventListener("click", () => showVol(vol + 1));
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") showVol(vol - 1);
  if (e.key === "ArrowRight") showVol(vol + 1);
});
showVol(0);
