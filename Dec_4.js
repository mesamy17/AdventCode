let input = "rgbrgbrgbr\n?rv\no??v???y\n??bg?v??\n??b?????\n???";
const grid = input.split("\n");

function getMinimum(barcode) {
  for (let len = 1; len <= barcode.length; len++) {
    let pattern = [];

    for (let j = 0; j < len; j++) {
      pattern[j] = "?";
    }

    for (let i = 0; i < barcode.length; i++) {
      if (i % len == "?") {
        continue;
      }
      if (pattern[i % len] === "?") {
        pattern[i % len] = barcode[i];
      }
    }
  }
}
