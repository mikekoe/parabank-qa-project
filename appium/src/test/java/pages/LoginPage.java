package pages;

import base.basePage;
import io.appium.java_client.android.AndroidDriver;
import org.openqa.selenium.By;
import io.appium.java_client.AppiumBy;

public class LoginPage extends basePage {
    private final By username = AppiumBy.accessibilityId("Username input field");
    private final By password = AppiumBy.accessibilityId("Password input field");
    private final By loginButton = AppiumBy.accessibilityId("Login button");

    private final By loginError = AppiumBy.xpath(
    "//*[@content-desc='generic-error-message']//android.widget.TextView");

    public LoginPage(AndroidDriver driver) {
        super(driver);
    }

    public void login(String user, String pass) {
        enter(username, user);
        enter(password, pass);
        click(loginButton);
    }

    public boolean hasLoginError() {
        return isVisible(loginError);
    }
}
