import { mkdirSync, writeFileSync } from "node:fs";

const outputDirectory = "/output";
const outputFile = `${outputDirectory}/entry.txt`;

const prediction = "In 2027, the first restaurant with zero human cooks will win a Michelin star for food its AI chef cannot taste.";

mkdirSync(outputDirectory, { recursive: true });
writeFileSync(outputFile, prediction, "utf8");
