const gifResize = require("gif-resizer");
const fs = require("fs");

function run() {
  for (let i = 1; i < 27; i++) {
    gifResize(`./input/${i}.gif`, { scale: 20 }).then(file => {
      fs.writeFileSync(`./output/${i}.gif`, file)
      console.log(`done ${i}`)
    });
  }
}

run()
