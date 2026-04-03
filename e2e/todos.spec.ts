import { test, expect } from '@playwright/test'

// These tests require SUPABASE_E2E_EMAIL and SUPABASE_E2E_PASSWORD to be set
// and a corresponding user to exist in the Supabase project.
const TEST_EMAIL = process.env.SUPABASE_E2E_EMAIL ?? ''
const TEST_PASSWORD = process.env.SUPABASE_E2E_PASSWORD ?? ''
const hasCredentials = Boolean(TEST_EMAIL && TEST_PASSWORD)

async function loginAs(page: import('@playwright/test').Page, email: string, password: string) {
  await page.context().clearCookies()
  await page.goto('/login')
  await page.getByLabel('Email').fill(email)
  await page.getByLabel('Password').fill(password)
  await page.getByRole('button', { name: /log in/i }).click()
  await page.waitForURL('/todos', { timeout: 10000 })
}

test.describe('Todo CRUD', () => {
  test.skip(!hasCredentials, 'create a task', async ({ page }) => {
    await loginAs(page, TEST_EMAIL, TEST_PASSWORD)
    const title = `Test task ${Date.now()}`
    await page.getByPlaceholder('Add a new task...').fill(title)
    await page.getByRole('button', { name: /^add$/i }).click()
    await expect(page.getByText(title)).toBeVisible({ timeout: 5000 })
  })

  test.skip(!hasCredentials, 'toggle task complete', async ({ page }) => {
    await loginAs(page, TEST_EMAIL, TEST_PASSWORD)
    const title = `Toggle task ${Date.now()}`
    await page.getByPlaceholder('Add a new task...').fill(title)
    await page.getByRole('button', { name: /^add$/i }).click()
    const item = page.getByText(title)
    await expect(item).toBeVisible({ timeout: 5000 })
    const checkbox = page.locator('li').filter({ hasText: title }).getByRole('checkbox')
    await checkbox.click()
    await expect(item).toHaveClass(/line-through/, { timeout: 5000 })
  })

  test.skip(!hasCredentials, 'delete a task', async ({ page }) => {
    await loginAs(page, TEST_EMAIL, TEST_PASSWORD)
    const title = `Delete task ${Date.now()}`
    await page.getByPlaceholder('Add a new task...').fill(title)
    await page.getByRole('button', { name: /^add$/i }).click()
    await expect(page.getByText(title)).toBeVisible({ timeout: 5000 })
    const deleteBtn = page.locator('li').filter({ hasText: title }).getByRole('button', { name: /delete task/i })
    await deleteBtn.click()
    await expect(page.getByText(title)).not.toBeVisible({ timeout: 5000 })
  })

  test.skip(!hasCredentials, 'logout redirects to /login', async ({ page }) => {
    await loginAs(page, TEST_EMAIL, TEST_PASSWORD)
    await page.getByRole('button', { name: /log out/i }).click()
    await expect(page).toHaveURL('/login', { timeout: 5000 })
  })
})
