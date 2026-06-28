const fs = require("fs");
const path = require("path");

const moduleName = process.argv[2];

if (!moduleName) {
  console.error("Error: Please specify a module name. Example: node scripts/generate-module.js billing");
  process.exit(1);
}

const targetDir = path.join(__dirname, "../apps/web/src/modules", moduleName);

if (fs.existsSync(targetDir)) {
  console.error(`Error: Module '${moduleName}' already exists at ${targetDir}`);
  process.exit(1);
}

const subdirs = ["components", "hooks", "services", "types"];

subdirs.forEach((sub) => {
  fs.mkdirSync(path.join(targetDir, sub), { recursive: true });
});

// Create index.ts
const indexContent = `// Public API barrel export for ${moduleName} module\n`;
fs.writeFileSync(path.join(targetDir, "index.ts"), indexContent);

console.log(`Successfully generated feature module '${moduleName}' at apps/web/src/modules/${moduleName}`);
