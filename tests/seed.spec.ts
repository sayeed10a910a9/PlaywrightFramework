import { test, expect } from '../fixtures/authenticatedTest';

test.describe('Test group', () => {
  test('sidebar search filters the navigation links', async ({ pages }) => {
    await pages.dashboardPage.searchMenu('Directory');
    await expect(pages.dashboardPage.menuItem('Directory')).toBeVisible();
    await expect(pages.dashboardPage.menuItem('Admin')).toHaveCount(0);
  
    await pages.dashboardPage.searchMenu('');
    await expect(pages.dashboardPage.menuItem('Admin')).toBeVisible();
    await expect(pages.dashboardPage.menuItem('Dashboard')).toBeVisible();
  });
});
