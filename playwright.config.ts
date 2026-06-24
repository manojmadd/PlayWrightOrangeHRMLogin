import { defineConfig } from '@playwright/test';

export default defineConfig({

  testDir: './tests',

  timeout: 120000,

  reporter: [
    ['html', { open: 'never' }]
  ],

  use: {
    baseURL: 'https://opensource-demo.orangehrmlive.com',

    headless: false,

    viewport: null,

    launchOptions: {
      args: ['--start-maximized']
    },

    screenshot: 'only-on-failure',

    video: 'retain-on-failure',

    trace: 'retain-on-failure'
  }
});