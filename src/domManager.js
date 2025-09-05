export function setup() {
  const app = document.querySelector("#app");
  app.innerHTML = `
  <div>
    <div class="board" id="enemy-board">Enemys Board
      <div class="grid">
      </div>
    </div>
    <div class="board" id="player-board">Players Board
      <div class="grid">
      </div>
    </div>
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
