import { test, expect } from '@playwright/test';

test('LeafGround Input Fields and Assertions', async ({ page }) => {

    await page.goto('https://leafground.com/input.xhtml');

    const disabledTextbox = page.getByPlaceholder('Disabled');
    await expect(disabledTextbox).toBeDisabled();

    const nameTextbox = page.locator("input[value='Chennai']");
    await expect(nameTextbox).toBeEditable();
    await nameTextbox.fill('Your Name');

    const editableTextbox = page.locator("input[value='Can you clear me, please?']");
    await expect.soft(editableTextbox).toBeEditable();

    await editableTextbox.fill('Playwright Learning');

    await page.screenshot({
        path: 'LeafGroundInput.png',
        fullPage: true
    });
});