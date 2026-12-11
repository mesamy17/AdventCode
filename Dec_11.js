const fs = require("fs");

let input = fs.readFileSync("Dec_11_Input.txt", "utf8");

function getLocationId(input, acc) {
  let lines = input.trim().split(/\r?\n/);

  for (let i = 0; i < lines.length; i++) {
    let num;

    if (lines[i].includes("if")) {
      let parts = lines[i].split(" if ");
      let check = parts[1].split(" ");
      let bol = false;

      num = Number(check[2]);

      if (check[1] == "<") {
        if (acc < num) {
          bol = true;
        }
      } else if (check[1] == ">") {
        if (acc > num) {
          bol = true;
        }
      } else if (check[1] == "=") {
        if (acc == num) {
          bol = true;
        }
      }

      if (bol == true) {
        check = parts[0].split(" ");

        if (check[2] == "acc") {
          num = Number(check[4]);

          if (check[3] == "+") {
            acc = acc + num;
          } else if (check[3] == "-") {
            acc = acc - num;
          }
        } else if (check[4] == "acc") {
          num = Number(check[2]);

          if (check[3] == "+") {
            acc = num + acc;
          } else if (check[3] == "-") {
            acc = num - acc;
          }
        }
      }
    } else {
      let check = lines[i].split(" ");

      if (check[2] == "acc") {
        num = Number(check[4]);

        if (check[3] == "+") {
          acc = acc + num;
        } else if (check[3] == "-") {
          acc = acc - num;
        }
      } else if (check[4] == "acc") {
        num = Number(check[2]);

        if (check[3] == "+") {
          acc = num + acc;
        } else if (check[3] == "-") {
          acc = num - acc;
        }
      }
    }
  }
  return acc;
}

function getPart2(input, target) {
  let lines = input.trim().split(/\r?\n/);
  let ranges = [[target, target]];

  for (let i = lines.length - 1; i >= 0; i--) {
    let parts = lines[i].split(" if ");
    let check = parts[0].split(" ");

    let left = check[2] == "acc";
    let num;

    if (left) {
      num = Number(check[4]);
    } else {
      num = Number(check[2]);
    }

    let sign = "";
    let limit = 0;

    if (parts.length > 1) {
      let condition = parts[1].split(" ");
      sign = condition[1];
      limit = Number(condition[2]);
    }
    let next = [];

    for (let j = 0; j < ranges.length; j++) {
      let a = ranges[j][0];
      let b = ranges[j][1];
      let lo, hi;

      if (left) {
        lo = a - num;
        hi = b - num;
      } else {
        lo = num - b;
        hi = num - a;
      }

      if (sign == "<" && hi >= limit) {
        hi = limit - 1;
      }
      if (sign == ">" && lo <= limit) {
        lo = limit + 1;
      }

      if (lo <= hi) {
        next.push([lo, hi]);
      }

      if (sign == "<") {
        lo = a;
        if (lo < limit) lo = limit;
        if (lo <= b) next.push([lo, b]);
      }

      if (sign == ">") {
        hi = b;
        if (hi > limit) hi = limit;
        if (a <= hi) next.push([a, hi]);
      }
    }
    next.sort(function (a, b) {
      return a[0] - b[0];
    });

    ranges = [];

    for (let j = 0; j < next.length; j++) {
      let last = ranges[ranges.length - 1];

      if (last && next[j][0] <= last[1] + 1) {
        if (next[j][1] > last[1]) last[1] = next[j][1];
      } else {
        ranges.push(next[j]);
      }
    }
  }

  let total = 0;

  for (let i = 0; i < ranges.length; i++) {
    total = total + ranges[i][1] - ranges[i][0] + 1;
  }
  return ranges.length;
}

console.log(getLocationId(input, 2026));
