package pages;

import base.basePage;
import io.appium.java_client.android.AndroidDriver;
import org.openqa.selenium.By;
import io.appium.java_client.AppiumBy;

public class CheckoutPage extends basePage {
    private final By proceed =
            AppiumBy.accessibilityId("Proceed To Checkout button");
    private final By toPayment =
            AppiumBy.accessibilityId("To Payment button");

    private final By cardNumber =
            AppiumBy.accessibilityId("Card Number* input field");
    private final By expiry =
            AppiumBy.accessibilityId("Expiration Date* input field");
    private final By securityCode =
            AppiumBy.accessibilityId("Security Code* input field");
    private final By review =
            AppiumBy.accessibilityId("Review Order button");

    private final By cardError =
            AppiumBy.accessibilityId("Card Number*-error-message");
    private final By expiryError =
            AppiumBy.accessibilityId("Expiration Date*-error-message");
    private final By securityError =
            AppiumBy.accessibilityId("Security Code*-error-message");

    public CheckoutPage(AndroidDriver driver) {
        super(driver);
    }

    public void continueToPayment() {
        click(proceed);
        click(toPayment);
    }

    public void submitEmptyCardDetails() {
        visible(cardNumber).clear();
        visible(expiry).clear();
        visible(securityCode).clear();
        click(review);
    }

    public boolean hasPaymentValidation() {
        return isVisible(cardError)
                || isVisible(expiryError)
                || isVisible(securityError);
    }
}
