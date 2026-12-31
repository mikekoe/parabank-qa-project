package pages;

import base.basePage;
import io.appium.java_client.android.AndroidDriver;
import io.appium.java_client.AppiumBy;
import org.openqa.selenium.By;

public class LoginPage extends basePage {

    private final By username =
            AppiumBy.accessibilityId("Username input field");

    private final By password =
            AppiumBy.accessibilityId("Password input field");

    private final By loginButton =
            AppiumBy.accessibilityId("Login button");

    private final By menuButton =
            AppiumBy.accessibilityId("open menu");

    private final By loginMenuItem =
            AppiumBy.accessibilityId("menu item log in");

    private final By loginScreen =
            AppiumBy.accessibilityId("login screen");

    private final By loginError =
            AppiumBy.accessibilityId("generic-error-message");

    public LoginPage(AndroidDriver driver) {
        super(driver);
    }

    public void openLoginScreen() {
        click(menuButton);
        click(loginMenuItem);
        visible(loginScreen);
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