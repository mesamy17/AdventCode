const fs = require("fs");

let lines = fs.readFileSync("Dec_12_Input.txt", "utf8").split(/\r?\n/);

let i = 0;
let rec = {};
let man = {};

while (i < lines.length) {
  if (lines[i].trim() == "") {
    i++;
    continue;
  }

  let name = lines[i].split('"')[1];
  i++;

  while (i < lines.length && lines[i].trim() == "") {
    i++;
  }

  rec[name] = [];

  for (let j = 0; j < 5; j++) {
    rec[name].push(lines[i].trim());
    i++;
  }

  while (i < lines.length && lines[i].trim() == "") i++;

  man[name] = [];
  for (let j = 0; j < 5; j++) {
    man[name].push(lines[i].trim());
    i++;
  }
}

let pr = [0, 2, 4, 2];
let pc = [2, 4, 2, 0];

let dr = [-1, 0, 1, 0];
let dc = [0, 1, 0, -1];

function getBase(a) {
  let mat = [];
  for (let s = 0; s < 4; s++) {
    let d = [];
    for (let r = 0; r < 5; r++) {
      d.push([-1, -1, -1, -1, -1]);
    }

    let q = [];
    let h = 0;

    let sr = pr[s];
    let sc = pc[s];

    d[sr][sc] = 0;
    q.push(sr * 5 + sc);

    while (h < q.length) {
      let p = q[h];
      h++;

      let r = Math.floor(p / 5);
      let c = p % 5;

      for (let z = 0; z < 4; z++) {
        let nr = r + dr[z];
        let nc = c + dc[z];

        if (nr >= 0 && nr < 5 && nc >= 0 && nc < 5) {
          if (a[nr][nc] == "." && d[nr][nc] == -1) {
            d[nr][nc] = d[r][c] + 1;
            q.push(nr * 5 + nc);
          }
        }
      }
    }
    mat[s] = [];

    for (let t = 0; t < 4; t++) {
      let v = d[pr[t]][pc[t]];

      if (v == -1) v = Infinity;

      mat[s][t] = v;
    }
  }
  return mat;
}

function getMat(a, old) {
  let n = 100;
  let g = [];

  for (let x = 0; x < n; x++) {
    let row = [];

    for (let y = 0; y < n; y++) {
      row.push(Infinity);
    }

    row[x] = 0;
    g.push(row);
  }

  for (let r = 0; r < 5; r++) {
    for (let c = 0; c < 5; c++) {
      let ty = a[r][c];

      for (let s = 0; s < 4; s++) {
        for (let t = 0; t < 4; t++) {
          let x = (r * 5 + c) * 4 + s;
          let y = (r * 5 + c) * 4 + t;

          g[x][y] = old[ty][s][t];
        }
      }

      if (c < 4) {
        let x = (r * 5 + c) * 4 + 1;
        let y = (r * 5 + c + 1) * 4 + 3;

        g[x][y] = 1;
        g[y][x] = 1;
      }
      if (r < 4) {
        let x = (r * 5 + c) * 4 + 2;
        let y = ((r + 1) * 5 + c) * 4;

        g[x][y] = 1;
        g[y][x] = 1;
      }
    }
  }

  for (let k = 0; k < n; k++) {
    for (let x = 0; x < n; x++) {
      if (g[x][k] != Infinity) {
        for (let y = 0; y < n; y++) {
          if (g[k][y] != Infinity) {
            let v = g[x][k] + g[k][y];

            if (v < g[x][y]) {
              g[x][y] = v;
            }
          }
        }
      }
    }
  }

  let nodes = [];

  for (let s = 0; s < 4; s++) {
    nodes[s] = (pr[s] * 5 + pc[s]) * 4 + s;
  }

  let mat = [];

  for (let s = 0; s < 4; s++) {
    mat[s] = [];

    for (let t = 0; t < 4; t++) {
      mat[s][t] = g[nodes[s]][nodes[t]];
    }
  }
  return mat;
}

let old = {};

for (let ty in man) {
  old[ty] = getBase(man[ty]);
}

for (let step = 0; step < 9; step++) {
  let next = {};

  for (let ty in rec) {
    next[ty] = getMat(rec[ty], old);
  }

  old = next;
}

console.log(old["T"][3][1]);
