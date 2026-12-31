# Appium Mobile Automation

## Overview
Android mobile automation for the Sauce Labs My Demo App using Java, Appium 2, Selenium and TestNG.

## Prerequisites
- Java 17 or later
- Maven
- Appium 2
- UiAutomator2 driver
- Android emulator
- Android SDK and ADB

## Application
The Android application APK is available in the `apk/` directory.

**Test credentials:**
- Email: `bob@example.com`
- Password: `10203040`

## Setup

Start the Appium server:

```bash
appium
```

Confirm the Android emulator is connected:

```bash
adb devices
```

Install the UiAutomator2 driver if it is not already installed:

```bash
appium driver install uiautomator2
```

## Run Tests

From the project root:

```bash
mvn -f appium/pom.xml test
```

## Configuration Overrides

```bash
mvn -f appium/pom.xml test \
  -Dappium.url=http://127.0.0.1:4723 \
  -Dudid=emulator-5554
```

## Test Coverage

1. Valid login opens the products screen.
2. Invalid password displays an error.
3. Empty payment card details are rejected during checkout.

## Design

- Page Object Model (POM).
- Shared BasePage and BaseTest classes.
- Explicit waits for element interactions.
- Accessibility ID locators where available.
- No `Thread.sleep()` usage.

## Test Execution Result

Latest execution:
- Tests run: 3
- Passed: 3
- Failed: 0
- Errors: 0
- Skipped: 0

Result: BUILD SUCCESS

