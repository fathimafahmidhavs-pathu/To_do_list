import { test, expect } from '@playwright/test'

test('simple page load', async ({ page }) => {
  await page.goto('/login')
  await expect(page.getByLabel('Email')).toBeVisible()
})
