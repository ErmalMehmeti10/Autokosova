const track = document.querySelector(".track");
const total = document.querySelectorAll(".slide").length;
let index = 0;

function show(n) {
  index = (n + total) % total;
  track.style.transform = "translateX(-" + index * 100 + "%)";
}

document.querySelector(".next").onclick = () => show(index + 1);
document.querySelector(".prev").onclick = () => show(index - 1);
setInterval(() => show(index + 1), 3000);