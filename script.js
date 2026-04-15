const buttons = document.querySelectorAll(".btn");

const resultEl = document.getElementById("result");
const playerScoreEl = document.getElementById("user-score");
const computerScoreEl = document.getElementById("computer-score");

let playerScore = 0;
let computerScore = 0;

const maxScore = 5; 

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    // game already over na stop
    if (playerScore === maxScore || computerScore === maxScore) return;

    const result = playRound(button.id, computerPlay());

    // show result
    resultEl.textContent = result;

    // animation
    resultEl.classList.remove("win", "lose");

    if (result.includes("win")) {
      resultEl.classList.add("win");
    } else if (result.includes("lose")) {
      resultEl.classList.add("lose");
    }

    // check game over
    checkGameOver();
  });
});

function computerPlay() {
  const choices = ["rock", "paper", "scissors"];
  const randomChoice = Math.floor(Math.random() * choices.length);
  return choices[randomChoice];
}

function playRound(playerSelection, computerSelection) {
  if (playerSelection === computerSelection) {
    return "It's a tie!";
  } else if (
    (playerSelection === "rock" && computerSelection === "scissors") ||
    (playerSelection === "paper" && computerSelection === "rock") ||
    (playerSelection === "scissors" && computerSelection === "paper")
  ) {
    playerScore++;
    playerScoreEl.textContent = playerScore;
    return "You win! " + playerSelection + " beats " + computerSelection;
  } else {
    computerScore++;
    computerScoreEl.textContent = computerScore;
    return "You lose! " + computerSelection + " beats " + playerSelection;
  }
}

// GAME OVER FUNCTION
function checkGameOver() {
  if (playerScore === maxScore) {
    resultEl.textContent = "🎉 You WON the GAME!";
    disableButtons();
  } else if (computerScore === maxScore) {
    resultEl.textContent = "💻 Computer WON the GAME!";
    disableButtons();
  }
}

// disable buttons
function disableButtons() {
  buttons.forEach((button) => {
    button.disabled = true;
  });
}

// Reset Button
const resetBtn = document.getElementById('reset')
resetBtn.addEventListener("click", resetGame);

function resetGame() {
  playerScore = 0;
  computerScore = 0;

  playerScoreEl.textContent = 0;
  computerScoreEl.textContent = 0;

  resultEl.textContent = "Game Reset! Start again 😎";
  resultEl.classList.remove("win", "lose");

  buttons.forEach((button) => {
    button.disabled = false;
  });
}