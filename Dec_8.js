let seed = "bwqmgcjh";
let pStart = 1334;
let pLength = 16;

function getPassword(seed, pStart, pLength) {
  let extendedSeed = seed;
  let steps = 0;

  do {
    if (steps == 0) {
      let reverse = extendedSeed.charAt(0);
      extendedSeed = extendedSeed + reverse;
    } else {
      let reverse = extendedSeed.slice(steps, steps + steps + 1);
      reverse = reverse.split("").reverse().join("");
      extendedSeed = extendedSeed + reverse;
    }

    steps++;
  } while (extendedSeed.length < pStart + pLength);

  return extendedSeed.slice(pStart - 1, pStart + pLength - 1);
}

console.log(getPassword(seed, pStart, pLength));
