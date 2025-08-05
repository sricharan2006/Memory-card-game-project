// Game data and DOM elements
const emojis = ["🍎", "🍕", "🐶", "🚗", "🎈", "🌈", "🎮", "🎵"];
let cards = [...emojis, ...emojis];
let board = document.getElementById('game-board');
let startBtn = document.getElementById('start-btn');
let resetBtn = document.getElementById('reset-btn');
let flipCountText = document.getElementById('flip-count');
let timerText = document.getElementById('time');
let winMessage = document.getElementById('win-message');
let finalFlips = document.getElementById('final-flips');
let finalTime = document.getElementById('final-time');

// Game state
let flippedCards = [];
let matchedPairs = 0;
let flipCount = 0;
let time = 0;
let timerInterval;
let gameStarted = false;

// Shuffle the cards
function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

// Create and display the card grid
function createBoard() {
  board.innerHTML = '';
  shuffle(cards);
  cards.forEach(emoji => {
    const card = document.createElement('div');
    card.classList.add('card');
    card.dataset.emoji = emoji;
    card.innerHTML = "❓";
    board.appendChild(card);
  });
}

// Start the timer
function startTimer() {
  timerInterval = setInterval(() => {
    time++;
    timerText.textContent = `${time}s`;
  }, 1000);
}

// Reset everything
function resetGame() {
  flippedCards = [];
  matchedPairs = 0;
  flipCount = 0;
  time = 0;
  gameStarted = false;
  clearInterval(timerInterval);
  flipCountText.textContent = '0';
  timerText.textContent = '0s';
  winMessage.classList.add('hidden');
  createBoard();
}

// Handle card flip logic
function flipCard(card) {
  if (
    card.classList.contains("flipped") ||
    card.classList.contains("matched") ||
    flippedCards.length === 2
  ) return;

  if (!gameStarted) {
    gameStarted = true;
    startTimer();
  }

  card.classList.add("flipped");
  card.innerHTML = card.dataset.emoji;
  flippedCards.push(card);

  if (flippedCards.length === 2) {
    flipCount++;
    flipCountText.textContent = flipCount;
    const [first, second] = flippedCards;

    if (first.dataset.emoji === second.dataset.emoji) {
      // Match found
      first.classList.add("matched");
      second.classList.add("matched");
      flippedCards = [];
      matchedPairs += 2;

      // Check win
      if (matchedPairs === cards.length) {
        clearInterval(timerInterval);
        finalFlips.textContent = flipCount;
        finalTime.textContent = time;
        winMessage.classList.remove('hidden');
      }
    } else {
      // Not matched - flip back
      setTimeout(() => {
        first.classList.remove("flipped");
        second.classList.remove("flipped");
        first.innerHTML = "❓";
        second.innerHTML = "❓";
        flippedCards = [];
      }, 800);
    }
  }
}

// Event listeners
board.addEventListener("click", (e) => {
  if (e.target.classList.contains("card")) {
    flipCard(e.target);
  }
});

startBtn.addEventListener("click", () => {
  resetGame();
  gameStarted = true;
  startTimer();
});

resetBtn.addEventListener("click", () => {
  resetGame();
});

// Initial board
createBoard();
