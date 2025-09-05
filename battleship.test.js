import { beforeEach, describe, expect, test } from "vitest";
import { Gameboard } from "./src/Gameboard.js";
import { Ship } from "./src/Ship.js";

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
  test("receive attack at coordinates", () => {
    const ship = new Ship(5);
    gameboard.place(ship, 0, 0, "horizontal");
    expect(gameboard.receiveAttack(0, 0)).toBe("hit");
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
});