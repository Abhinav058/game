const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");

const restartBtn = document.getElementById("restartBtn");
const resetScoreBtn = document.getElementById("resetScoreBtn");

const xScoreText = document.getElementById("xScore");
const oScoreText = document.getElementById("oScore");

const popup = document.getElementById("winnerPopup");
const popupText = document.getElementById("popupText");
const playAgainBtn = document.getElementById("playAgainBtn");

const modeButtons = document.querySelectorAll(".mode");

let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameActive = true;
let gameMode = "pvp";

let xScore = 0;
let oScore = 0;

const winPatterns = [
  [0,1,2],
  [3,4,5],
  [6,7,8],
  [0,3,6],
  [1,4,7],
  [2,5,8],
  [0,4,8],
  [2,4,6]
];

cells.forEach(cell => {
  cell.addEventListener("click", handleCellClick);
});

restartBtn.addEventListener("click", restartGame);
resetScoreBtn.addEventListener("click", resetScores);
playAgainBtn.addEventListener("click", restartGame);

modeButtons.forEach(btn => {
  btn.addEventListener("click", () => {

    modeButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    gameMode = btn.dataset.mode;

    restartGame();
  });
});

function handleCellClick(e){

  const cell = e.target;
  const index = cell.dataset.index;

  if(board[index] !== "" || !gameActive){
    return;
  }

  makeMove(index, currentPlayer);

  if(checkWinner()){
    endGame(`${currentPlayer} Wins!`);
    updateScore(currentPlayer);
    return;
  }

  if(board.every(cell => cell !== "")){
    endGame("It's a Draw!");
    return;
  }

  switchPlayer();

  if(gameMode === "ai" && currentPlayer === "O"){
    setTimeout(aiMove, 500);
  }
}

function makeMove(index, player){

  board[index] = player;

  cells[index].textContent = player;
  cells[index].classList.add(player.toLowerCase());
}

function switchPlayer(){

  currentPlayer = currentPlayer === "X" ? "O" : "X";

  statusText.textContent = `Player ${currentPlayer} Turn`;
}

function checkWinner(){

  for(let pattern of winPatterns){

    const [a,b,c] = pattern;

    if(
      board[a] &&
      board[a] === board[b] &&
      board[a] === board[c]
    ){

      cells[a].classList.add("winning-cell");
      cells[b].classList.add("winning-cell");
      cells[c].classList.add("winning-cell");

      return true;
    }
  }

  return false;
}

function endGame(message){

  gameActive = false;

  popup.classList.remove("hidden");
  popupText.textContent = message;
}

function restartGame(){

  board = ["", "", "", "", "", "", "", "", ""];
  currentPlayer = "X";
  gameActive = true;

  statusText.textContent = "Player X Turn";

  cells.forEach(cell => {

    cell.textContent = "";

    cell.classList.remove(
      "x",
      "o",
      "winning-cell"
    );
  });

  popup.classList.add("hidden");
}

function resetScores(){

  xScore = 0;
  oScore = 0;

  xScoreText.textContent = xScore;
  oScoreText.textContent = oScore;

  restartGame();
}

function updateScore(player){

  if(player === "X"){
    xScore++;
    xScoreText.textContent = xScore;
  }
  else{
    oScore++;
    oScoreText.textContent = oScore;
  }
}

function aiMove(){

  if(!gameActive){
    return;
  }

  let emptyCells = [];

  board.forEach((cell,index) => {

    if(cell === ""){
      emptyCells.push(index);
    }
  });

  let randomIndex =
    emptyCells[Math.floor(Math.random() * emptyCells.length)];

  makeMove(randomIndex, "O");

  if(checkWinner()){
    endGame("AI Wins!");
    updateScore("O");
    return;
  }

  if(board.every(cell => cell !== "")){
    endGame("It's a Draw!");
    return;
  }

  switchPlayer();
}