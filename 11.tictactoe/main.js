// const board = document.querySelector(".board");
// const squares = document.querySelectorAll(".square");
// const message = document.querySelector(".message");
// const restartBtn = document.querySelector(".restart-button");
// const players = ["X", "O"];

// let currentPlayer = players[0];

// message.textContent = `X's turn`;

// const winningPatterns = [
//   [0, 1, 2],
//   [3, 4, 5],
//   [6, 7, 8],
//   [0, 3, 6],
//   [1, 4, 7],
//   [2, 5, 8],
//   [0, 4, 8],
//   [2, 4, 6],
// ];

// for (let i = 0; i < squares.length; i++) {
//   squares[i].addEventListener("click", () => {
//     if (squares[i].textContent !== "" || checkWinner(currentPlayer)) {
//       return;
//     }

//     squares[i].textContent = currentPlayer;

//     if (checkWinner(currentPlayer)) {
//       message.textContent = `Game Over.${currentPlayer} wins the game! Please restart the game`;
//       return;
//     }

//     if (checkTieResult(currentPlayer)) {
//       message.textContent = `Game tied! Please restart the game`;
//       return;
//     }

//     currentPlayer = currentPlayer === players[0] ? players[1] : players[0];

//     if (currentPlayer === players[0]) {
//       message.textContent = `X's Turn`;
//     } else {
//       message.textContent = `O's Turn`;
//     }
//   });
// }

// function checkWinner(player) {
//   for (let i = 0; i < winningPatterns.length; i++) {
//     const [a, b, c] = winningPatterns[i];

//     if (
//       squares[a].textContent === player &&
//       squares[b].textContent === player &&
//       squares[c].textContent === player
//     ) {
//       return true;
//     }
//   }

//   return false;
// }

// function checkTieResult() {
//   for (let i = 0; i < squares.length; i++) {
//     if (squares[i].textContent === "") {
//       return false;
//     }
//   }
//   return true;
// }

// function restartGame() {
//   for (let i = 0; i < squares.length; i++) {
//     squares[i].textContent = "";
//   }

//   message.textContent = `X's turn`;
//   currentPlayer = players[0];
// }

// restartBtn.addEventListener("click", () => {
//   restartGame();
// });



const board = document.querySelector(".board");
const squares = document.querySelectorAll(".square");
const message = document.querySelector(".message");
const restartBtn = document.querySelector(".restart-button");

const players = ["X", "O"];
let currentPlayer = players[0];
let gameOver = false;

const winningPatterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

// Display the starting player
message.textContent = `${currentPlayer}'s turn`;

// Handle square clicks
for (let i = 0; i < squares.length; i++) {
  squares[i].addEventListener("click", () => {

    // Prevent clicking occupied squares or playing after game over
    if (squares[i].textContent !== "" || gameOver) {
      return;
    }

    // Place the current player's mark
    squares[i].textContent = currentPlayer;

    // Check for a winner
    if (checkWinner(currentPlayer)) {
      message.textContent = `Game Over! ${currentPlayer} wins! Please restart the game.`;
      gameOver = true;
      return;
    }

    // Check for a tie
    if (checkTieResult()) {
      message.textContent = "Game tied! Please restart the game.";
      gameOver = true;
      return;
    }

    // Switch players
    currentPlayer = currentPlayer === players[0] ? players[1] : players[0];

    // Update the message
    message.textContent = `${currentPlayer}'s turn`;
  });
}

// Check whether a player has won
function checkWinner(player) {
  for (let i = 0; i < winningPatterns.length; i++) {
    const [a, b, c] = winningPatterns[i];

    if (
      squares[a].textContent === player &&
      squares[b].textContent === player &&
      squares[c].textContent === player
    ) {
      return true;
    }
  }

  return false;
}

// Check whether the game is tied
function checkTieResult() {
  for (let i = 0; i < squares.length; i++) {
    if (squares[i].textContent === "") {
      return false;
    }
  }

  return true;
}

// Restart the game
function restartGame() {
  for (let i = 0; i < squares.length; i++) {
    squares[i].textContent = "";
  }

  currentPlayer = players[0];
  gameOver = false;

  message.textContent = `${currentPlayer}'s turn`;
}

// Restart button event listener
restartBtn.addEventListener("click", restartGame);
