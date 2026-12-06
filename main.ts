const fs = require('node:fs');
const path = require('node:path');

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const source = path.join(__dirname, 'entry.png');
const target = path.join(outputDir, 'entry.png');

fs.mkdirSync(outputDir, { recursive: true });
const bytes = fs.readFileSync(source);
fs.writeFileSync(target, bytes);
