import { beforeEach, describe, expect, test } from "vitest";
import { Gameboard } from "./src/Gameboard.js";
import { Ship } from "./src/Ship.js";
import { Player } from "./src/Player.js";

describe("Ship", () => {
  test("Ship hit() adds to hit count", () => {
    const ship = new Ship(5);
    expect(ship.hits).toBe(0);
    ship.hit();
    expect(ship.hits).toBe(1);
  });

  test("Ship is sunk when hits equal length", () => {
    const ship = new Ship(5);
    expect(ship.isSunk()).toBe(false);
    for (let i = 0; i < ship.length; i++) {
      ship.hit();
    }
    expect(ship.isSunk()).toBe(true);
  });
});

describe("Gameboard", () => {
  let gameboard;
  beforeEach(() => {
    gameboard = new Gameboard();
  });

  test("Place ship at coordinates", () => {
    const ship = new Ship(5);
    expect(gameboard.place(ship, 0, 0, "horizontal")).toBe(true);
    expect(gameboard.place(ship, 0, 0, "horizontal")).toBe(false);
  });
  test("Place ship out of bounds", () => {
    const ship = new Ship(5);
    expect(gameboard.place(ship, 0, 10, "horizontal")).toBe(false);
    expect(gameboard.place(ship, 10, 0, "vertical")).toBe(false);
  });
  test("Place ship overlaps", () => {
    const ship = new Ship(5);
    const ship2 = new Ship(5);
    gameboard.place(ship, 0, 0, "horizontal");
    expect(gameboard.place(ship2, 0, 0, "horizontal")).toBe(false);
  });
  test("receive attack at coordinates", () => {
    const ship = new Ship(5);
    gameboard.place(ship, 0, 0, "horizontal");
    expect(gameboard.receiveAttack(0, 0)).toBe("hit");
  });
  test("receive multiple attacks at coordinates", () => {
    const ship = new Ship(5);
    gameboard.place(ship, 0, 0, "horizontal");
    expect(gameboard.receiveAttack(0, 0)).toBe("hit");
    expect(gameboard.receiveAttack(0, 0)).toBe("invalid");
  });
  test("receive miss at coordinates", () => {
    expect(gameboard.receiveAttack(1, 1)).toBe("miss");
  });
  test("report all ships sunk", () => {
    const ship = new Ship(5);
    gameboard.place(ship, 0, 0, "horizontal");
    expect(gameboard.receiveAttack(0, 0)).toBe("hit");
    expect(gameboard.receiveAttack(0, 1)).toBe("hit");
    expect(gameboard.receiveAttack(0, 2)).toBe("hit");
    expect(gameboard.receiveAttack(0, 3)).toBe("hit");
    expect(gameboard.receiveAttack(0, 4)).toBe("sunk");
    expect(gameboard.checkLost()).toBe(true);
  });
  test("report not all ships sunk", () => {
    const ship = new Ship(5);
    gameboard.place(ship, 0, 0, "horizontal");
    expect(gameboard.receiveAttack(0, 0)).toBe("hit");
    expect(gameboard.checkLost()).toBe(false);
  });
});

describe("Player", () => {
  test("Player has a name", () => {
    const player = new Player("Player 1");
    expect(player.name).toBe("Player 1");
  });
  test("Player has a gameboard", () => {
    const player = new Player("Player 1");
    expect(player.gameboard).toBeInstanceOf(Gameboard);
  });
});
