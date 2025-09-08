export class Gameboard {
  constructor() {
    this.ships = [];
    this.board = [];
    for (let i = 0; i < 10; i++) {
      this.board[i] = [];
      for (let j = 0; j < 10; j++) {
        this.board[i][j] = null;
      }
    }
  }
  place(ship, x, y, direction) {
    if (x + ship.length > 10 || y + ship.length > 10) {
      return false;
    }
    for (let i = 0; i < ship.length; i++) {
      if (direction === "horizontal") {
        if (this.board[x][y + i]) {
          return false;
        }
        this.board[x][y + i] = ship;
      } else if (direction === "vertical") {
        if (this.board[x + i][y]) {
          return false;
        }
        this.board[x + i][y] = ship;
      }
    }
    this.ships.push(ship);
    return true;
  }
  receiveAttack(x, y) {
    //repeated location
    if (this.board[x][y] === "hit" || this.board[x][y] === "miss") {
      return "invalid";
    }
    //ship is there
    else if (this.board[x][y]) {
      this.board[x][y].hit();
      if (this.board[x][y].isSunk()) {
        this.board[x][y] = "hit";
        return "sunk";
      } else {
        this.board[x][y] = "hit";
        return "hit";
      }
    }
    //nothing is there
    else {
      this.board[x][y] = "miss";
      return "miss";
    }
  }
  checkLost() {
    for (let i = 0; i < this.ships.length; i++) {
      if (!this.ships[i].isSunk()) {
        return false;
      }
    }
    return true;
  }
}
