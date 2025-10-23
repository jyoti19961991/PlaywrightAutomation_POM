const fs = require('fs');
const path = require('path');

const resultsDir = path.resolve(process.cwd(), 'allure-results');

if (fs.existsSync(resultsDir)) {
  for (const name of fs.readdirSync(resultsDir)) {
    const p = path.join(resultsDir, name);
    try {
      const stat = fs.lstatSync(p);
      if (stat.isDirectory()) fs.rmSync(p, { recursive: true, force: true });
      else fs.unlinkSync(p);
    } catch (e) {
      // ignore
    }
  }
  console.log('Cleared', resultsDir);
} else {
  fs.mkdirSync(resultsDir, { recursive: true });
}

// run converter
require('./cucumber-to-allure.cjs');
