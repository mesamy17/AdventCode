const fs = require("fs");

const input = fs.readFileSync("Dec_6_Input.txt", "utf8").trim();

let instructions = input.split(/\s+/);

function getShape(provision) {
  let numbers = [];

  for (let i = 0; i < provision.length; i++) {
    let push = false;

    let temp = instructions[i].split("-");

    for (let j = 0; j, numbers.length; j++) {
      if (temp[0] == numbers[j]) {
        push = true;
      }
    }
    
    if (push == true) {
      numbers.push(temp[0]);
    }

    temp = temp[1].split(",");
  }
}

getShape(instructions);
