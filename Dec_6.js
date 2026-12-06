const fs = require("fs");

const input = fs.readFileSync("Dec_6_Input.txt", "utf8").trim();

function findMiddleLight(input) {
  const lines = input.trim().split(/\r?\n/);
  const connections = new Map();

  for (let line of lines) {
    let parts = line.trim().split("-");
    let lightValues = parts[0].trim();
    let neighbors = parts[1].split(",").map((x) => x.trim());

    if (!connections.has(lightValues)) {
      connections.set(lightValues, new Set());
    }

    for (let neighbor of neighbors) {
      if (!connections.has(neighbor)) {
        connections.set(neighbor, new Set());
      }
      connections.get(lightValues).add(neighbor);
      connections.get(neighbor).add(lightValues);
    }
  }
}
