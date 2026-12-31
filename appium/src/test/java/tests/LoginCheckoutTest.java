
package tests;

import base.baseTest;
import org.testng.Assert;
import org.testng.annotations.Test;
import pages.CheckoutPage;
import pages.LoginPage;
import pages.ProductsPage;

public class LoginCheckoutTest extends baseTest {

    private static final String VALID_EMAIL = "bob@example.com";
    private static final String VALID_PASSWORD = "10203040";

    @Test
    public void validLoginShouldOpenProducts() {
        LoginPage login = new LoginPage(driver);
        login.openLoginScreen();
        login.login(VALID_EMAIL, VALID_PASSWORD);

        ProductsPage products = new ProductsPage(driver);

        Assert.assertTrue(
                products.isDisplayed(),
                "Successful login should display the products screen."
        );
    }

    @Test
    public void invalidPasswordShouldDisplayError() {
        LoginPage login = new LoginPage(driver);
        login.openLoginScreen();
        login.login(VALID_EMAIL, "WrongPassword123");

        Assert.assertTrue(
                login.hasLoginError(),
                "Invalid password should display a login error."
        );
    }

    @Test
    public void emptyCardDetailsShouldBeRejected() {
        LoginPage login = new LoginPage(driver);
        login.openLoginScreen();
        login.login(VALID_EMAIL, VALID_PASSWORD);

        ProductsPage products = new ProductsPage(driver);

        Assert.assertTrue(
                products.isDisplayed(),
                "Products screen should appear after login."
        );

        products.addBackpackToCart();

        CheckoutPage checkout = new CheckoutPage(driver);
        checkout.continueToPayment();
        checkout.submitEmptyCardDetails();

        Assert.assertTrue(
                checkout.hasPaymentValidation(),
                "Empty card details should trigger payment validation."
        );
    }
}
