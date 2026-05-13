const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests/e2e',
  timeout: 30_000,
  expect: {
    timeout: 5_000,
  },
  retries: 0,
  reporter: [['html'], ['list']],
  use: {
    baseURL: 'http://127.0.0.1:8000',
    trace: 'on-first-retry',
  },
  webServer: {
    command: 'cd Olltodo && python manage.py runserver 127.0.0.1:8000',
    url: 'http://127.0.0.1:8000/api/docs',
    reuseExistingServer: true,
    timeout: 120_000,
  },
});
