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

console.log(getLocationId(input, 2026));
