const fs = require('node:fs');
const path = require('node:path');

const outputDirectories = [
  'reports/allure-results',
  'screenshots',
  'traces',
  'videos',
];

function clearGeneratedFiles(directory) {
  const absolutePath = path.resolve(__dirname, '..', directory);
  fs.mkdirSync(absolutePath, { recursive: true });

  for (const entry of fs.readdirSync(absolutePath, { withFileTypes: true })) {
    if (entry.name !== '.gitkeep') {
      fs.rmSync(path.join(absolutePath, entry.name), {
        recursive: true,
        force: true,
      });
    }
  }
}

for (const directory of outputDirectories) {
  clearGeneratedFiles(directory);
}
