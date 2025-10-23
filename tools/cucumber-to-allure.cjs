// Convert cucumber_report.json -> allure-results using allure-js-commons FileSystemWriter
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const reporter = require('allure-js-commons/sdk/reporter');

const { FileSystemWriter, createTestResult, createTestResultContainer, createStepResult } = reporter;

const input = path.resolve(process.cwd(), 'cucumber_report.json');
if (!fs.existsSync(input)) {
  console.error('cucumber_report.json not found. Run cucumber with --format json:cucumber_report.json first.');
  process.exit(1);
}

const data = JSON.parse(fs.readFileSync(input, 'utf8'));
const resultsDir = path.resolve(process.cwd(), 'allure-results');
const writer = new FileSystemWriter({ resultsDir });

let created = 0;

// One container per feature
for (const feature of data) {
  const featureName = feature.name || 'Feature';
  console.log('Processing feature:', featureName);
  // deterministic container id so results for the same feature always map to the same suite
  const containerId = hash(feature.uri || feature.name || featureIdSeed(feature));
  const container = createTestResultContainer(containerId);
  container.name = featureName;
  container.children = [];

  const elements = feature.elements || [];
  if (elements.length && elements[0].steps && elements[0].steps.length) {
    console.log('First scenario:', elements[0].name);
    console.log('First step durations (ns):', elements[0].steps.map(s => (s.result && s.result.duration) || 0));
  }
  let debugOnce = true;
  for (const el of elements) {
    if (!el || el.type !== 'scenario') continue;

  // deterministic test id so retries or multiple runs don't create duplicate containers
  const testIdSeed = (feature.name || '') + '::' + (el.name || '') + '::' + (el.line || '');
  const testUuid = hash(testIdSeed) + '-' + uuid();
  container.children.push(testUuid);

  const result = createTestResult(testUuid);
    result.name = el.name || el.keyword || 'Scenario';

    // map tags -> labels
    result.labels = [];
    if (feature.name) result.labels.push({ name: 'suite', value: feature.name });
    if (el.tags && el.tags.length) {
      el.tags.forEach(t => result.labels.push({ name: 'tag', value: t.name || t }));
    }

    // compute durations (cucumber gives nanoseconds)
    const stepDurMs = (el.steps || []).map(s => Math.round(((s.result && s.result.duration) || 0) / 1e6));
    const totalDurationMs = stepDurMs.reduce((a, b) => a + b, 0);
    const steps = [];
    // set test start so steps are before now and have non-zero durations
    const testStart = Date.now() - totalDurationMs;
    let currentTime = testStart;
    for (const [i, s] of (el.steps || []).entries()) {
      const step = createStepResult();
      step.name = (s.keyword || '') + (s.name || '');
      const status = (s.result && s.result.status) || 'skipped';
      step.status = mapStatus(status);
      const durMs = stepDurMs[i] || 0;
      step.start = currentTime;
      step.stop = currentTime + durMs;
      if (debugOnce) {
        console.log('  computed durMs, start, stop for step:', durMs, step.start, step.stop);
      }
      step.stage = 'finished';
      currentTime += durMs;
      steps.push(step);
    }
    debugOnce = false;

    result.steps = steps;
    result.status = deriveOverallStatus(el.steps || []);

    // set start/stop around steps and mark finished
    const start = testStart;
    const stop = testStart + totalDurationMs;
    result.start = start;
    result.stop = stop;
    result.stage = 'finished';

    // quick ids
  // make testCaseId / historyId deterministic per feature+scenario so Allure groups properly
  result.historyId = hash((feature.name || '') + '::' + (el.name || ''));
  result.testCaseId = result.historyId;


    writer.writeResult(result);

    created++;
  }
  // write the container once per feature after children are added
  writer.writeGroup(container);
}

console.log(`Wrote ${created} test results into ${resultsDir}`);

function uuid() {
  return crypto.randomUUID();
}

function hash(s) {
  return crypto.createHash('md5').update(s).digest('hex');
}

function mapStatus(s) {
  s = String(s || '').toLowerCase();
  if (s === 'passed') return 'passed';
  if (s === 'failed') return 'failed';
  if (s === 'skipped' || s === 'pending') return 'skipped';
  return 'broken';
}

function deriveOverallStatus(steps) {
  const statuses = (steps || []).map(s => (s.result && s.result.status) || 'skipped');
  if (statuses.includes('failed')) return 'failed';
  if (statuses.includes('skipped') || statuses.length === 0) return 'skipped';
  return 'passed';
}

function featureIdSeed(f) {
  // fallback seed if uri/name not present
  return JSON.stringify(f || {}).slice(0, 64);
}
