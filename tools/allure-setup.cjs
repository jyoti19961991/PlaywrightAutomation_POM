// CommonJS Allure runtime setup for cucumber require
const { ReporterRuntime, FileSystemWriter, setGlobalTestRuntime } = require('allure-js-commons/sdk/reporter');
const path = require('path');

const resultsDir = path.resolve(process.cwd(), 'allure-results');

const runtime = new ReporterRuntime({
  writer: new FileSystemWriter({ resultsDir }),
});

if (typeof setGlobalTestRuntime === 'function') {
  setGlobalTestRuntime(runtime);
}

module.exports = runtime;
