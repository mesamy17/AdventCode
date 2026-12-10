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

class MinHeap {
  constructor() {
    this.data = [];
  }

  before(a, b) {
    return a.f < b.f || (a.f === b.f && a.g > b.g);
  }

  push(item) {
    let i = this.data.length;
    this.data.push(item);

    while (i > 0) {
      let p = Math.floor((i - 1) / 2);

      if (this.before(this.data[p], item)) break;

      this.data[i] = this.data[p];
      i = p;
    }

    this.data[i] = item;
  }

  pop() {
    if (!this.data.length) return null;

    let first = this.data[0];
    let last = this.data.pop();

    if (this.data.length) {
      let i = 0;

      while (true) {
        let l = 2 * i + 1;
        let r = l + 1;

        if (l >= this.data.length) break;

        let child = l;

        if (r < this.data.length && this.before(this.data[r], this.data[l])) {
          child = r;
        }

        if (this.before(last, this.data[child])) break;

        this.data[i] = this.data[child];
        i = child;
      }

      this.data[i] = last;
    }

    return first;
  }
}

function getDistances(grid) {
  let h = grid.length;
  let w = grid[0].length;

  let dist = Array(h * w).fill(Infinity);
  let queue = [];

  for (let r = 0; r < h; r++) {
    for (let c = 0; c < w; c++) {
      if (grid[r][c] === "S") {
        let p = r * w + c;
        dist[p] = 0;
        queue.push(p);
      }
    }
  }

  let dirs = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ];

  for (let i = 0; i < queue.length; i++) {
    let p = queue[i];
    let r = Math.floor(p / w);
    let c = p % w;

    for (let [dr, dc] of dirs) {
      let nr = r + dr;
      let nc = c + dc;

      if (nr < 0 || nr >= h || nc < 0 || nc >= w || grid[nr][nc] === "#")
        continue;

      let next = nr * w + nc;

      if (dist[next] !== Infinity) continue;

      dist[next] = dist[p] + 1;
      queue.push(next);
    }
  }

  return dist;
}

function getHeuristic(positions, dist) {
  let max = 0;

  for (let p of positions) {
    if (!Number.isFinite(dist[p])) return Infinity;
    max = Math.max(max, dist[p]);
  }

  return max;
}

function moveRobots(grid, positions, dr, dc) {
  let h = grid.length;
  let w = grid[0].length;

  let wanted = positions.map((p) => {
    let r = Math.floor(p / w);
    let c = p % w;

    let nr = r + dr;
    let nc = c + dc;

    if (nr < 0 || nr >= h || nc < 0 || nc >= w || grid[nr][nc] === "#") {
      return p;
    }

    return nr * w + nc;
  });

  let count = new Map();

  for (let p of wanted) {
    count.set(p, (count.get(p) || 0) + 1);
  }

  let next = positions.map((p, i) => {
    let target = wanted[i];

    if (target === p || count.get(target) > 1) {
      return p;
    }

    return target;
  });

  return next.sort((a, b) => a - b);
}

function solveRegionPart2(region) {
  let grid = region
    .trim()
    .split(/\r?\n/)
    .map((row) => [...row]);

  let h = grid.length;
  let w = grid[0].length;

  let robots = [];

  for (let r = 0; r < h; r++) {
    for (let c = 0; c < w; c++) {
      if (grid[r][c] === "@") {
        robots.push(r * w + c);
      }
    }
  }

  robots.sort((a, b) => a - b);

  if (!robots.length) return 0;

  let dist = getDistances(grid);
  let startH = getHeuristic(robots, dist);

  if (!Number.isFinite(startH)) {
    throw new Error("Robot cannot reach a shelter");
  }

  let heap = new MinHeap();
  let key = robots.join(",");

  let best = new Map();
  best.set(key, 0);

  heap.push({
    positions: robots,
    key,
    g: 0,
    h: startH,
    f: startH,
  });

  let dirs = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ];

  while (heap.data.length) {
    let current = heap.pop();

    if (best.get(current.key) !== current.g) continue;

    if (current.h === 0) {
      return current.g;
    }

    for (let [dr, dc] of dirs) {
      let next = moveRobots(grid, current.positions, dr, dc);
      let nextKey = next.join(",");
      let g = current.g + 1;

      if (best.has(nextKey) && best.get(nextKey) <= g) {
        continue;
      }

      let h = getHeuristic(next, dist);

      if (!Number.isFinite(h)) continue;

      best.set(nextKey, g);

      heap.push({
        positions: next,
        key: nextKey,
        g,
        h,
        f: g + h,
      });
    }
  }

  throw new Error("No solution found");
}

function solvePart2(input) {
  let regions = input.trim().split(/\r?\n\s*\r?\n/);

  let answer = 1n;

  for (let region of regions) {
    answer *= BigInt(solveRegionPart2(region));
  }

  return answer;
}

console.log(solvePart2(input).toString());
