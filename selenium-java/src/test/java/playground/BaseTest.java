package playground;

import io.github.bonigarcia.wdm.WebDriverManager;
import org.openqa.selenium.By;
import org.openqa.selenium.JavascriptExecutor;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.chrome.ChromeOptions;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;
import org.testng.annotations.AfterMethod;
import org.testng.annotations.BeforeMethod;

import java.time.Duration;

public class BaseTest {
    protected WebDriver driver;
    protected WebDriverWait wait;
    protected JavascriptExecutor js;

    protected static final String BASE_URL = "https://playground-for-qa.vercel.app/playground";

    @BeforeMethod
    public void setUp() {
        WebDriverManager.chromedriver().setup();
        ChromeOptions options = new ChromeOptions();
        options.addArguments("--window-size=1920,1080");
        options.addArguments("--headless");
        driver = new ChromeDriver(options);
        wait = new WebDriverWait(driver, Duration.ofSeconds(30));
        js = (JavascriptExecutor) driver;
        driver.get(BASE_URL);
    }

    protected void scrollToSection(String section) {
        WebElement el = driver.findElement(By.cssSelector("[data-testid=\"" + section + "\"]"));
        js.executeScript("arguments[0].scrollIntoView({behavior: 'instant', block: 'center'});", el);
        sleep(500);
    }

    protected WebElement byTestId(String testId) {
        return driver.findElement(By.cssSelector("[data-testid=\"" + testId + "\"]"));
    }

    protected void waitVisible(String testId) {
        wait.until(ExpectedConditions.visibilityOfElementLocated(By.cssSelector("[data-testid=\"" + testId + "\"]")));
    }

    protected void waitAttached(String testId) {
        wait.until(ExpectedConditions.presenceOfElementLocated(By.cssSelector("[data-testid=\"" + testId + "\"]")));
    }

    protected void sleep(long ms) {
        try { Thread.sleep(ms); } catch (InterruptedException e) { Thread.currentThread().interrupt(); }
    }

    @AfterMethod
    public void tearDown() {
        if (driver != null) driver.quit();
    }
}
