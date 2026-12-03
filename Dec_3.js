let input = "#...#\n.....\n.....\n.....\n#...#";

function countSquares(str) {
  const grid = str.split("\n");

  let squareCount = 0;

  for (let i = 0; i < grid.length; i++) {
    for (let j = 0; j < grid[i].length; j++) {
      if (grid[i][j] === "#") {
        for (let k = 1; k < grid.length; k++) {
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
