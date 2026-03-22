const btn = document.getElementById("startBtn");
const message = document.getElementById("message");
const music = document.getElementById("music");

const text = "Zulfiqar ki taraf se... I Love You Jaan ❤️🥺.....................I Love You SANIYA ❤️...... Tum meri sab kuch ho 💖";

let i = 0;

btn.addEventListener("click", () => {
  btn.style.display = "none";
  music.muted = false;
music.play().catch(() => {
  alert("Click again to play music 🎵");
});
  typeEffect();
});

function typeEffect() {
  if (i < text.length) {
    message.innerHTML += text.charAt(i);
    i++;
    setTimeout(typeEffect, 80);
  }
}