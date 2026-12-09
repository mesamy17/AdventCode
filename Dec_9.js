const fs = require("fs");

const grid = fs
  .readFileSync("Dec_9_Input.txt", "utf8")
  .trim()
  .split(/\r?\n/)
  .map((row) => [...row]);

const H = grid.length;
const W = grid[0].length;
const N = H * W;

const traceCount = grid.flat().filter((t) => t !== "#").length;

const dirs = [
  [-1, 0],
  [1, 0],
  [0, -1],
  [0, 1],
];
const opposite = [1, 0, 3, 2];

const pipes = {
  "|": [0, 1],
  "-": [2, 3],
  F: [1, 3],
  7: [1, 2],
  L: [0, 3],
  J: [0, 2],
};

const costs = {
  "|": 2,
  "-": 3,
  F: 5,
  7: 7,
  L: 11,
  J: 13,
};

const edges = Array.from({ length: N }, () => [0, 0, 0, 0]);

function next(i, d) {
  let r = Math.floor(i / W) + dirs[d][0];
  let c = (i % W) + dirs[d][1];

  if (r < 0 || r >= H || c < 0 || c >= W) return -1;

  return r * W + c;
}

function setEdge(i, d, v) {
  let j = next(i, d);
  let back = opposite[d];

  if (edges[i][d] !== 0) {
    if (edges[i][d] !== v) throw Error("Conflict");
    return false;
  }

  if (j !== -1 && edges[j][back] !== 0 && edges[j][back] !== v)
    throw Error("Conflict");

  edges[i][d] = v;

  if (j !== -1) edges[j][back] = v;

  return true;
}

function initialize() {
  for (let i = 0; i < N; i++) {
    let r = Math.floor(i / W);
    let c = i % W;

    if (grid[r][c] === "#") continue;

    for (let d = 0; d < 4; d++) {
      let j = next(i, d);

      if (j === -1 || grid[Math.floor(j / W)][j % W] === "#") setEdge(i, d, -1);
    }
  }

  for (let i = 0; i < N; i++) {
    let tile = grid[Math.floor(i / W)][i % W];

    if (!pipes[tile]) continue;

    for (let d = 0; d < 4; d++) setEdge(i, d, pipes[tile].includes(d) ? 1 : -1);
  }
}

function part1() {
  let changed = true;

  while (changed) {
    changed = false;

    for (let i = 0; i < N; i++) {
      if (grid[Math.floor(i / W)][i % W] === "#") continue;

      let yes = edges[i].filter((x) => x === 1).length;
      let no = edges[i].filter((x) => x === -1).length;

      if (yes === 2 || no === 2) {
        for (let d = 0; d < 4; d++) {
          if (edges[i][d] === 0)
            changed = setEdge(i, d, yes === 2 ? -1 : 1) || changed;
        }
      }
    }
  }
}

function findComponents() {
  let component = Array(N).fill(-1);
  let sizes = [];
  let degree = edges.map((e) => e.filter((x) => x === 1).length);

  for (let i = 0; i < N; i++) {
    if (grid[Math.floor(i / W)][i % W] === "#" || component[i] !== -1) continue;

    let id = sizes.length;
    let queue = [i];
    let size = 0;

    component[i] = id;

    while (queue.length) {
      let p = queue.pop();
      size++;

      for (let d = 0; d < 4; d++) {
        if (edges[p][d] !== 1) continue;

        let j = next(p, d);

        if (j !== -1 && component[j] === -1) {
          component[j] = id;
          queue.push(j);
        }
      }
    }

    sizes[id] = size;
  }

  return { component, sizes, degree };
}

function part2() {
  part1();

  let changed = true;

  while (changed) {
    changed = false;

    const { component, sizes, degree } = findComponents();

    for (let i = 0; i < N; i++) {
      if (grid[Math.floor(i / W)][i % W] === "#") continue;

      for (let d of [1, 3]) {
        if (edges[i][d] !== 0) continue;

        let j = next(i, d);

        if (j === -1 || component[i] !== component[j]) continue;

        if (degree[i] !== 1 || degree[j] !== 1) continue;

        let value = sizes[component[i]] === traceCount ? 1 : -1;

        changed = setEdge(i, d, value) || changed;
      }
    }

    if (changed) part1();
  }
}

initialize();
part2();

let total = 0;
let unknown = 0;

for (let i = 0; i < N; i++) {
  let r = Math.floor(i / W);
  let c = i % W;

  if (grid[r][c] === "#") continue;

  let connected = [];

  for (let d = 0; d < 4; d++) {
    if (edges[i][d] === 1) connected.push(d);
  }

  let shape = Object.keys(pipes).find(
    (t) =>
      pipes[t].length === connected.length &&
      pipes[t].every((d) => connected.includes(d)),
  );

  if (shape) {
    grid[r][c] = shape;
    total += costs[shape] * (1 + r + c * 1000);
  } else {
    unknown++;
  }
}
console.log(total);
