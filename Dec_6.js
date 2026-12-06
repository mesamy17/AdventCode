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
  let middleLight = "";
  let minimumDistance = Infinity;

  for (let light of connections.keys()) {
    let distances = new Map();
    let queue = [light];

    distances.set(light, 0);

    for (let i = 0; i < queue.length; i++) {
      let current = queue[i];

      for (let neighbor of connections.get(current)) {
        if (!distances.has(neighbor)) {
          distances.set(neighbor, distances.get(current) + 1);
          queue.push(neighbor);
        }
      }
    }
    let maximumDistance = 0;

    for (let distance of distances.values()) {
      if (distance > maximumDistance) {
        maximumDistance = distance;
      }
    }

    if (maximumDistance < minimumDistance) {
      minimumDistance = maximumDistance;
      middleLight = light;
    }
  }
  return middleLight;
}

function findLightCoordinates(input, findLightId) {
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

  let corners = [];

  for (let [light, neighbors] of connections) {
    if (neighbors.size == 2) {
      corners.push(light);
    }
  }
}

console.log(findMiddleLight(input));
console.log(findLightCoordinates(input, 906));
