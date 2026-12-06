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
    let [light, neighbors] = line.split("-");
    neighbors = neighbors.split(",");

    if (!connections.has(light)) {
      connections.set(light, new Set());
    }

    for (let neighbor of neighbors) {
      if (!connections.has(neighbor)) {
        connections.set(neighbor, new Set());
      }

      connections.get(light).add(neighbor);
      connections.get(neighbor).add(light);
    }
  }

  let corners = [];

  for (let [light, neighbors] of connections) {
    if (neighbors.size == 2) {
      corners.push(light);
    }
  }

  let size = Math.sqrt(connections.size);
  let firstCorner = corners[0];
  let distances1 = new Map([[firstCorner, 0]]);
  let queue = [firstCorner];
  for (let i = 0; i < queue.length; i++) {
    let current = queue[i];
    for (let neighbor of connections.get(current)) {
      if (!distances1.has(neighbor)) {
        distances1.set(neighbor, distances1.get(current) + 1);
        queue.push(neighbor);
      }
    }
  }

  let secondCorner = corners.find(
    (light) => light !== firstCorner && distances1.get(light) === size - 1,
  );

  let distances2 = new Map([[secondCorner, 0]]);
  queue = [secondCorner];

  for (let i = 0; i < queue.length; i++) {
    let current = queue[i];

    for (let neighbor of connections.get(current)) {
      if (!distances2.has(neighbor)) {
        distances2.set(neighbor, distances2.get(current) + 1);
        queue.push(neighbor);
      }
    }
  }
  function getPosition(id) {
    let column = (distances1.get(id) - distances2.get(id) + size + 1) / 2;
    let row = distances1.get(id) - column + 2;

    return { row, column };
  }

  let light1 = getPosition("1");
  let light2 = getPosition("2");
  let light3 = getPosition("3");
  let target = getPosition(String(findLightId));

  let x, y;

  if (Math.abs(light3.row - light1.row) == 5) {
    x =
      47 +
      (target.column - light1.column) * (-18 / (light2.column - light1.column));
    y = 30 + (target.row - light1.row) * (29 / (light2.row - light1.row));
  } else {
    x = 47 + (target.row - light1.row) * (-18 / (light2.row - light1.row));
    y =
      30 +
      (target.column - light1.column) * (29 / (light2.column - light1.column));
  }
  
  return { x, y };
}

console.log(findMiddleLight(input));
console.log(findLightCoordinates(input, 2026));
