// cucumber.js

// Make sure to use 'export default' for modern Cucumber/Playwright setup
export default {
  default: {
    // 1. CRITICAL FIX: Add the paths to load your step definitions and hooks
    require: [
      './steps/**/*.js',
      './hooks/**/*.js',
    ],
    // 2. Fix for Allure "does not export a function" error (pointing to CJS file)
    format: [
      'json:cucumber_report.json', // Optional: standard JSON report
      './node_modules/allure-cucumberjs/dist/cjs/index.js' 
    ],
    formatOptions: {
      resultsDir: 'allure-results',
    },
    // Optional: Specify where your feature files are
    paths: ['./features/**/*.feature'], 
  },
};