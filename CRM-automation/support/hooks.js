const { After, Before, Status, setDefaultTimeout } = require('@cucumber/cucumber');
const { chromium } = require('playwright');
const fs = require('node:fs/promises');
const path = require('node:path');

setDefaultTimeout(60_000);

function safeFileName(name) {
  return name.replace(/[^a-z0-9_-]+/gi, '-').replace(/^-|-$/g, '');
}

Before(async function ({ pickle }) {
  this.scenarioName = pickle.name;
  await fs.mkdir('screenshots', { recursive: true });
  await fs.mkdir('traces', { recursive: true });
  await fs.mkdir('videos', { recursive: true });
  await fs.mkdir('reports/allure-results', { recursive: true });

  this.browser = await chromium.launch({ headless: this.parameters.headless });
  this.context = await this.browser.newContext({
    recordVideo: { dir: 'videos' },
    viewport: { width: 1440, height: 1000 },
  });

  this.page = await this.context.newPage();
  this.video = this.page.video();
  await this.context.tracing.start({
    screenshots: true,
    snapshots: true,
    sources: true,
  });
  this.tracingStarted = true;
  this.setPageObjects(this.page);
});

After(async function ({ result }) {
  const failed = result?.status === Status.FAILED;
  const fileName = `${Date.now()}-${safeFileName(this.scenarioName || 'scenario')}`;
  const screenshotPath = path.join('screenshots', `${fileName}.png`);
  const tracePath = path.join('traces', `${fileName}.zip`);

  try {
    if (failed && this.page) {
      const screenshot = await this.page.screenshot({
        path: screenshotPath,
        fullPage: true,
      });
      await this.attach(screenshot, 'image/png');
    }

    if (this.context && this.tracingStarted) {
      await this.context.tracing.stop(failed ? { path: tracePath } : undefined);
      this.tracingStarted = false;
      if (failed) {
        await this.attach(await fs.readFile(tracePath), 'application/zip');
      }
    }
  } finally {
    if (this.context) {
      await this.context.close();
    }
    if (this.browser) {
      await this.browser.close();
    }
  }

  if (this.video) {
    const temporaryVideoPath = await this.video.path();
    if (failed) {
      const retainedVideoPath = path.join('videos', `${fileName}.webm`);
      await fs.rename(temporaryVideoPath, retainedVideoPath);
      await this.attach(await fs.readFile(retainedVideoPath), 'video/webm');
    } else {
      await fs.unlink(temporaryVideoPath);
    }
  }
});
