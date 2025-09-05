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
import { setup } from "./domManager.js";
import { Ship } from "./Ship.js";

const player = new Player("Player 1");
const enemy = new Player("Enemy");

function setupGame() {
  const enemyBoard = document.querySelector("#enemy-board");
  const playerBoard = document.querySelector("#player-board");

  enemyBoard.addEventListener("click", (event) => {
    const target = event.target;
    if (target.classList.contains("cell")) {
      const x = target.getAttribute("data-x");
      const y = target.getAttribute("data-y");
      console.log(`Enemy cell clicked at (${x}, ${y})`);
      const result = enemy.gameboard.receiveAttack(x, y);
      if (result === "hit") {
        target.classList.add("hit");
      } else if (result === "miss") {
        target.classList.add("miss");
      } else if (result === "sunk") {
        target.classList.add("sunk");
      }
    }
  });
  playerBoard.addEventListener("click", (event) => {
    const target = event.target;
    if (target.classList.contains("cell")) {
      const x = target.getAttribute("data-x");
      const y = target.getAttribute("data-y");
      console.log(`Player cell clicked at (${x}, ${y})`);
      const result = player.gameboard.receiveAttack(x, y);
      if (result === "hit") {
        target.classList.add("hit");
      } else if (result === "miss") {
        target.classList.add("miss");
      } else if (result === "sunk") {
        target.classList.add("sunk");
      }
    }
  });
}
function randomizeBoard(player) {
  for (let i = 0; i < 5; ) {
    const x = Math.floor(Math.random() * 10);
    const y = Math.floor(Math.random() * 10);
    const direction = Math.random() < 0.5 ? "horizontal" : "vertical";
    const length = Math.floor(Math.random() * 5) + 2;
    const ship = new Ship(length);

    const success = player.gameboard.place(ship, x, y, direction);
    if (success) {
      i++;
    }
  }
}
setup();
setupGame();
randomizeBoard(player);
randomizeBoard(enemy);
console.log(player.gameboard);
console.log(enemy.gameboard);
