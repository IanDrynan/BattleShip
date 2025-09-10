import { Player } from "./Player.js";
import { Ship } from "./Ship.js";
import { gameEnd, addClassFromAttack } from "./domManager.js";

export class Game {
  constructor() {
    this.player = new Player("player");
    this.enemy = new Player("enemy");
    this.availableAttacks = [];
    for (let i = 0; i < 10; i++) {
      for (let j = 0; j < 10; j++) {
        this.availableAttacks.push([i, j]);
      }
    }
    this.randomizeBoard(this.player);
    this.randomizeBoard(this.enemy);
  }

  randomizeBoard(player) {
    const ships = [4, 3, 3, 2, 2, 2, 1, 1, 1, 1];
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
  computerTurn() {
    const attackIndex = Math.floor(
      Math.random() * this.availableAttacks.length
    );
    const [x, y] = this.availableAttacks.splice(attackIndex, 1)[0];

    const result = this.player.gameboard.receiveAttack(x, y);

    addClassFromAttack(result, x, y, this.player.name);
    if (this.player.gameboard.checkLost()) {
      gameEnd(this.enemy);
    }
  }
  sendAttack(x, y) {
    const result = this.enemy.gameboard.receiveAttack(x, y);

    if (result === "invalid") {
      return "invalid";
    }
    if (this.enemy.gameboard.checkLost()) {
      gameEnd(this.player);
    }
    addClassFromAttack(result, x, y, this.enemy.name);
    this.computerTurn();
    return result;
  }
}
