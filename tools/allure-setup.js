// Set up Allure JS Commons runtime to use FileSystemWriter and write to allure-results
const { ReporterRuntime, FileSystemWriter, setGlobalTestRuntime } = require('allure-js-commons/sdk/reporter');
const path = require('path');

const resultsDir = path.resolve(process.cwd(), 'allure-results');

// Create a reporter runtime that writes to the filesystem
const runtime = new ReporterRuntime({
  writer: new FileSystemWriter({ resultsDir }),
});

// Expose a helper to set this runtime globally for other plugins that rely on it
setGlobalTestRuntime && setGlobalTestRuntime(runtime);

module.exports = runtime;
