# Test Plan: Assign Leave

**Target:** https://opensource-demo.orangehrmlive.com/web/index.php/leave/assignLeave
**Seed:** tests/seed.spec.ts
**Date:** 2026-11-26

## Overview
This plan covers login, Leave-module discovery, navigation to Assign Leave, and the complete Assign Leave form workflow. It includes successful assignment, required-field and validation failures, date-range and entitlement edge cases, partial-day behavior, cancellation, and duplicate-submission protection. Scenarios are based on the public OrangeHRM demo and are independent except where a precondition names the required page state.

## Preconditions
- The OrangeHRM demo application is reachable.
- The login screen is available and displays the on-screen demo credentials.
- Use the displayed valid credentials: `Admin` / `admin123` unless the demo screen supplies different values.
- The test account is authorized to use the Leave module and Assign Leave page.
- At least one active employee with a valid name and at least one configured leave type/entitlement exists.
- Tests that create leave assignments use non-production demo data and preferably future dates.
- The leave balance and working-calendar configuration may vary; select values dynamically rather than assuming fixed balances.

## Scenarios

### Scenario 1.1 — Login with valid credentials
- **Priority:** P0
- **Tags:** @smoke @critical
- **Preconditions:** The login page is open and no authenticated session is active.
- **Steps:**
  1. Enter the displayed demo username — expected: the Username field accepts the value.
  2. Enter the displayed demo password — expected: the Password field accepts the value.
  3. Select Login — expected: authentication succeeds and the Dashboard is displayed.
- **Assertions:**
  - The logged-in dashboard is visible.
  - The application no longer shows the login form.
- **Edge cases considered:** Credentials are entered in the fields exactly as displayed; session starts in a clean state.

### Scenario 1.2 — Search for Leave and open Assign Leave
- **Priority:** P0
- **Tags:** @smoke @critical
- **Preconditions:** The user is logged in and the Dashboard or another authenticated page is open.
- **Steps:**
  1. Enter `Leave` in the sidebar search — expected: Leave navigation is filtered into view.
  2. Select the Leave menu item — expected: the Leave module opens.
  3. Open the `Assign Leave` sub-navigation item — expected: the Assign Leave page heading and form are displayed.
- **Assertions:**
  - The page URL ends in `/leave/assignLeave`.
  - Employee Name, Leave Type, From Date, To Date, Comment, Cancel, and Assign controls are available.
- **Edge cases considered:** Navigation works from an existing authenticated page, not only directly from Dashboard.

### Scenario 2.1 — Assign a valid leave request
- **Priority:** P0
- **Tags:** @smoke @critical
- **Preconditions:** The Assign Leave page is open; a valid active employee and leave type with sufficient balance exist.
- **Steps:**
  1. Select a valid employee by typing a partial matching name and choosing the matching suggestion — expected: Employee Name is populated and no unknown-employee error appears.
  2. Select an entitled leave type with sufficient balance — expected: the leave type is selected.
  3. Enter valid future From Date and To Date values spanning at least one working day — expected: date fields accept the range and no date-order error appears.
  4. Enter a short neutral comment — expected: Comment accepts the text.
  5. Select Assign — expected: the leave request is submitted successfully.
- **Assertions:**
  - A successful leave-assignment confirmation is shown.
  - The assigned leave appears in the applicable leave records or balance view.
- **Edge cases considered:** Employee autocomplete may require exact suggestion selection; leave balance is not assumed to be a fixed number.

### Scenario 2.2 — Required fields cannot be omitted
- **Priority:** P0
- **Tags:** @critical @regression
- **Preconditions:** The Assign Leave page is open and all form fields are empty.
- **Steps:**
  1. Select Assign without entering any values — expected: required-field validation appears for Employee Name, Leave Type, From Date, and To Date.
  2. Complete only Employee Name and select Assign — expected: remaining required-field messages remain for Leave Type, From Date, and To Date.
  3. Complete Leave Type and From Date but omit To Date — expected: To Date remains required and no assignment is created.
- **Assertions:**
  - No leave record is created.
  - Each omitted required field has an accessible required validation message.
- **Edge cases considered:** Validation is tested at initial submit and incrementally as fields are supplied.

### Scenario 2.3 — Unknown or unresolved employee name
- **Priority:** P1
- **Tags:** @regression
- **Preconditions:** The Assign Leave page is open.
- **Steps:**
  1. Enter an intentionally nonexistent employee name in Employee Name — expected: no valid employee suggestion is selected.
  2. Select Assign after completing Leave Type and valid dates — expected: the form rejects the invalid employee and no assignment is created.
- **Assertions:**
  - An invalid-employee or required-selection message is visible.
  - The employee field retains or clearly identifies the unresolved input.
- **Edge cases considered:** Partial names, nonexistent names, and pressing Assign before choosing an autocomplete result.

### Scenario 2.4 — Leave type is mandatory
- **Priority:** P1
- **Tags:** @regression
- **Preconditions:** The Assign Leave page is open; a valid employee and date range are available.
- **Steps:**
  1. Enter valid employee and date values — expected: those fields are accepted.
  2. Leave Leave Type unselected and select Assign — expected: Leave Type validation is shown and submission stops.
- **Assertions:**
  - Leave Type is identified as required.
  - No leave record or balance change occurs.
- **Edge cases considered:** Leave type remains unselected even if another field was selected.

