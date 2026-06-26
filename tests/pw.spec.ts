import { test, expect } from '@playwright/test';

/**
 * End-to-end test suite for the core functionality of https://www.pw.live/.
 * This file verifies basic page loading, visibility of key structural elements,
 * and ensures general site stability upon initial load.
 */
test.describe('PW Live Website Basic Functionality', () => {

  // Define the target URL
  const targetUrl = 'https://www.pw.live/';

  test.beforeEach(async ({ page }) => {
    console.log(`Navigating to ${targetUrl} before each test.`);
    await page.goto(targetUrl, { waitUntil: 'domcontentloaded' });
  });

  // Test 1: Basic Page Load and Title Check
  test('should load the page successfully and have a correct title', async ({ page }) => {
    // Verify that the page loads without encountering fatal errors.
    await expect(page).toHaveTitle(/PW Live/); // Adjust regex as needed
    console.log('✅ Test 1 Passed: Page loaded with expected title.');
  });

  // Test 2: Header and Branding Check (Logo presence)
  test('should display the header and brand logo', async ({ page }) => {
    // Assuming a common selector for a logo or main identifier class.
    // NOTE: Replace '.logo-selector' with the actual CSS selector if known.
    const logoSelector = 'header img';
    await expect(page.locator(logoSelector)).toBeVisible();
    console.log('✅ Test 2 Passed: Header/Logo element is visible.');
  });

  // Test 3: Primary Call-to-Action (CTA) Button Check
  test('should display the primary call-to-action button', async ({ page }) => {
    // Assuming there is a clear, major CTA button.
    // NOTE: Replace 'button[role="button"]' with a more specific selector if possible.
    const ctaSelector = 'button';
    await expect(page.locator(ctaSelector)).toBeVisible();
    console.log('✅ Test 3 Passed: Primary CTA element is visible.');
  });

});