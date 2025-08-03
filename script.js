const quotes = [
  "The quick brown fox jumps over the lazy dog.",
  "Typing is a fundamental skill for developers.",
  "Practice makes a man perfect in every field.",
  "JavaScript is fun and powerful for the web.",
  "Never give up. Great things take time."
];

const quoteDisplay = document.getElementById("quote");
const inputBox = document.getElementById("input");
const timerDisplay = document.getElementById("timer");
const wpmDisplay = document.getElementById("wpm");
const accuracyDisplay = document.getElementById("accuracy");
const restartBtn = document.getElementById("restart-btn");

let currentQuote = "";
let timer = null;
let time = 0;
let started = false;

// Get a random quote and display it with span for each character
function renderNewQuote() {
  const random = quotes[Math.floor(Math.random() * quotes.length)];
  currentQuote = random;
  quoteDisplay.innerHTML = "";

  random.split("").forEach(char => {
    const span = document.createElement("span");
    span.innerText = char;
    quoteDisplay.appendChild(span);
  });

  inputBox.value = "";
  time = 0;
  timerDisplay.innerText = "0";
  wpmDisplay.innerText = "0";
  accuracyDisplay.innerText = "100";
  started = false;
  clearInterval(timer);
}

// Start timer on first keypress
inputBox.addEventListener("input", () => {
  const input = inputBox.value;
  const quoteChars = quoteDisplay.querySelectorAll("span");
  let correct = 0;

  if (!started) {
    started = true;
    timer = setInterval(() => {
      time++;
      timerDisplay.innerText = time;
      updateWPMAndAccuracy();
    }, 1000);
  }

  quoteChars.forEach((char, index) => {
    const typedChar = input[index];
    if (typedChar == null) {
      char.classList.remove("correct", "incorrect");
    } else if (typedChar === char.innerText) {
      char.classList.add("correct");
      char.classList.remove("incorrect");
      correct++;
    } else {
      char.classList.add("incorrect");
      char.classList.remove("correct");
    }
  });

  if (input === currentQuote) {
    clearInterval(timer);
  }
});

function updateWPMAndAccuracy() {
  const input = inputBox.value;
  const wordsTyped = input.trim().split(" ").filter(w => w !== "").length;
  const correctChars = quoteDisplay.querySelectorAll("span.correct").length;
  const totalTyped = input.length;

  const wpm = time > 0 ? Math.round((wordsTyped / time) * 60) : 0;
  const accuracy = totalTyped > 0 ? Math.round((correctChars / totalTyped) * 100) : 100;

  wpmDisplay.innerText = wpm;
  accuracyDisplay.innerText = accuracy;
}

restartBtn.addEventListener("click", () => {
  renderNewQuote();
});

renderNewQuote(); // start with one