### Scenario 2.5 — Reject an end date before the start date
- **Priority:** P0
- **Tags:** @critical @regression
- **Preconditions:** The Assign Leave page is open; a valid employee and leave type are selected.
- **Steps:**
  1. Enter a valid future From Date — expected: the start date is accepted.
  2. Enter a To Date earlier than the From Date — expected: date-range validation is displayed.
  3. Select Assign — expected: submission is blocked and no leave request is created.
- **Assertions:**
  - The form does not navigate to success.
  - A date-range error is visible and the invalid range is not retained as a successful assignment.
- **Edge cases considered:** Reversed date ranges and same-day-versus-reversed validation behavior.

### Scenario 2.6 — Assign leave for a valid single day
- **Priority:** P1
- **Tags:** @regression
- **Preconditions:** The Assign Leave page is open; a valid employee and an entitled leave type with balance exist.
- **Steps:**
  1. Select valid employee and leave type values — expected: the selections are accepted.
  2. Enter the same future date in From Date and To Date — expected: the form identifies a valid one-day duration.
  3. Complete any relevant partial-day fields if shown — expected: duration fields reflect the selected date.
  4. Select Assign — expected: the one-day leave request is submitted.
- **Assertions:**
  - A success confirmation is shown.
  - The duration/leave record reflects one working day or the selected partial-day duration.
- **Edge cases considered:** Full day, half day, and whether the date falls on a configured working or non-working day.

### Scenario 2.7 — Insufficient leave balance
- **Priority:** P0
- **Tags:** @critical @regression
- **Preconditions:** The Assign Leave page is open and an employee/leave type combination with insufficient or no balance is known.
- **Steps:**
  1. Select the employee and leave type with insufficient balance — expected: the available balance is displayed or determinable.
  2. Enter a date range that exceeds the known balance — expected: the form may warn or calculate an excess duration.
  3. Select Assign — expected: submission is blocked or requires the application’s supported confirmation path.
- **Assertions:**
  - No leave record is created if the application prohibits negative balance.
  - The insufficient-balance warning is visible and names the relevant balance/duration limitation.
- **Edge cases considered:** Exact balance, balance of zero, and balance lower than the requested number of days.

### Scenario 2.8 — Partial-day selection follows duration rules
- **Priority:** P1
- **Tags:** @regression
- **Preconditions:** The Assign Leave page is open; valid employee and leave type are selected; the selected date range contains at least one day.
- **Steps:**
  1. Change Partial Days or Duration controls to `Half Day` when available — expected: the form exposes the corresponding time/half-day selection.
  2. Select a valid half-day option and assign leave — expected: the request is submitted with a partial duration.
  3. Repeat with `None` or `All Days` when available — expected: the request duration returns to normal full-day behavior.
- **Assertions:**
  - The duration summary or leave record reflects full-day versus half-day duration.
  - The selected partial-day value remains in the submitted leave details.
- **Edge cases considered:** Partial days for a single date, date ranges, unsupported partial-day combinations, and field visibility changes after date selection.

### Scenario 2.9 — Validate comments and optional text
- **Priority:** P2
- **Tags:** @regression
- **Preconditions:** The Assign Leave page is open with valid employee, leave type, and date values.
- **Steps:**
  1. Leave Comment empty and submit — expected: assignment succeeds because Comment is optional.
  2. Repeat with a comment at or near the field’s accepted character limit — expected: the text is accepted or a clear limit validation appears.
  3. Repeat with text beyond the displayed/known limit — expected: submission is blocked or the field enforces truncation consistently.
- **Assertions:**
  - Optional-empty-comment behavior is confirmed.
  - Long-input validation or the stored comment matches the application limit.
- **Edge cases considered:** Maximum length, whitespace-only comments, punctuation, HTML-like text, and special characters.

### Scenario 2.10 — Cancel an in-progress leave assignment
- **Priority:** P2
- **Tags:** @regression
- **Preconditions:** The Assign Leave page is open and several form fields have been populated.
- **Steps:**
  1. Populate Employee Name, Leave Type, dates, and Comment — expected: values remain in the form.
  2. Select Cancel — expected: navigation returns to the Leave module or prior Leave page without submitting.
- **Assertions:**
  - No leave record or balance change occurs.
  - The assign form is closed or reset appropriately.
- **Edge cases considered:** Cancel after partial entry and after a validation error.

### Scenario 2.11 — Prevent duplicate leave submission
- **Priority:** P1
- **Tags:** @critical @regression
- **Preconditions:** The Assign Leave page is open with one valid, balanced leave request.
- **Steps:**
  1. Complete all required fields and select Assign — expected: the request is submitted once.
  2. Repeat the Assign action rapidly if the button remains enabled — expected: the application prevents a second request or visibly disables the action.
- **Assertions:**
  - Only one leave record is created.
  - The employee balance changes for one assignment, not duplicate assignments.
- **Edge cases considered:** Double-click, repeated Enter key submission, and rapid repeated button activation.

## Not covered (and why)
- Login negative credentials and password-reset flows are excluded because they belong to the login test area; this plan verifies only the prerequisite login needed for Leave testing.
- Approval, rejection, cancellation, and editing of an already assigned leave are excluded because they belong to other Leave submodules.
- Payroll, reporting, and multi-role authorization matrix scenarios are excluded unless a separate role or permission flow is in scope.
- Real employee names and fixed balances are excluded because the public demo is shared and data is reset or modified by other users.
- Destructive actions that delete employees, entitlement records, or leave configuration are not included.
