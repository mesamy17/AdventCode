const fs = require("fs");
let input = fs.readFileSync("Dec_10_Input.txt", "utf8");

function solve(input) {
  let dirs = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ];
  let regions = input.trim().split(/\r?\n\s*\r?\n/);

  let answer = 1n;

  for (let region of regions) {
    let grid = region
      .trim()
      .split(/\r?\n/)
      .map((row) => [...row]);
    let total = 0;

    for (let r = 0; r < grid.length; r++) {
      for (let c = 0; c < grid[r].length; c++) {
        if (grid[r][c] !== "@") continue;

        let queue = [[r, c, 0]];
        let visited = new Set([`${r},${c}`]);

        for (let i = 0; i < queue.length; i++) {
          let [x, y, steps] = queue[i];

          if (grid[x][y] === "S") {
            total += steps;
            break;
          }

          for (let [dx, dy] of dirs) {
            let nx = x + dx,
              ny = y + dy;
            let key = `${nx},${ny}`;

            if (
              nx < 0 ||
              nx >= grid.length ||
              ny < 0 ||
              ny >= grid[nx].length ||
              grid[nx][ny] === "#" ||
              visited.has(key)
            ) {
              continue;
            }

            visited.add(key);
            queue.push([nx, ny, steps + 1]);
          }
        }
      }
    }
    answer *= BigInt(total);
  }
  return answer;
}

console.log(solve(input).toString());
