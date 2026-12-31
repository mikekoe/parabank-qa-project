# Appium Mobile Automation

## Prerequisites
- Java 17 or later
- Maven
- Appium 2
- UiAutomator2 driver
- Android emulator
- Android SDK and ADB

## Start Appium
appium

## Confirm emulator
adb devices

## Run tests
mvn -f appium/pom.xml test

## Configuration overrides
mvn -f appium/pom.xml test \
  -Dappium.url=http://127.0.0.1:4723 \
  -Dudid=emulator-5554

## Test coverage
1. Valid login opens the products screen.
2. Invalid password displays an error.
3. Empty payment card details are rejected during checkout.

## Design
Page Object Model with shared explicit waits.
No Thread.sleep() is used.
