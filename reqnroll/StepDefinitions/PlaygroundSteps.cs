using OpenQA.Selenium;
using OpenQA.Selenium.Support.UI;
using Reqnroll;

[Binding]
public class PlaygroundSteps
{
    private IWebDriver Driver => Hooks.Driver;

    private WebDriverWait GetWait() => new(Driver, TimeSpan.FromSeconds(30));

    private IJavaScriptExecutor Js => (IJavaScriptExecutor)Driver;

    private By ByTestId(string testId) => By.CssSelector($"[data-testid=\"{testId}\"]");

    private void ScrollToSection(string section)
    {
        Js.ExecuteScript(
            $"document.querySelector('[data-testid=\"{section}\"]').scrollIntoView({{behavior: 'instant', block: 'center'}})");
        Thread.Sleep(500);
    }

    private void ClickWithFallback(string testId)
    {
        var by = ByTestId(testId);
        var el = GetWait().Until<IWebElement?>(d =>
        {
            var e = d.FindElement(by);
            return e.Displayed && e.Enabled ? e : null;
        })!;
        try
        {
            el.Click();
        }
        catch (ElementClickInterceptedException)
        {
            Js.ExecuteScript("arguments[0].click()", el);
        }
        HandlePossibleAlert();
    }

    private void HandlePossibleAlert()
    {
        try
        {
            Driver.SwitchTo().Alert().Accept();
        }
        catch (NoAlertPresentException)
        {
        }
    }

    [Given("que estou na pagina inicial do playground")]
    public void EstouNaPaginaInicial()
    {
        Driver.Navigate().GoToUrl(Hooks.BaseUrl);
    }

    [Given("que estou na secao {string}")]
    public void EstouNaSecao(string section)
    {
        ScrollToSection($"section-{section}");
    }

    [When("clico no elemento {string}")]
    public void ClicoNoElemento(string testId)
    {
        ClickWithFallback(testId);
    }

    [When("clico duas vezes no elemento {string}")]
    public void ClicoDuasVezes(string testId)
    {
        var by = ByTestId(testId);
        var el = GetWait().Until<IWebElement?>(d =>
        {
            var e = d.FindElement(by);
            return e.Displayed && e.Enabled ? e : null;
        })!;
        Js.ExecuteScript("arguments[0].dispatchEvent(new MouseEvent('dblclick', {bubbles: true}))", el);
    }

    [When("digito {string} no campo {string}")]
    public void DigitoNoCampo(string text, string testId)
    {
        var by = ByTestId(testId);
        var el = GetWait().Until(d => d.FindElement(by));
        el.Clear();
        el.SendKeys(text);
    }

    [When("envio o valor {string} para o campo {string}")]
    public void EnvioValorParaCampo(string value, string testId)
    {
        var by = ByTestId(testId);
        var el = GetWait().Until(d => d.FindElement(by));
        el.Clear();
        el.SendKeys(value);
    }

    [When("marco o checkbox {string}")]
    public void MarcoCheckbox(string testId)
    {
        var el = Driver.FindElement(ByTestId(testId));
        if (!el.Selected)
            Js.ExecuteScript("arguments[0].click()", el);
    }

    [When("seleciono o radio {string}")]
    public void SelecionoRadio(string testId)
    {
        ClickWithFallback(testId);
    }

    [When("limpo o campo {string}")]
    public void LimpoCampo(string testId)
    {
        Driver.FindElement(ByTestId(testId)).Clear();
    }

    [When("aguardo {int} segundos")]
    public void AguardoSegundos(int seconds)
    {
        Thread.Sleep(seconds * 1000);
    }

    [When("faço upload do arquivo {string} para {string}")]
    public void FacoUploadDoArquivo(string filePath, string testId)
    {
        Driver.FindElement(ByTestId(testId)).SendKeys(filePath);
    }

    [When("submeto o formulario")]
    public void SubmetoFormulario()
    {
        var by = By.CssSelector("[data-testid=\"submit-button\"]");
        var el = GetWait().Until<IWebElement?>(d =>
        {
            var e = d.FindElement(by);
            return e.Displayed && e.Enabled ? e : null;
        })!;
        Js.ExecuteScript("arguments[0].click()", el);
        Thread.Sleep(500);
    }

    [When("submeto o formulario complexo")]
    public void SubmetoFormularioComplexo()
    {
        var by = By.CssSelector("[data-testid=\"submit-complex-form\"]");
        var el = GetWait().Until<IWebElement?>(d =>
        {
            var e = d.FindElement(by);
            return e.Displayed && e.Enabled ? e : null;
        })!;
        Js.ExecuteScript("arguments[0].click()", el);
        Thread.Sleep(500);
    }

    [Then("o elemento {string} deve estar visivel")]
    public void ElementoDeveEstarVisivel(string testId)
    {
        var by = ByTestId(testId);
        GetWait().Until<IWebElement?>(d =>
        {
            var e = d.FindElement(by);
            return e.Displayed ? e : null;
        });
    }

    [Then("o elemento {string} deve estar presente no DOM")]
    public void ElementoDeveEstarPresente(string testId)
    {
        var by = ByTestId(testId);
        GetWait().Until(d => d.FindElement(by));
    }

    [Then("devo ver o texto {string} no elemento {string}")]
    public void DevoVerTextoNoElemento(string text, string testId)
    {
        var by = ByTestId(testId);
        GetWait().Until(d =>
        {
            var e = d.FindElement(by);
            return e.Text.Contains(text) ? e : null;
        });
    }

    [When("clico no elemento com texto {string}")]
    public void ClicoNoElementoComTexto(string text)
    {
        var by = By.XPath($"//*[text()=\"{text}\"]");
        var el = GetWait().Until<IWebElement?>(d =>
        {
            var e = d.FindElement(by);
            return e.Displayed && e.Enabled ? e : null;
        })!;
        try
        {
            el.Click();
        }
        catch (ElementClickInterceptedException)
        {
            Js.ExecuteScript("arguments[0].click()", el);
        }
    }

    [When("altero o toggle {string}")]
    public void AlteroToggle(string testId)
    {
        ClickWithFallback(testId);
    }

    [When("seleciono {string} no dropdown de parcelas")]
    public void SelecionoNoDropdownParcelas(string text)
    {
        var by = By.CssSelector("[data-testid=\"installments-select\"]");
        var dropdown = GetWait().Until<IWebElement?>(d =>
        {
            var e = d.FindElement(by);
            return e.Displayed && e.Enabled ? e : null;
        })!;
        Js.ExecuteScript("arguments[0].click()", dropdown);
        Thread.Sleep(500);
        var optBy = By.XPath($"//*[contains(normalize-space(), \"{text}\")]");
        var option = GetWait().Until<IWebElement?>(d =>
        {
            var e = d.FindElement(optBy);
            return e.Displayed && e.Enabled ? e : null;
        })!;
        Js.ExecuteScript("arguments[0].click()", option);
    }

    [When("pressiono Enter no campo {string}")]
    public void PressionoEnter(string testId)
    {
        var el = Driver.FindElement(ByTestId(testId));
        el.SendKeys(Keys.Enter);
        HandlePossibleAlert();
    }
}
