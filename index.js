const fs = require("node:fs");
const path = require("node:path");

function main() {
  const line =
    '"Bohemian Rhapsody" — I restart it to nail the Galileo bit, so my headphones are just one opera audition that has been failing since Tuesday.';
  fs.mkdirSync(path.join(process.cwd(), "output"), { recursive: true });
  fs.writeFileSync(path.join(process.cwd(), "output", "entry.txt"), line + "\n", "utf8");
  console.log(line);
}

main();
