# ParaBank QA Assessment

## Project Overview

This repository contains the practical work completed for a QA Engineer technical assessment. It covers business rules analysis, API testing, mobile and web automation, security testing, defect reporting, database testing and performance testing.

**Application under test:** [ParaBank](https://parabank.parasoft.com/parabank)

**Project type:** QA assessment  
**Automation languages:** JavaScript and Java  
**Testing tools:** Postman, Playwright, Appium, TestNG, Maven and k6  
**Browser:** Chromium  
**Database testing:** Postgresql
**Performance testing:** k6

## 1. Business Rules Analysis

**Status: Substantially completed**

Reviewed the wallet-to-bank transfer requirements and identified business rules, validation requirements, edge cases and potential risks.

The analysis covered:

- Minimum transfer amount of ₦100.
- Maximum transfer amount of ₦1,000,000.
- Daily transfer limits based on KYC tier.
- Transfer fees based on transaction amount.
- Wallet balance and insufficient-funds validation.
- Beneficiary confirmation.
- Four-digit transaction PIN validation.
- Transfer restrictions after repeated incorrect PIN attempts.
- Pending transactions caused by bank timeouts.
- Failed-transfer reversals.
- Prevention of transfers to the user's own account.
- Duplicate transaction and retry handling.

**Outstanding:**
- Finalise and document at least 15 edge cases.
- Document the three highest business risks.
- Complete at least five questions for the Product Owner.
- Complete the required set of transfer test cases.

## 2. API Testing with Postman

**Status: Substantially completed**

Tested the ParaBank REST API using Postman.

**Environment configuration:**
- Base URL: `https://parabank.parasoft.com/parabank`
- Customer ID: `12212`
- Source account used: `54321`
- Destination account used: `12456`

API testing included:
- Customer and account retrieval.
- Account information validation.
- Transfer endpoint testing.
- Positive and negative scenarios.
- Request parameter validation.
- Boundary and invalid input testing.

### Negative test results

| Test ID | Scenario | Expected Result | Actual Result | Status |
|---|---|---|---|---|
| NEG-001 | Zero amount | Reject transfer | Accepted | Fail |
| NEG-002 | Negative amount | Reject transfer | Accepted | Fail |
| NEG-003 | Nonnumeric amount | Reject transfer | Rejected | Pass |
| NEG-004 | Nonexistent account | Reject transfer | Rejected | Pass |
| NEG-005 | Amount exceeding balance | Reject transfer | Accepted | Fail |
| NEG-006 | Missing amount | Reject transfer | Rejected | Pass |

The three failed scenarios require evidence and confirmation of the actual transaction and balance effects before final defect classification.

## 3. Mobile Testing and Automation with Appium

**Status: Completed**

Automated mobile application tests using:
- Appium
- Java
- TestNG
- Maven
- Android emulator/device

Application package: `com.saucelabs.mydemoapp.rn`

Implemented Page Object Model (POM) test organisation.

### Automated scenarios

| Test | Scenario | Result |
|---|---|---|
| 1 | Valid login | Passed |
| 2 | Invalid password | Passed |
| 3 | Empty payment card details rejected at checkout | Passed |

**Execution result:** Three tests passed. Maven reported `BUILD SUCCESS`.

### Run instructions

Start the Appium server:

```bash
appium
```

Launch the application:

```bash
adb shell monkey -p com.saucelabs.mydemoapp.rn 1
```

Run the Maven tests from the Appium project directory:

```bash
mvn test
```

## 4. Web Automation with Playwright

**Status: Implemented; final full-suite verification outstanding**

Implemented browser automation using:
- Playwright
- JavaScript
- Chromium
- Page Object Model

### Implemented scenarios

| Test ID | Scenario | Latest known result |
|---|---|---|
| PW-001 | Register a new customer successfully | Passed in earlier run |
| PW-002 | Login with incorrect password displays error | Passed in earlier run |
| PW-003 | Open Savings account successfully | Passed |
| PW-004 | Transfer funds and verify updated balances | Passed |

Four automated tests have passed across the recorded runs. The complete suite should be rerun before submission to verify all four together.

### Project files

- `playwright.config.js`
- `tests/parabank.spec.js`
- `tests/pages/LoginPage.js`
- `tests/pages/RegisterPage.js`
- `tests/pages/AccountsPage.js`

### Run instructions

Install dependencies if necessary:

```bash
npm install
```

Run the complete test suite:

```bash
npx playwright test --config=playwright.config.js
```

Open the HTML report:

```bash
npx playwright show-report
```

**Outstanding:**
- Rerun all four tests together.
- Capture a screenshot of the HTML report.
- Include the screenshot in the submission evidence.

## 5. Security Testing

**Status: Partially completed**

Security and failure scenarios are being investigated.

Scenarios identified for testing include:

1. Login with an invalid password.
2. Login with empty credentials.
3. Attempt to access protected pages without authentication.
4. Repeated failed login attempts.
5. Check API responses for exposure of sensitive information.
6. Manipulate API parameters and test unauthorised requests.

An unauthenticated request to the protected account endpoint returned:

```http
HTTP/2 401
```

Response:

```json
{
  "message": "User login required",
  "status": 401
}
```

This indicates that authentication is required for the endpoint.

An observation was also identified: demo username and password information is displayed on the login page. This should be documented as an observation rather than automatically classified as a security vulnerability, since the credentials appear to be intentionally supplied for demo access.

**Outstanding:**
- Execute and document at least six security/failure scenarios.
- Record actual results and evidence.
- Clearly distinguish observations from confirmed vulnerabilities.

## 6. Bug Reporting

**Status: Draft findings identified; final reports and evidence outstanding**

Three negative API scenarios produced unexpected results:

- Zero transfer amount was accepted.
- Negative transfer amount was accepted.
- Transfer amount exceeding the available balance was accepted.

Two proposed defect reports:

| Bug ID | Defect | Proposed Severity |
|---|---|---|
| BUG-001 | API accepts zero and negative transfer amounts | High |
| BUG-002 | API accepts transfer amounts exceeding available balance | Critical |

These are provisional classifications. Final reports must include reproducible steps, request and response evidence, expected and actual results, and confirmation of the financial impact.

**Outstanding:**
- Produce two complete, evidence-backed bug reports.
- Capture relevant Postman request and response screenshots.
- Verify whether the accepted requests actually changed account balances.
- Confirm severity and priority.

## 7. Database Testing

**Status: Outstanding**

Database testing remains to be completed.

Planned activities:
- Write and execute at least six SQL queries.
- Validate relevant customer and account records.
- Check transaction records and account balances.
- Verify data consistency following transactions.
- Record query results and observations.

**Outstanding:** Complete the SQL queries, capture execution evidence and document findings.

## 8. Performance Testing with k6

**Status: Completed**

Executed a baseline performance test against the authenticated ParaBank account retrieval endpoint:

```text
https://parabank.parasoft.com/parabank/services_proxy/bank/customers/12212/accounts
```

The test used HTTP Basic Authentication and performed read-only account retrieval.

### Test configuration

| Setting | Value |
|---|---|
| Maximum virtual users | 2 |
| Test duration | Approximately 30 seconds |
| Total requests | 31 |
| Response-time threshold | 95th percentile below 3 seconds |
| Failed-request threshold | Below 1% |

### Results

| Metric | Result |
|---|---:|
| Total requests | 31 |
| Failed requests | 0 |
| Request failure rate | 0.00% |
| Average response time | 377.05 ms |
| Median response time | 351.05 ms |
| 90th percentile | 445.43 ms |
| 95th percentile | 556.08 ms |
| Maximum response time | 672.01 ms |
| Throughput | 1.015 requests/second |
| Checks passed | 62/62 |

### Analysis

Both configured thresholds passed.

The endpoint returned successful responses throughout the authenticated test. Its 95th-percentile response time was 556.08 ms, below the configured 3-second threshold.

The test demonstrates successful behaviour under a small baseline load of up to two virtual users. It does not establish the application's capacity under heavy concurrent traffic.

The initial unauthenticated run returned HTTP 401 responses. Authentication was subsequently added and the valid performance test passed.

### Run instructions

```bash
k6 run --summary-export=performance-summary.json performance-test.js
```

### Performance test files

- `performance-test.js`
- `performance-summary.json`

## 9. Documentation and Submission

**Status: In progress**

This README documents the project scope, completed activities, execution instructions, results and remaining work.

### Remaining submission tasks

- [ ] Finalise the transfer test cases.
- [ ] Complete and document at least six security scenarios.
- [ ] Finalise two evidence-backed bug reports.
- [ ] Complete database testing and capture SQL results.



## Important Notes and Limitations

- ParaBank is a publicly accessible demonstration application. Its data may be shared and mutable.
- Account balances changed during testing. Avoid treating the demo's current balances as stable test fixtures.
- The API defects identified during negative testing require reproducible evidence and confirmation of their transaction effects.
- The k6 test used only two virtual users and should be described as a baseline test, not a stress test.
- No CI/CD implementation is included in this assessment scope.
- Only tests actually executed and verified should be reported as passed.

## Final Assessment Status

The main automation work and baseline performance test have been implemented. Remaining priorities are database testing, security test execution and final defect evidence.