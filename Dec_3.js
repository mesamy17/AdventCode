let input = "#...#\n.....\n.....\n.....\n#...#";
const grid = input.split("\n");

function countSquares(str) {
  let squareCount = 0;
  let distance = 0;
  for (let i = 0; i < grid[0].length; i++) {
    for (let j = 0; j < grid.length; j++) {
      if (grid[i][j] == "#") {
        for (let k = 1; j < grid.length; k++) {
          if (i + k < grid.length && j + k < grid[i].length) {
            if (
              grid[i][j + k] === "#" &&
              grid[i + k][j] === "#" &&
              grid[i + k][j + k] === "#"
            ) {
              squareCount++;
            }
          }
        }
      }
    }
  }
  return squareCount;
}

console.log(countSquares(input));
