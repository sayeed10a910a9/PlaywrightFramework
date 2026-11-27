import { test, expect } from '../fixtures/authenticatedTest';
import testData from './data/assign-leave.json';
import { formatOrangeHrmDate } from '../Utils/DateFormatUtils';

test.describe('Leave', () => {
  test('@critical @regression Scenario 2.1 - verify insufficient balance after confirmation', async ({ pages }) => {
    await pages.assignLeavePage.open();
    await expect(pages.assignLeavePage.heading).toBeVisible();

    await test.step('Select employee and an entitled leave type', async () => {
      await pages.assignLeavePage.selectEmployee(testData.employeeName);
      await pages.assignLeavePage.selectLeaveType(testData.leaveType);
      await expect(pages.assignLeavePage.leaveBalance).toBeVisible();
    });

    await test.step('Enter a valid future date range and comment', async () => {
      const fromDate = new Date();
      fromDate.setDate(fromDate.getDate() + testData.fromDateOffsetDays);
      await pages.assignLeavePage.fillFromDate(formatOrangeHrmDate(fromDate));
      await pages.assignLeavePage.addComment(testData.comment);
    });

    await test.step('Confirm the insufficient-balance warning', async () => {
      await pages.assignLeavePage.assignLeave();
      await expect(pages.assignLeavePage.insufficientBalanceMessage).toBeVisible();
      await expect(pages.assignLeavePage.heading).toBeVisible();
    });
  });
});
