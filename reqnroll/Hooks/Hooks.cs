using OpenQA.Selenium;
using OpenQA.Selenium.Chrome;
using Reqnroll;
using WebDriverManager;
using WebDriverManager.DriverConfigs.Impl;

[Binding]
public static class Hooks
{
    private static IWebDriver _driver = null!;

    public const string BaseUrl = "https://playground-for-qa.vercel.app/playground";

    public static IWebDriver Driver => _driver;

    [BeforeTestRun]
    public static void BeforeTestRun()
    {
        new DriverManager().SetUpDriver(new ChromeConfig());
        var options = new ChromeOptions();
        options.AddArgument("--headless=new");
        options.AddArgument("--window-size=1920,1080");
        options.AddArgument("--no-sandbox");
        options.AddArgument("--disable-dev-shm-usage");
        _driver = new ChromeDriver(options);
    }

    [AfterTestRun]
    public static void AfterTestRun()
    {
        _driver?.Quit();
    }

    [BeforeScenario]
    public static void BeforeScenario()
    {
        _driver.Navigate().GoToUrl(BaseUrl);
    }
}
