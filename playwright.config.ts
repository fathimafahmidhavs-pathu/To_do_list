import { defineConfig, devices } from '@playwright/test'

export default defineConfig({
  testDir: './e2e',
  fullyParallel: false,
  retries: 0,
  use: {
    baseURL: 'http://localhost:3001',
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
  // Start dev server automatically; set reuseExistingServer so a running
  // instance on port 3001 is reused without trying to start a second one.
  webServer: {
    command: 'npm run dev -- --port 3001',
    url: 'http://localhost:3001/login',
    reuseExistingServer: true,
    timeout: 120000,
  },
})
