
package pages;

import base.basePage;
import io.appium.java_client.android.AndroidDriver;
import io.appium.java_client.AppiumBy;
import org.openqa.selenium.By;

public class CheckoutPage extends basePage {

    private final By proceed =
            AppiumBy.accessibilityId("Proceed To Checkout button");

    private final By fullName =
            AppiumBy.accessibilityId("Full Name* input field");
    private final By address =
            AppiumBy.accessibilityId("Address Line 1* input field");
    private final By city =
            AppiumBy.accessibilityId("City* input field");
    private final By zip =
            AppiumBy.accessibilityId("Zip Code* input field");
    private final By country =
            AppiumBy.accessibilityId("Country* input field");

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

        enter(fullName, "Mana Oliver");
        enter(address, "10 Test Street");
        enter(city, "Lagos");
        enter(zip, "100001");
        enter(country, "Nigeria");

        click(toPayment);
        visible(cardNumber);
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
