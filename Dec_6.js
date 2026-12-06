const fs = require("fs");

const input = fs.readFileSync("Dec_6_Input.txt", "utf8").trim();

let instructions = input.split(/\s+/);

function getShape(provision) {
  let numbers = [];

  for (let i = 0; i < provision.length; i++) {
    let push = false;

    let temp = provision[i].split("-");

    if (!numbers.includes(temp[0])) {
      numbers.push(temp[0]);
    }
    temp = temp[1].split(",");

    for (let j = 0; j < numbers.length; j++) {
      if (!numbers.includes(temp[j])) {
        numbers.push(temp[j]);
      }
    }
  }
  console.log(numbers);
}

getShape(instructions);
