import { type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class AssignLeavePage extends BasePage {
  readonly heading: Locator;
  readonly employeeName: Locator;
  readonly leaveTypeSelector: Locator;
  readonly leaveBalance: Locator;
  readonly fromDate: Locator;
  readonly toDate: Locator;
  readonly comment: Locator;
  readonly assignButton: Locator;
  readonly balanceConfirmation: Locator;
  readonly confirmAssignmentButton: Locator;
  readonly insufficientBalanceMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Assign Leave', exact: true });
    this.employeeName = page.getByRole('textbox', { name: 'Type for hints...', exact: true });
    // OrangeHRM renders leave type as a custom select rather than an accessible combobox.
    this.leaveTypeSelector = page.getByText('-- Select --', { exact: true });
    this.leaveBalance = page.getByText(/^\d+\.\d{2} Day\(s\)$/);
    this.fromDate = page.getByPlaceholder('yyyy-dd-mm').first();
    this.toDate = page.getByPlaceholder('yyyy-dd-mm').last();
    this.comment = page.locator('textarea');
    this.assignButton = page.getByRole('button', { name: 'Assign', exact: true });
    this.balanceConfirmation = page.getByRole('dialog');
    this.confirmAssignmentButton = this.balanceConfirmation.getByRole('button', { name: 'Ok', exact: true });
    this.insufficientBalanceMessage = page.getByText('Balance not sufficient', { exact: true });
  }

  async open() {
    await this.navigate('leave/assignLeave');
  }

  async selectEmployee(name: string): Promise<void> {
    await this.employeeName.fill(name);
    await this.page.getByRole('option', { name, exact: true }).click();
  }

  async selectLeaveType(name: string): Promise<void> {
    await this.leaveTypeSelector.click();
    await this.page.getByRole('option', { name, exact: true }).click();
  }

  async fillFromDate(fromDate: string): Promise<void> {
    await this.fromDate.fill(fromDate);
    await this.fromDate.press('Tab');
  }

  async addComment(comment: string): Promise<void> {
    await this.comment.fill(comment);
  }

  async assignLeave(): Promise<void> {
    await this.assignButton.click();
    await this.balanceConfirmation.waitFor({ state: 'visible' });
    await this.confirmAssignmentButton.click();
  }

  async getLeaveBalance(): Promise<number> {
    const text = await this.leaveBalance.first().innerText();
    return Number.parseFloat(text);
  }
}
