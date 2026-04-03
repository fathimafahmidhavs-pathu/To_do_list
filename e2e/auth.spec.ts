import { test, expect } from '@playwright/test'

// NOTE: Credential-dependent tests require SUPABASE_E2E_EMAIL and
// SUPABASE_E2E_PASSWORD env vars and a matching user in your Supabase project.

const TEST_EMAIL = process.env.SUPABASE_E2E_EMAIL ?? ''
const TEST_PASSWORD = process.env.SUPABASE_E2E_PASSWORD ?? ''
const hasCredentials = Boolean(TEST_EMAIL && TEST_PASSWORD)

test.describe('Authentication pages', () => {
  test('login page renders email and password fields', async ({ page }) => {
    await page.goto('/login')
    await expect(page.getByLabel('Email')).toBeVisible()
    await expect(page.getByLabel('Password')).toBeVisible()
    await expect(page.getByRole('button', { name: /log in/i })).toBeVisible()
  })

  test('signup page renders email and password fields', async ({ page }) => {
    await page.goto('/signup')
    await expect(page.getByLabel('Email')).toBeVisible()
    await expect(page.getByLabel('Password')).toBeVisible()
    await expect(page.getByRole('button', { name: /sign up/i })).toBeVisible()
  })

  test('login page links to signup', async ({ page }) => {
    await page.goto('/login')
    await expect(page.getByRole('link', { name: /sign up/i })).toBeVisible()
  })

  test('signup page links to login', async ({ page }) => {
    await page.goto('/signup')
    await expect(page.getByRole('link', { name: /log in/i })).toBeVisible()
  })

  test('login with wrong credentials shows error', async ({ page }) => {
    test.skip(!hasCredentials, 'requires Supabase to be configured')
    await page.goto('/login')
    await page.getByLabel('Email').fill('wrong@example.com')
    await page.getByLabel('Password').fill('wrongpassword')
    await page.getByRole('button', { name: /log in/i }).click()
    await expect(page.getByText(/invalid/i)).toBeVisible({ timeout: 8000 })
  })

  test('unauthenticated user visiting /todos is redirected to /login', async ({
    page,
  }) => {
    test.skip(!hasCredentials, 'redirect only works when Supabase is configured')
    await page.context().clearCookies()
    await page.goto('/todos')
    await expect(page).toHaveURL('/login')
  })

  test('login with valid credentials redirects to /todos', async ({ page }) => {
    test.skip(!hasCredentials, 'requires SUPABASE_E2E_EMAIL and SUPABASE_E2E_PASSWORD')
    await page.context().clearCookies()
    await page.goto('/login')
    await page.getByLabel('Email').fill(TEST_EMAIL)
    await page.getByLabel('Password').fill(TEST_PASSWORD)
    await page.getByRole('button', { name: /log in/i }).click()
    await expect(page).toHaveURL('/todos', { timeout: 10000 })
  })
})
