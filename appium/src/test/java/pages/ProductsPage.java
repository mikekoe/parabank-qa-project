package pages;

import base.basePage;
import io.appium.java_client.android.AndroidDriver;
import org.openqa.selenium.By;
import io.appium.java_client.AppiumBy;

public class ProductsPage extends basePage {
    private final By productsScreen =
            AppiumBy.accessibilityId("products screen");
    private final By backpack =
            AppiumBy.xpath("//*[@text='Sauce Labs Backpack']");
    private final By addToCart =
            AppiumBy.accessibilityId("Add To Cart button");
    private final By cart =
            AppiumBy.accessibilityId("cart badge");

    public ProductsPage(AndroidDriver driver) {
        super(driver);
    }

    public boolean isDisplayed() {
        return isVisible(productsScreen);
    }

    public void addBackpackToCart() {
        click(backpack);
        click(addToCart);
        click(cart);
    }
}
