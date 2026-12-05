const fs = require("fs");

const input = fs.readFileSync("Dec_5_Input.txt", "utf8").trim();

let buttons = input.split(/\s+/);

function implementButton(num, button) {
  let returnValue;

  if (button == "[oct]") {
    returnValue = Number(num.toString(8));
  } else if (button == "[bksp]") {
    returnValue = Math.floor(num / 10);
  }
}
