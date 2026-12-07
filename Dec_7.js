const fs = require("fs");

const input = fs.readFileSync("Dec_7_Input.txt", "utf8");

function findSHOVEL(input) {
  let instructions = {};
  let positions = {};

  for (let line of input.trim().split("\n")) {
    let [name, data] = line.trim().split(" is ");
    instructions[name] = data;
  }
  function getPosition(name) {
    let data = instructions[name];
    let pos;

    if (data.startsWith("at ")) {
    } else if (data.includes(" from ")) {
    } else {
    }
  }
}
