const fs = require("fs");

let lines = fs.readFileSync("Dec_12_Input.txt", "utf8").split(/\r?\n/);

let i = 0;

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
  
}
