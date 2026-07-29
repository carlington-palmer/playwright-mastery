import { defineConfig, devices } from '@playwright/test';

/**
 * Env-driven config. BASE_URL switches between demo app (levels 1-3)
 * and your own app in docker-compose (level 4+).
 */
export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,          // fail CI if test.only slips in
  retries: process.env.CI ? 2 : 0,       // retries = quarantine, not a fix
  // workers: process.env.CI ? '100%' : undefined,
  workers: process.env.CI ? 2 : 4,
  // reporter: process.env.CI
  //   ? [['blob'], ['github']]             // blob reports get merged across shards
  //   : [['html', { open: 'never' }], ['list']],

  use: {
    baseURL: process.env.BASE_URL ?? 'https://demo.playwright.dev/todomvc',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },

  projects: [
    // Level 2: auth setup project — runs once, saves storageState
    // { name: 'setup', testMatch: /.*\.setup\.ts/ },

    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
      // dependencies: ['setup'],
    },
    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'] },
    //   dependencies: ['setup'],
    // },
    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    //   dependencies: ['setup'],
    // },
    // API tests need no browser, no setup
    {
      name: 'api',
      testMatch: /tests\/api\/.*\.spec\.ts/,
      use: { baseURL: process.env.API_URL ?? 'https://restful-booker.herokuapp.com' },
    },
  ],
});
