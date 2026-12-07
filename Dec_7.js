const fs = require("fs");

const input = fs.readFileSync("Dec_7_Input.txt", "utf8");

function findSHOVEL(input) {
  let instructions = {};
  let positions = {};

  for (let line of input.trim().split("\n")) {
    if (line.trim() == "") continue;

    let [name, data] = line.trim().split(" is ");
    instructions[name] = data;
  }
  function getPosition(name) {
    let data = instructions[name];
    let pos;

    if (data.startsWith("at ")) {
      pos = data.slice(3).split(",").map(Number);
    } else if (data.includes(" from ")) {
      let [offset, base] = data.split(" from ");
      let [x, y] = offset.split(",").map(Number);
      let [a, b] = getPosition(base);
      pos = [a + x, b + y];
    } else {
      let [first, second] = data.slice(8).split(" and ");
      let [x1, y1] = getPosition(first);
      let [x2, y2] = getPosition(second);
      pos = [(x1 + x2) / 2, (y1 + y2) / 2];
    }
    positions[name] = pos;
    return pos;
  }
  return getPosition("X");
}

console.log(findSHOVEL(input));
