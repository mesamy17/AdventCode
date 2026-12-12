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
