export function setupDom() {
  const app = document.querySelector("#app");
  app.innerHTML = `
  <div id="game">
    <h1>BattleShip</h1>
    <div class="board" id="enemy-board">Enemys Board
      <div class="grid">
      </div>
    </div>
    <div class="board" id="player-board">Players Board
      <div class="grid">
      </div>
    </div>
    <button id="new-game">New Game</button>
  </div>
`;

  const enemyBoard = document.querySelector("#enemy-board");
  const playerBoard = document.querySelector("#player-board");

  for (let i = 0; i < 10; i++) {
    for (let j = 0; j < 10; j++) {
      const cell = document.createElement("button");
      cell.classList.add("cell");
      cell.setAttribute("data-x", i);
      cell.setAttribute("data-y", j);
      enemyBoard.firstElementChild.appendChild(cell);
      const cloned = cell.cloneNode(true);
      playerBoard.firstElementChild.appendChild(cloned);
    }
  }
}
export function showShipsOnPlayerBoard(board) {
  const playerBoard = document.querySelector("#player-board");
  for (let i = 0; i < board.length; i++) {
    for (let j = 0; j < board[i].length; j++) {
      if (board[i][j]) {
        const cell = playerBoard.querySelector(
          `.cell[data-x="${i}"][data-y="${j}"]`
        );
        cell.classList.add("ship");
      }
    }
  }
}
export function gameEnd(winner) {
  alert(`${winner.name} has won!`);
}
export function addClassFromAttack(result, x, y, playerName) {
  const board = document.querySelector(`#${playerName}-board`);
  const cell = board.querySelector(`.cell[data-x="${x}"][data-y="${y}"]`);
  if (result === "hit") {
    cell.classList.add("hit");
  } else if (result === "miss") {
    cell.classList.add("miss");
  } else if (result === "sunk") {
    cell.classList.add("hit");
    cell.classList.add("sunk");
  }
}
