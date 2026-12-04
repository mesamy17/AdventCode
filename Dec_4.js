const fs = require("fs");

let input = fs.readFileSync("Dec_4_Input.txt", "utf8");

let lines = input.trim().split(/\r?\n/);

function getMinimum(barcode) {
  for (let len = 1; len <= barcode.length; len++) {
    let pattern = [];

    for (let j = 0; j < len; j++) {
      pattern[j] = "?";
    }

    let valid = true;

    for (let i = 0; i < barcode.length; i++) {
      if (barcode[i] == "?") {
        continue;
      }
      if (pattern[i % len] == "?") {
        pattern[i % len] = barcode[i];
      } else if (pattern[i % len] != barcode[i]) {
        valid = false;
        break;
      }
    }
    if (valid) {
      return len;
    }
  }
}

let total = 0;

for (let i = 0; i < lines.length; i++) {
  total = total + getMinimum(lines[i]);
}

console.log("Answer:", total);
