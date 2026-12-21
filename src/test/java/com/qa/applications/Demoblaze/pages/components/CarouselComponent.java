package com.qa.applications.Demoblaze.pages.components;

import com.qa.applications.Demoblaze.base.BasePage;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;

public class CarouselComponent extends BasePage {

    // Define the locators of carousel component
    private static final By activeSlideImage = By.cssSelector("#carouselExampleIndicators .carousel-item.active img");
    private static final By carouselCtrNext = By.cssSelector("#carouselExampleIndicators a.carousel-control-next");
    private static final By carouselCtrPrev = By.cssSelector("#carouselExampleIndicators a.carousel-control-prev");

    public CarouselComponent(WebDriver driver) {
        super(driver);
    }

    // Define the methods of the component
    public String getActiveSlideImageSrc() {
        return attribute(activeSlideImage, "src");
    }

    public String getActiveSlideImageAlt() {
        return attribute(activeSlideImage, "alt");
    }

    public void clickOnCarouselNext() {
        click(carouselCtrNext);
    }

    public void clickCarouselPrev() {
        click(carouselCtrPrev);
    }
}
