const ffmpeg = require("fluent-ffmpeg");
const path = require("path");

function gifToMp4(gifName, mp4Name) {
  const inputPath = path.join(__dirname, gifName);
  const outputPath = path.join(__dirname, mp4Name);

  return new Promise((resolve, reject) => {
    ffmpeg(inputPath)
      .outputOptions([
        "-movflags faststart",
        "-pix_fmt yuv420p",
        "-vf scale=trunc(iw/2)*2:trunc(ih/2)*2"
      ])
      .toFormat("mp4")
      .on("end", () => {
        console.log("Konversi selesai");
        resolve(outputPath);
      })
      .on("error", reject)
      .save(outputPath);
  });
}

function run() {
  for(let i = 1; i < 8; i++) {
    gifToMp4(`./input/${i}.gif`, `./output/${i}.mp4`)
  }
}

run()