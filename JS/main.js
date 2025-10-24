import { words } from "./word.js";

const title = document.querySelector(".title");
const input = document.querySelector(".input");
const scoreEl = document.querySelector(".score");
const secondEl = document.querySelector(".time-secont");
const minuteEl = document.querySelector(".time-minute");
const overlay = document.querySelector(".overlay");

let score = 0;
let time = 5;
// time

secondEl.textContent = time.toString().padStart(2, "0");
minuteEl.textContent = "00";

const timeInterval = setInterval(() => {
  if (time > 0) {
    time--;
    secondEl.textContent = time.toString().padStart(2, "0");
  } else {
    clearInterval(timeInterval);
    overlay.classList.remove("hidden");
  }
}, 1000);

// random word
let randomWord;
function randomWordFn() {
  randomWord = words[Math.floor(Math.random() * words.length)];
  title.textContent = randomWord;
}
randomWordFn();
// output word
input.addEventListener("input", () => {
  if (input.value.length !== randomWord.length) return;

  if (input.value === randomWord) {
    input.value = "";
    input.style.outline = "2px solid #123456";
    input.style.color = "#123456";
    console.log("Tog'ri");
    randomWordFn();
    score++;
    if (difficult === "easy") {
      time += 5;
    } else if (difficult === "medium") {
      time += 3;
    } else {
      time += 2;
    }
    scoreEl.textContent = `Score: ${score}`;
  } else {
    console.log("Noto'g'ri");
    input.style.outline = "2px solid red";
    input.style.color = "red";
  }
});

overlay.querySelector("button").addEventListener("click", () => {
  overlay.classList.add("hidden");
  score = 0;
  time = 5;
  secondEl.textContent = time.toString().padStart(2, "0");
  minuteEl.textContent = "00";
  scoreEl.textContent = `Score: ${score}`;
  input.value = "";
  randomWordFn();
});
let difficult = "easy";
// qiyinlik darajasi
document.querySelector(".select").addEventListener("change", (e) => {
  difficult = e.target.value;
});
