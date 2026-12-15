const wordsList = [
  "kitob", "dastur", "kompyuter", "maktab", "dunyo", "odam", "vaqt", "bilim",
  "ilm", "yulduz", "quyosh", "shahar", "kocha", "daraxt", "suv", "havo",
  "tezlik", "klaviatura", "ekran", "oyna", "eshik", "qalam", "daftar", "stol",
  "stul", "telefon", "internet", "tarmoq", "kod", "sayt", "sahifa", "matn",
  "soz", "harf", "raqam", "hisob", "natija", "maqsad", "harakat", "muvaffaqiyat",
  "ertaga", "bugun", "kecha", "bahor", "yoz", "kuz", "qish", "shamol", "yomgir"
];

const wordsContainer = document.getElementById('words-container');
const hiddenInput = document.getElementById('hidden-input');
const timerEl = document.getElementById('timer');
const restartBtn = document.getElementById('restart-btn');
const resultBox = document.getElementById('result-box');
const typingArea = document.getElementById('typing-area');
const modeBtns = document.querySelectorAll('.mode-btn');

let timeLimit = 15;
let timeLeft = timeLimit;
let timer = null;
let isStarted = false;
let currentWordIndex = 0;
let currentLetterIndex = 0;
let correctChars = 0;
let totalChars = 0;

function generateWords() {
  wordsContainer.innerHTML = '';
  for (let i = 0; i < 40; i++) {
    const randomWord = wordsList[Math.floor(Math.random() * wordsList.length)];
    const wordDiv = document.createElement('div');
    wordDiv.className = 'word';
    
    randomWord.split('').forEach(char => {
      const span = document.createElement('span');
      span.className = 'letter';
      span.innerText = char;
      wordDiv.appendChild(span);
    });
    wordsContainer.appendChild(wordDiv);
  }
  updateCursor();
}

function updateCursor() {
  document.querySelectorAll('.letter').forEach(l => l.classList.remove('active'));
  const words = document.querySelectorAll('.word');
  if (words[currentWordIndex]) {
    const letters = words[currentWordIndex].querySelectorAll('.letter');
    if (letters[currentLetterIndex]) {
      letters[currentLetterIndex].classList.add('active');
    }
  }
}

function startTimer() {
  isStarted = true;
  timer = setInterval(() => {
    timeLeft--;
    timerEl.innerText = timeLeft;
    if (timeLeft <= 0) {
      finishTest();
    }
  }, 1000);
}

function finishTest() {
  clearInterval(timer);
  hiddenInput.disabled = true;
  typingArea.style.display = 'none';
  resultBox.style.display = 'block';

  const wpm = Math.round((correctChars / 5) / (timeLimit / 60));
  const accuracy = totalChars > 0 ? Math.round((correctChars / totalChars) * 100) : 0;

  document.getElementById('wpm-result').innerText = wpm;
  document.getElementById('acc-result').innerText = accuracy + '%';
}

function resetTest() {
  clearInterval(timer);
  isStarted = false;
  timeLeft = timeLimit;
  timerEl.innerText = timeLeft;
  currentWordIndex = 0;
  currentLetterIndex = 0;
  correctChars = 0;
  totalChars = 0;
  hiddenInput.disabled = false;
  hiddenInput.value = '';
  typingArea.style.display = 'block';
  resultBox.style.display = 'none';
  generateWords();
  hiddenInput.focus();
}

typingArea.addEventListener('click', () => hiddenInput.focus());
document.addEventListener('keydown', () => {
  if (!hiddenInput.disabled) hiddenInput.focus();
});

hiddenInput.addEventListener('keydown', (e) => {
  if (!isStarted && e.key.length === 1) {
    startTimer();
  }

  const words = document.querySelectorAll('.word');
  const currentWord = words[currentWordIndex];
  const letters = currentWord.querySelectorAll('.letter');

  if (e.key === 'Backspace') {
    if (currentLetterIndex > 0) {
      currentLetterIndex--;
      letters[currentLetterIndex].classList.remove('correct', 'incorrect');
    }
  } else if (e.key === ' ') {
    e.preventDefault();
    if (currentLetterIndex > 0) {
      currentWordIndex++;
      currentLetterIndex = 0;
      totalChars++;
      correctChars++;
    }
  } else if (e.key.length === 1) {
    if (currentLetterIndex < letters.length) {
      totalChars++;
      if (e.key === letters[currentLetterIndex].innerText) {
        letters[currentLetterIndex].classList.add('correct');
        correctChars++;
      } else {
        letters[currentLetterIndex].classList.add('incorrect');
      }
      currentLetterIndex++;
    }
  }
  updateCursor();
});

modeBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    modeBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    timeLimit = parseInt(btn.dataset.time);
    resetTest();
  });
});

restartBtn.addEventListener('click', resetTest);

generateWords();
hiddenInput.focus();
