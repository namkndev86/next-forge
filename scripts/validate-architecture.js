const fs = require("fs");
const path = require("path");

const requiredDirs = [
  ".ai-memory",
  ".agent",
  "apps",
  "packages",
  "tooling",
  "docs",
  "scripts",
];

let failed = false;

requiredDirs.forEach((dir) => {
  const fullPath = path.join(__dirname, "..", dir);
  if (!fs.existsSync(fullPath)) {
    console.error(`Architecture Validation Failed: Missing top-level directory '${dir}'`);
    failed = true;
  }
});

if (failed) {
  process.exit(1);
}

console.log("Architecture Validation Passed: All top-level workspace directories exist.");
