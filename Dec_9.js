const fs = require("fs");

const input = fs.readFileSync("Dec_9_Input.txt", "utf8");

const grid = input
  .trim()
  .split(/\r?\n/)
  .map((row) => [...row]);

const height = grid.length - 1;
const length = grid[0].length - 1;

const shapes = {
  "|": ["up", "down"],
  "-": ["left", "right"],
  F: ["down", "right"],
  7: ["down", "left"],
  L: ["up", "right"],
  J: ["up", "left"],
};

const directions = [
  { name: "up", opposite: "down", row: -1, col: 0 },
  { name: "down", opposite: "up", row: 1, col: 0 },
  { name: "left", opposite: "right", row: 0, col: -1 },
  { name: "right", opposite: "left", row: 0, col: 1 },
];

const candidates = grid.map((row) =>
  row.map((tile) => {
    if (tile === "#") return [];
    if (tile === ".") return Object.keys(shapes);
    return [tile];
  }),
);

let updated = true;

while (updated) {
  updated = false;

  for (let i = 0; i <= height; i++) {
    for (let j = 0; j <= length; j++) {
      if (grid[i][j] === "#") continue;

      const filtered = candidates[i][j].filter((shape) => {
        for (const direction of directions) {
          const ni = i + direction.row;
          const nj = j + direction.col;

          const connects = shapes[shape].includes(direction.name);

          if (
            ni < 0 ||
            nj < 0 ||
            ni > height ||
            nj > length ||
            grid[ni][nj] === "#"
          ) {
            if (connects) return false;
          } else {
            const canMatch = candidates[ni][nj].some((neighborShape) => {
              const neighborConnects = shapes[neighborShape].includes(
                direction.opposite,
              );
              return connects == neighborConnects;
            });
            if (!canMatch) return false;
          }
        }
        return true;
      });
      if (filtered.length !== candidates[i][j].length) {
        candidates[i][j] = filtered;
        updated = true;
      }
    }
  }
}
const printTimes = {
  "|": 2,
  "-": 3,
  F: 5,
  7: 7,
  L: 11,
  J: 13,
};

let total = 0;

for (let i = 0; i <= height; i++) {
  for (let j = 0; j <= length; j++) {
    if (candidates[i][j].length === 1) {
      const shape = candidates[i][j][0];

      grid[i][j] = shape;

      const positionFactor = 1 + i + j * 1000;

      total += printTimes[shape] * positionFactor;
    }
  }
}

console.log(total);
