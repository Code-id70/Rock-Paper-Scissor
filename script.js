// =======================================
// ROCK PAPER SCISSORS GAME
// =======================================

// Load score from Local Storage
let score = JSON.parse(localStorage.getItem('score')) || {
  wins: 0,
  losses: 0,
  ties: 0
};

// Display score when page loads
updateScoreDisplay();

// =======================================
// AUTO PLAY
// =======================================

let isAutoPlaying = false;
let intervalId;

function autoPlay() {

  const buttonElement = document.querySelector('.js-change');

  if (!isAutoPlaying) {

    intervalId = setInterval(() => {

      const playerMove = pickComputerMove();
      playgame(playerMove);

    }, 2000);

    isAutoPlaying = true;

    buttonElement.innerHTML = " Stop Auto Play";
    buttonElement.classList.add("is-playing");

  } else {

    clearInterval(intervalId);

    isAutoPlaying = false;

    buttonElement.innerHTML = " Auto Play";
    buttonElement.classList.remove("is-playing");

  }

}

// =======================================
// KEYBOARD SHORTCUTS
// =======================================

document.body.addEventListener('keydown', (event) => {

  if (event.key === 'r') {
    playgame('Rock');
  }

  if (event.key === 'p') {
    playgame('Paper');
  }

  if (event.key === 's') {
    playgame('Scissors');
  }

});

// =======================================
// PLAY GAME
// =======================================

function playgame(playerMove) {

  const computerMove = pickComputerMove();

  const result = getResult(playerMove, computerMove);

  if (result === 'You Win') {

    score.wins++;

  } else if (result === 'You lose') {

    score.losses++;

  } else {

    score.ties++;

  }

  localStorage.setItem('score', JSON.stringify(score));

  updateScoreDisplay(playerMove, computerMove, result);

}

// =======================================
// COMPUTER MOVE
// =======================================

function pickComputerMove() {

  const randomNumber = Math.random();

  if (randomNumber < 1 / 3) {

    return 'Rock';

  } else if (randomNumber < 2 / 3) {

    return 'Paper';

  } else {

    return 'Scissors';

  }

}

// =======================================
// GAME LOGIC
// =======================================

function getResult(playerMove, computerMove) {

  if (playerMove === computerMove) {
    return 'Tie';
  }

  if (
    (playerMove === 'Rock' && computerMove === 'Scissors') ||
    (playerMove === 'Paper' && computerMove === 'Rock') ||
    (playerMove === 'Scissors' && computerMove === 'Paper')
  ) {

    return 'You Win';

  }

  return 'You lose';

}

// =======================================
// UPDATE UI
// =======================================

function updateScoreDisplay(playerMove = '', computerMove = '', result = '') {

  // Score cards
  document.querySelector('.js-wins').textContent = score.wins;
  document.querySelector('.js-losses').textContent = score.losses;
  document.querySelector('.js-ties').textContent = score.ties;

  // Result card
  const resultContainer = document.querySelector('.js-points');

  if (playerMove && computerMove) {

    let resultClass = '';
    let resultTitle = '';

    if (result === 'You Win') {
      resultClass = 'win-text';
      resultTitle = 'You Win!';
    } else if (result === 'You lose') {
      resultClass = 'lose-text';
      resultTitle = 'You Lost';
    } else {
      resultClass = 'tie-text';
      resultTitle = "It's a Tie";
    }

    resultContainer.innerHTML = `

      <div class="match-result ${resultClass}">
          ${resultTitle}
      </div>

      <div class="battle">

          <div class="player-choice">

              <h4>You</h4>

              <img
                src="gallery/${playerMove.toLowerCase()}.png"
                class="battle-icon"
              >

          </div>

          <div class="vs">VS</div>

          <div class="player-choice">

              <h4>Computer</h4>

              <img
                src="gallery/${computerMove.toLowerCase()}.png"
                class="battle-icon"
              >

          </div>

      </div>

    `;

  } else {

    resultContainer.innerHTML = `

    `;

  }

}

// =======================================
// RESET SCORE
// =======================================

function resetScore() {

  score = {

    wins: 0,
    losses: 0,
    ties: 0

  };

  localStorage.setItem('score', JSON.stringify(score));

  updateScoreDisplay();

}

const modal = document.getElementById('intro-modal');
const modalOk = document.getElementById('intro-ok');
modalOk.addEventListener('click', () => {
  modal.classList.add('hidden');
});