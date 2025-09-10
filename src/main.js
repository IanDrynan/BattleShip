import "./style.css";
import { setupDom, showShipsOnPlayerBoard } from "./domManager.js";
import { Game } from "./Game.js";

function setupListeners(game) {
  const enemyBoard = document.querySelector("#enemy-board");

  enemyBoard.addEventListener("click", (event) => {
    const target = event.target;
    if (target.classList.contains("cell")) {
      const x = target.getAttribute("data-x");
      const y = target.getAttribute("data-y");
      game.sendAttack(x, y);
    }
  });

  const newGameButton = document.querySelector("#new-game");
  newGameButton.addEventListener("click", () => {
    newGame();
  });
}
function newGame() {
  const game = new Game();
  setupDom();
  setupListeners(game);
  showShipsOnPlayerBoard(game.player.gameboard.board);
}
function main() {
  newGame();
}
main();
