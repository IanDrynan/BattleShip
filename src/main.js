import "./style.css";
import { addClassFromAttack } from "./domManager.js";
import { Game } from "./Game.js";

function setupListeners(game) {
  const enemyBoard = document.querySelector("#enemy-board");

  enemyBoard.addEventListener("click", (event) => {
    const target = event.target;
    if (target.classList.contains("cell")) {
      const x = target.getAttribute("data-x");
      const y = target.getAttribute("data-y");
      const result = game.sendAttack(x, y);
      if (result === "invalid") {
        return;
      } else {
        addClassFromAttack(result, x, y, "enemy");
        game.computerTurn();
      }
    }
  });

  const newGameButton = document.querySelector("#new-game");
  newGameButton.addEventListener("click", () => {
    main();
  });
}
function main() {
  const game = new Game();
  setupListeners(game);
}
main();
