
import { test, expect } from '@playwright/test';

test('Create Lead using Advanced XPath', async ({ page }) => {

    await page.goto('http://leaftaps.com/opentaps/control/main');

    await page.locator("//form[@id='login']//input[contains(@id,'user')]")
        .fill('DemoSalesManager');

    await page.locator("//form[@id='login']//input[@id='password']")
        .fill('crmsfa');

    await page.getByRole('button', { name: 'Login' }).click();

    await page.locator("//img[@src='/opentaps_images/integratingweb/crm.png']")
        .click();

    await page.getByRole('link', { name: 'Leads' }).click();

    await page.getByRole('link', { name: 'Create Lead' }).click();

    await page.locator("//input[@id='createLeadForm_companyName']")
        .fill('Testleaf');

    await page.locator("//input[@id='createLeadForm_firstName']")
        .fill('Shenba');

    await page.locator("//input[@id='createLeadForm_lastName']")
        .fill('Valli');

    await page.locator("//form[@id='createLeadForm']//input[@id='createLeadForm_personalTitle']")
        .fill('Mrs.');

    await page.locator("//form[@id='createLeadForm']//input[@id='createLeadForm_generalProfTitle']")
        .fill('Demo Xpath');

    await page.locator("//form[@id='createLeadForm']//input[@id='createLeadForm_annualRevenue']")
        .fill('2000000');

    await page.locator("//form[@id='createLeadForm']//input[@id='createLeadForm_departmentName']")
        .fill('Training');

    await page.locator("//form[@id='createLeadForm']//input[@id='createLeadForm_primaryPhoneNumber']")
        .fill('152498732');

    await page.locator("//form[@id='createLeadForm']//input[@value='Create Lead']")
        .click();

    await expect(
        page.locator('#viewLead_firstName_sp')
    ).toHaveText('Shenba');

    await expect(
        page.locator('#viewLead_lastName_sp')
    ).toHaveText('Valli');

    console.log('Lead Created Successfully');

});
