const fs = require("fs");

const input = fs.readFileSync("Dec_6_Input.txt", "utf8").trim();

function findMiddleLight(input) {
  const lines = input.trim().split(/\r?\n/);
  const connections = new Map();
}
