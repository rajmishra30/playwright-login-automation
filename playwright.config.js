const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({

  testDir: './tests',

  fullyParallel: false,

  retries: 1,

  reporter: 'html',

  use: {

    headless: false,

    screenshot: 'on',

    video: 'on',

    trace: 'on-first-retry',

    launchOptions: {

      slowMo: 3000
    }
  },

  projects: [

    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },

  ],

});