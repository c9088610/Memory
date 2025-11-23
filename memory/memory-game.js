document.addEventListener('DOMContentLoaded', function () {
  const foodEmojis = ['🍎','🍕','🍔','🍟','🍇','🍉','🍦','🍩'];
  let cards = [...foodEmojis, ...foodEmojis].sort(() => Math.random() - 0.5);
  let flippedCards = [];
  let matchedCount = 0;
  let timer;
  let timeLeft = 60; // שניות

  const board = document.getElementById('game-board');
  const timerDisplay = document.getElementById('timer');

  function createBoard() {
    board.innerHTML = '';
    cards.forEach((emoji, idx) => {
      const card = document.createElement('div');
      card.className = 'card';
      card.dataset.index = idx;
      card.textContent = emoji;
      card.addEventListener('click', flipCard);
      board.appendChild(card);
    });
  }

  function flipCard(e) {
    const card = e.target;
    if (card.classList.contains('flipped') || card.classList.contains('matched') || flippedCards.length === 2) return;
    card.classList.add('flipped');
    flippedCards.push(card);

    if (flippedCards.length === 2) {
      const [card1, card2] = flippedCards;
      if (card1.textContent === card2.textContent) {
        card1.classList.add('matched');
        card2.classList.add('matched');
        matchedCount += 2;
        flippedCards = [];
        if (matchedCount === cards.length) {
          clearInterval(timer);
          setTimeout(showWin, 500);
        }
      } else {
        setTimeout(() => {
          card1.classList.remove('flipped');
          card2.classList.remove('flipped');
          flippedCards = [];
        }, 1000);
      }
    }
  }

  function startTimer() {
    timerDisplay.textContent = `זמן שנותר: ${timeLeft} שניות`;
    timer = setInterval(() => {
      timeLeft--;
      timerDisplay.textContent = `זמן שנותר: ${timeLeft} שניות`;
      if (timeLeft === 0) {
        clearInterval(timer);
        setTimeout(() => alert('הזמן נגמר! נסה שוב.'), 500);
        Array.from(document.getElementsByClassName('card')).forEach(card => {
          card.classList.add('matched');
        });
      }
    }, 1000);
  }

  function showWin() {
    const winMsg = document.getElementById('win-message');
    winMsg.innerHTML = '<span style="font-size:2.5em;color:#4dff4d;background:#ff4d4d;padding:30px 60px;border-radius:30px;border:6px solid orange;box-shadow:0 4px 24px #ffe066;">ניצחת!!!! כל הכבוד!!!</span>';
    winMsg.style.display = 'block';
    winMsg.style.position = 'fixed';
    winMsg.style.top = '40%';
    winMsg.style.left = '50%';
    winMsg.style.transform = 'translate(-50%, -50%)';
    winMsg.style.zIndex = '10000';
  }

  createBoard();
  startTimer();
});
