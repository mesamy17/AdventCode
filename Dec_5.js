const fs = require("fs");

const input = fs.readFileSync("Dec_5_Input.txt", "utf8").trim();

let buttons = input.split(/\s+/);

function implementButton(num, button) {
  let returnValue;

  if (button == "[oct]") {
    returnValue = Number(num.toString(8));
  } else if (button == "[bksp]") {
    returnValue = Math.floor(num / 10);
  } else if (button.includes("*")) {
    returnValue = Number(button.slice(2, -1));
    returnValue = num * returnValue;
  } else if (button.includes("/")) {
    returnValue = Number(button.slice(2, -1));
    returnValue = Math.floor(num / returnValue);
  } else if (button.includes("->")) {
    returnValue = button.slice(1, -1).split("->");
    returnValue = num.toString().split(returnValue[0]).join(returnValue[1]);
    returnValue = Number(returnValue);
  } else {
    returnValue = Number(button.slice(1, -1));
    if (num == 0) {
      return returnValue;
    }
    returnValue = Number(num.toString() + returnValue);
  }
  if (returnValue > 9999) {
    return num;
  }
  return returnValue;
}

function compiler() {
  let seen = new Set();
  let current = [0];
  seen.add(0);

  let i = 0;

  while (i < current.length) {
    let num = current[i];

    for (let button of buttons) {
      let result = implementButton(num, button);
      if (!seen.has(result)) {
        seen.add(result);
        current.push(result);
      }
    }

    i++;
  }
  let sum = 0;

  for (let num of seen) {
    sum += num;
  }

  return sum;
}

console.log(compiler());
