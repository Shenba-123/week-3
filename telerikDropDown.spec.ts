import { test, expect } from '@playwright/test';

test('Handle Dropdown Selections on Telerik Contact Page', async ({ page }) => {

  await page.goto('https://www.telerik.com/contact');

  // Accept Cookies
  const acceptBtn = page.locator('#onetrust-accept-btn-handler');

  if (await acceptBtn.isVisible().catch(() => false)) {
    await acceptBtn.click();
  }

  await page.waitForTimeout(3000);

  // First dropdown - Selection by Value
  await page.selectOption(
    'select[name="DropdownListFieldController_0"]',
    { index: 1 }
  );

  // Second dropdown - Selection by Label
  await page.selectOption(
    'select[name="DropdownListFieldController"]',
    { label: 'DevCraft' }
  );

  // Third dropdown - Selection by Index
  await page.selectOption(
    'select[name="DynamicListFieldController"]',
    { index: 1 }
  );

  // Verify selections
  await expect(
    page.locator('select[name="DropdownListFieldController_0"]')
  ).not.toHaveValue('');

  await expect(
    page.locator('select[name="DropdownListFieldController"]')
  ).toHaveValue(/.+/);

  await expect(
    page.locator('select[name="DynamicListFieldController"]')
  ).not.toHaveValue('');

  // Screenshot
  await page.screenshot({
    path: 'TelerikDropdownSelection.png',
    fullPage: true
  });

});