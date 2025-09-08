// import javascriptLogo from './javascript.svg'
// import viteLogo from '/vite.svg'
// import { setupCounter } from './counter.js'

// document.querySelector('#app').innerHTML = `
//   <div>
//     <a href="https://vite.dev" target="_blank">
//       <img src="${viteLogo}" class="logo" alt="Vite logo" />
//     </a>
//     <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript" target="_blank">
//       <img src="${javascriptLogo}" class="logo vanilla" alt="JavaScript logo" />
//     </a>
//     <h1>Hello Vite!</h1>
//     <div class="card">
//       <button id="counter" type="button"></button>
//     </div>
//     <p class="read-the-docs">
//       Click on the Vite logo to learn more
//     </p>
//   </div>
// `

// setupCounter(document.querySelector('#counter'))
import "./style.css";
import { Player } from "./Player.js";
import {
  setupDom,
  showShipsOnPlayerBoard,
  gameEnd,
  addClassFromAttack,
} from "./domManager.js";
import { Ship } from "./Ship.js";

function setupListeners(player, enemy) {
  const enemyBoard = document.querySelector("#enemy-board");
  const playerBoard = document.querySelector("#player-board");

  enemyBoard.addEventListener("click", (event) => {
    const target = event.target;
    if (target.classList.contains("cell")) {
      const x = target.getAttribute("data-x");
      const y = target.getAttribute("data-y");
      const result = enemy.gameboard.receiveAttack(x, y);
      if (result === "invalid") {
        return;
      } else {
        addClassFromAttack(result, x, y, enemyBoard);
        if (result === "sunk" && enemy.gameboard.checkLost()) {
          gameEnd(player);
          newGame();
          return;
        }
        computerTurn();
      }
    }
  });
  //   playerBoard.addEventListener("click", (event) => {
  //     const target = event.target;
  //     if (target.classList.contains("cell")) {
  //       const x = target.getAttribute("data-x");
  //       const y = target.getAttribute("data-y");
  //       const result = player.gameboard.receiveAttack(x, y);

  //       if (result === "hit") {
  //         target.classList.add("hit");
  //       } else if (result === "miss") {
  //         target.classList.add("miss");
  //       } else if (result === "sunk") {
  //         target.classList.add("hit");
  //         target.classList.add("sunk");
  //         if (player.gameboard.checkLost()) {
  //           gameEnd(enemy);
  //         }
  //       }
  //     }
  //   });
}
function randomizeBoard(player) {
  // const ships = [4, 3, 3, 2, 2, 2, 1, 1, 1, 1];
  const ships = [1];
  ships.forEach((length) => {
    let x = Math.floor(Math.random() * (10 - length));
    let y = Math.floor(Math.random() * (10 - length));
    const direction = Math.random() < 0.5 ? "horizontal" : "vertical";
    const ship = new Ship(length);
    let count = 10;
    while (count > 0) {
      count = count - 1;
      if (player.gameboard.place(ship, x, y, direction)) {
        break;
      } else {
        x = Math.floor(Math.random() * (10 - length));
        y = Math.floor(Math.random() * (10 - length));
      }
    }
  });
}
function computerTurn() {
  let x = Math.floor(Math.random() * 10);
  let y = Math.floor(Math.random() * 10);
  const result = player.gameboard.receiveAttack(x, y);
  const playerBoard = document.querySelector("#player-board");
  const target = playerBoard.querySelector(
    `.cell[data-x="${x}"][data-y="${y}"]`
  );
  if (result === "invalid") {
    computerTurn();
  } else if (result === "hit") {
    target.classList.add("hit");
  } else if (result === "miss") {
    target.classList.add("miss");
  } else if (result === "sunk") {
    target.classList.add("hit");
    target.classList.add("sunk");
    if (player.gameboard.checkLost()) {
      gameEnd(enemy);
    }
  }
}
function newGame() {
  const player = new Player("Player 1");
  const enemy = new Player("Enemy");
  setupDom();
  setupListeners(player, enemy);
  randomizeBoard(player);
  randomizeBoard(enemy);
  showShipsOnPlayerBoard(player.gameboard.board);
  console.log(enemy.gameboard.board);
}
function main() {
  newGame();
}
main();
