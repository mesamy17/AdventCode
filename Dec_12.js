const fs = require("fs");

const lines = fs.readFileSync("Dec_12_Input.txt", "utf8").split(/\r?\n/);

let rec = {};
let man = {};
let i = 0;

let n = 19;
let mid = Math.floor(n / 2);

while (i < lines.length) {
  if (!lines[i].trim().startsWith('Room "')) {
    i++;
    continue;
  }

  let name = lines[i].split('"')[1];
  i++;

  while (i < lines.length && lines[i].trim() == "") i++;

  rec[name] = [];

  for (let j = 0; j < n; j++) {
    rec[name].push([...lines[i].trim()]);
    i++;
  }

  while (i < lines.length && lines[i].trim() == "") i++;

  man[name] = [];

  for (let j = 0; j < n; j++) {
    man[name].push([...lines[i].trim()]);
    i++;
  }
}

let pr = [0, mid, n - 1, mid];
let pc = [mid, n - 1, mid, 0];

let dr = [-1, 0, 1, 0];
let dc = [0, 1, 0, -1];

function getBase(a) {
  let mat = [];

  for (let s = 0; s < 4; s++) {
    let dist = Array(n * n).fill(-1);
    let q = [];
    let h = 0;

    let start = pr[s] * n + pc[s];

    dist[start] = 0;
    q.push(start);

    while (h < q.length) {
      let v = q[h++];
      let r = Math.floor(v / n);
      let c = v % n;

      for (let z = 0; z < 4; z++) {
        let nr = r + dr[z];
        let nc = c + dc[z];

        if (nr >= 0 && nr < n && nc >= 0 && nc < n) {
          let nv = nr * n + nc;

          if (a[nr][nc] == "." && dist[nv] == -1) {
            dist[nv] = dist[v] + 1;
            q.push(nv);
          }
        }
      }
    }

    mat[s] = [];

    for (let t = 0; t < 4; t++) {
      let v = dist[pr[t] * n + pc[t]];
      mat[s][t] = v == -1 ? Infinity : v;
    }
  }

  return mat;
}

function add(hd, hv, d, v) {
  let i = hd.length;

  hd.push(d);
  hv.push(v);

  while (i > 0) {
    let p = Math.floor((i - 1) / 2);

    if (hd[p] <= d) break;

    hd[i] = hd[p];
    hv[i] = hv[p];

    i = p;
  }

  hd[i] = d;
  hv[i] = v;
}

function remove(hd, hv) {
  let d = hd[0];
  let v = hv[0];

  let ld = hd.pop();
  let lv = hv.pop();

  if (hd.length > 0) {
    let i = 0;

    while (true) {
      let c = i * 2 + 1;

      if (c >= hd.length) break;

      if (c + 1 < hd.length && hd[c + 1] < hd[c]) c++;

      if (hd[c] >= ld) break;

      hd[i] = hd[c];
      hv[i] = hv[c];

      i = c;
    }

    hd[i] = ld;
    hv[i] = lv;
  }

  return [d, v];
}

function getMat(a, old) {
  let size = n * n * 4;

  let nodes = [];

  for (let s = 0; s < 4; s++) {
    nodes[s] = (pr[s] * n + pc[s]) * 4 + s;
  }

  let mat = [];

  for (let s = 0; s < 4; s++) {
    let dist = Array(size).fill(Infinity);

    let hd = [];
    let hv = [];

    dist[nodes[s]] = 0;
    add(hd, hv, 0, nodes[s]);

    let found = 0;
    let done = [false, false, false, false];

    while (hd.length > 0) {
      let item = remove(hd, hv);

      let d = item[0];
      let v = item[1];

      if (d != dist[v]) continue;

      for (let t = 0; t < 4; t++) {
        if (v == nodes[t] && !done[t]) {
          done[t] = true;
          found++;
        }
      }

      if (found == 4) break;

      let room = Math.floor(v / 4);
      let side = v % 4;

      let r = Math.floor(room / n);
      let c = room % n;

      let ty = a[r][c];

      for (let t = 0; t < 4; t++) {
        if (t != side) {
          let w = old[ty][side][t];
          let nv = room * 4 + t;
          let nd = d + w;

          if (nd < dist[nv]) {
            dist[nv] = nd;
            add(hd, hv, nd, nv);
          }
        }
      }

      let nv = -1;

      if (side == 0 && r > 0) {
        nv = ((r - 1) * n + c) * 4 + 2;
      }

      if (side == 1 && c < n - 1) {
        nv = (r * n + c + 1) * 4 + 3;
      }

      if (side == 2 && r < n - 1) {
        nv = ((r + 1) * n + c) * 4;
      }

      if (side == 3 && c > 0) {
        nv = (r * n + c - 1) * 4 + 1;
      }

      if (nv != -1 && d + 1 < dist[nv]) {
        dist[nv] = d + 1;
        add(hd, hv, d + 1, nv);
      }
    }

    mat[s] = [];

    for (let t = 0; t < 4; t++) {
      mat[s][t] = dist[nodes[t]];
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
