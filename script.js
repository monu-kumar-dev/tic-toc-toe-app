const gameBoard = document.querySelector(".game-board");
const para = document.querySelector(".para");
const winZero = document.getElementById("win-0");
const winX = document.getElementById("win-x");
const resetButton = document.querySelector(".reset-button");
const newGame = document.querySelector(".new-game-button");
const cells = document.querySelectorAll(".game-board div");

const win = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

// let start = 1;
let xPosition = [];
let yPosition = [];
let gameOver = false;
let playerOWin = 0;
let playerXWin = 0;
const totalCells = 9;

// const moveNext = (cell) => {
//   if (start % 2 !== 0) {
//     cell.innerText = "X";
//     xPosition.push(Number(cell.id));
//   } else {
//     cell.innerText = "O";
//     yPosition.push(Number(cell.id));
//   }
// };

let isXTurn = true;

const moveNext = (clickedCell) => {
  if (isXTurn) {
    clickedCell.innerText = "X";
    xPosition.push(Number(clickedCell.id));
  } else {
    clickedCell.innerText = "O";
    yPosition.push(Number(clickedCell.id));
  }

  isXTurn = !isXTurn;
};

const winningApproach = () => {
  for (let combination of win) {
    if (combination.every((id) => xPosition.includes(id))) {
      para.innerText = "X is Winner!";
      playerXWin += 1;
      winX.innerText = `Wins: ${playerXWin}`;
      gameOver = true;
      return true;
    }

    if (combination.every((id) => yPosition.includes(id))) {
      para.innerText = "O is Winner!";
      playerOWin += 1;
      winZero.innerText = `Wins: ${playerOWin}`;
      gameOver = true;
      return true;
    }
  }

  return false;
};

const drawApproach = () => {
  if (xPosition.length + yPosition.length === totalCells) {
    para.innerText = "Match is Draw!";
    gameOver = true;
  }
};

gameBoard.addEventListener("click", (event) => {
  const clickedCell = event.target;

  if (clickedCell.innerText !== "") {
    return;
  }

  if (gameOver) {
    return;
  }
  moveNext(clickedCell);

  if (winningApproach()) {
    return;
  }
  drawApproach();

  // if (gameOver === false) {
  //   start += 1;
  // }
});

const resetBoard = () => {
  cells.forEach((cell) => {
    cell.innerText = "";
  });
};

const resetWinScores = () => {
  playerOWin = 0;
  playerXWin = 0;

  winZero.innerText = "Wins: 0";
  winX.innerText = "Wins: 0";
};

const resetGameState = () => {
  // start = 1;
  isXTurn = true;
  xPosition = [];
  yPosition = [];
  gameOver = false;

  resetBoard();
  para.innerText = "Player X's Turn";
};

const resetGame = () => {
  resetGameState();
  resetWinScores();
};

const newGameHandler = () => {
  resetGameState();
};

resetButton.addEventListener("click", resetGame);
newGame.addEventListener("click", newGameHandler);
