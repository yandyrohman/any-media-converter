const fs = require("fs");
const sharp = require("sharp");

async function convertPngToWebp(inputFile, outputFile) {
    if (!fs.existsSync(inputFile)) {
        throw new Error("File input tidak ditemukan");
    }

    await sharp(inputFile)
        .webp({ quality: 80 })
        .toFile(outputFile);

    console.log("Berhasil convert:", outputFile);
}

function run() {
  for (let i = 1; i < 4; i++) {
    convertPngToWebp(`./input/founder/${i}.png`, `./output/${i}.webp`)
  }
}

run()