const fs = require("fs");

const input = fs.readFileSync("Dec_9_Input.txt", "utf8");

const grid = input
  .trim()
  .split(/\r?\n/)
  .map((row) => [...row]);

const height = grid.length - 1;
const length = grid[0].length - 1;
