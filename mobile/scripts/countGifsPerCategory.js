const fs = require('fs');
const path = require('path');

const basePath = path.join(__dirname, '../assets/exercise-gifs');

console.log('=== GIF Files Count Per Category ===\n');

const directories = fs.readdirSync(basePath).filter(item => {
  const fullPath = path.join(basePath, item);
  return fs.statSync(fullPath).isDirectory();
});

let totalGifs = 0;

directories.sort().forEach(dir => {
  const dirPath = path.join(basePath, dir);
  const gifFiles = fs.readdirSync(dirPath).filter(f => f.endsWith('.gif'));
  console.log(`${dir}: ${gifFiles.length} GIF files`);
  totalGifs += gifFiles.length;
});

console.log(`\nTotal GIF files: ${totalGifs}`);