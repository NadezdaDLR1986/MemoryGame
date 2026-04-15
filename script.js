const cardsData = [
    'https://picsum.photos/id/237/100/100', 'https://picsum.photos/id/238/100/100',
    'https://picsum.photos/id/239/100/100', 'https://picsum.photos/id/240/100/100',
    'https://picsum.photos/id/241/100/100', 'https://picsum.photos/id/242/100/100',
    'https://picsum.photos/id/243/100/100', 'https://picsum.photos/id/244/100/100'
];

let firstCard, secondCard;
let hasFlippedCard = false;
let lockBoard = false; // Блокировка кликов
let timerInterval;
let seconds = 0;
let matchedPairs = 0;

const gameBoard = document.getElementById('game-board');
const timerDisplay = document.getElementById('timer');
const resetBtn = document.getElementById('reset-btn');
const bestScoreDisplay = document.getElementById('best-score');

// Загрузка рекорда из памяти браузера
function loadBestScore() {
    const best = localStorage.getItem('memory-best-score');
    bestScoreDisplay.textContent = best ? best : '-';
}

function startTimer() {
    clearInterval(timerInterval);
    seconds = 0;
    timerDisplay.textContent = seconds;
    timerInterval = setInterval(() => {
        seconds++;
        timerDisplay.textContent = seconds;
    }, 1000);
}

function flipCard() {
    if (lockBoard) return; // Если доска заблокирована - ничего не делаем
    if (this === firstCard) return; // Нельзя кликнуть дважды на одну и ту же карту

    this.classList.add('flip');

    if (!hasFlippedCard) {
        // Первый клик
        hasFlippedCard = true;
        firstCard = this;
        return;
    }

    // Второй клик
    secondCard = this;
    checkForMatch();
}

function checkForMatch() {
    let isMatch = firstCard.dataset.value === secondCard.dataset.value;
    isMatch ? disableCards() : unflipCards();
}

function disableCards() {
    firstCard.classList.add('matched');
    secondCard.classList.add('matched');
    
    matchedPairs++;
    if (matchedPairs === cardsData.length) {
        victory();
    }

    resetBoardState();
}

function unflipCards() {
    lockBoard = true; // Блокируем клики, пока карты переворачиваются обратно

    setTimeout(() => {
        firstCard.classList.remove('flip');
        secondCard.classList.remove('flip');
        resetBoardState();
    }, 1000); // Задержка 1 секунда
}

function resetBoardState() {
    [hasFlippedCard, lockBoard] = [false, false];
    [firstCard, secondCard] = [null, null];
}

function victory() {
    clearInterval(timerInterval);
    alert(`Победа! Ваше время: ${seconds} сек.`);
    
    // Сохранение рекорда
    const currentBest = localStorage.getItem('memory-best-score');
    if (!currentBest || seconds < currentBest) {
        localStorage.setItem('memory-best-score', seconds);
        loadBestScore();
        alert('Новый рекорд!');
    }
}

function initGame() {
    gameBoard.innerHTML = '';
    matchedPairs = 0;
    resetBoardState();
    loadBestScore();
    startTimer();

    const allCards = [...cardsData, ...cardsData].sort(() => Math.random() - 0.5);

    allCards.forEach(url => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.dataset.value = url;

        const img = document.createElement('img');
        img.classList.add('card-content');
        img.src = url;

        card.appendChild(img);
        card.addEventListener('click', flipCard);
        gameBoard.appendChild(card);
    });
}

resetBtn.addEventListener('click', initGame);

// Запуск игры при первой загрузке
initGame();