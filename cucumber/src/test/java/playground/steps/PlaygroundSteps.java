package playground.steps;

import io.cucumber.java.pt.Dado;
import io.cucumber.java.pt.E;
import io.cucumber.java.pt.Entao;
import io.cucumber.java.pt.Quando;
import org.openqa.selenium.*;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;
import java.time.Duration;

import static playground.steps.Hooks.getDriver;

public class PlaygroundSteps {
    private WebDriverWait getWait() {
        return new WebDriverWait(getDriver(), Duration.ofSeconds(30));
    }

    private JavascriptExecutor getJs() {
        return (JavascriptExecutor) getDriver();
    }

    private WebElement byTestId(String testId) {
        return getDriver().findElement(By.cssSelector("[data-testid=\"" + testId + "\"]"));
    }

    private void scrollToSection(String section) {
        getJs().executeScript(
            "document.querySelector('[data-testid=\"" + section + "\"]').scrollIntoView({behavior: 'instant', block: 'center'});"
        );
        sleep(500);
    }

    private void sleep(long ms) {
        try { Thread.sleep(ms); } catch (InterruptedException e) { Thread.currentThread().interrupt(); }
    }

    private void clickWithFallback(String testId) {
        WebElement el = getWait().until(ExpectedConditions.elementToBeClickable(
                By.cssSelector("[data-testid=\"" + testId + "\"]")));
        try {
            el.click();
        } catch (ElementClickInterceptedException e) {
            getJs().executeScript("arguments[0].click()", el);
        }
        handlePossibleAlert();
    }

    private void handlePossibleAlert() {
        try {
            getDriver().switchTo().alert().accept();
        } catch (NoAlertPresentException e) {
            // no alert
        }
    }

    @Dado("que estou na pagina inicial do playground")
    public void estouNaPaginaInicial() {
        getDriver().get(Hooks.BASE_URL);
    }

    @Dado("que estou na secao {string}")
    public void estouNaSecao(String section) {
        scrollToSection("section-" + section);
    }

    @Quando("clico no elemento {string}")
    public void clicoNoElemento(String testId) {
        clickWithFallback(testId);
    }

    @Quando("clico duas vezes no elemento {string}")
    public void clicoDuasVezes(String testId) {
        WebElement el = getWait().until(ExpectedConditions.elementToBeClickable(By.cssSelector("[data-testid=\"" + testId + "\"]")));
        getJs().executeScript("arguments[0].dispatchEvent(new MouseEvent('dblclick', {bubbles: true}))", el);
    }

    @Quando("digito {string} no campo {string}")
    public void digitoNoCampo(String text, String testId) {
        WebElement el = getWait().until(ExpectedConditions.presenceOfElementLocated(By.cssSelector("[data-testid=\"" + testId + "\"]")));
        el.clear();
        el.sendKeys(text);
    }

    @Quando("envio o valor {string} para o campo {string}")
    public void envioValorParaCampo(String value, String testId) {
        WebElement el = getWait().until(ExpectedConditions.presenceOfElementLocated(By.cssSelector("[data-testid=\"" + testId + "\"]")));
        el.clear();
        el.sendKeys(value);
    }

    @Quando("marco o checkbox {string}")
    public void marcoCheckbox(String testId) {
        WebElement el = byTestId(testId);
        if (!el.isSelected()) {
            getJs().executeScript("arguments[0].click()", el);
        }
    }

    @Quando("seleciono o radio {string}")
    public void selecionoRadio(String testId) {
        clickWithFallback(testId);
    }

    @Quando("limpo o campo {string}")
    public void limpoCampo(String testId) {
        WebElement el = byTestId(testId);
        el.clear();
    }

    @Quando("aguardo {int} segundos")
    public void aguardoSegundos(int seconds) {
        sleep(seconds * 1000L);
    }

    @Quando("faço upload do arquivo {string} para {string}")
    public void façoUploadDoArquivo(String filePath, String testId) {
        byTestId(testId).sendKeys(filePath);
    }

    @Quando("submeto o formulario")
    public void submetoFormulario() {
        WebElement el = getWait().until(ExpectedConditions.elementToBeClickable(
                By.cssSelector("[data-testid=\"submit-button\"]")));
        getJs().executeScript("arguments[0].click()", el);
        sleep(500);
    }

    @Quando("submeto o formulario complexo")
    public void submetoFormularioComplexo() {
        WebElement el = getWait().until(ExpectedConditions.elementToBeClickable(
                By.cssSelector("[data-testid=\"submit-complex-form\"]")));
        getJs().executeScript("arguments[0].click()", el);
        sleep(500);
    }

    @Entao("o elemento {string} deve estar visivel")
    public void elementoDeveEstarVisivel(String testId) {
        getWait().until(ExpectedConditions.visibilityOfElementLocated(By.cssSelector("[data-testid=\"" + testId + "\"]")));
    }

    @Entao("o elemento {string} deve estar presente no DOM")
    public void elementoDeveEstarPresente(String testId) {
        getWait().until(ExpectedConditions.presenceOfElementLocated(By.cssSelector("[data-testid=\"" + testId + "\"]")));
    }

    @Entao("devo ver o texto {string} no elemento {string}")
    public void devoVerTextoNoElemento(String text, String testId) {
        getWait().until(ExpectedConditions.textToBePresentInElementLocated(
                By.cssSelector("[data-testid=\"" + testId + "\"]"), text));
    }

    @E("clico no elemento com texto {string}")
    public void clicoNoElementoComTexto(String text) {
        WebElement el = getWait().until(ExpectedConditions.elementToBeClickable(
                By.xpath("//*[text()=\"" + text + "\"]")));
        try {
            el.click();
        } catch (ElementClickInterceptedException e) {
            getJs().executeScript("arguments[0].click()", el);
        }
    }

    @E("altero o toggle {string}")
    public void alteroToggle(String testId) {
        clickWithFallback(testId);
    }

    @E("seleciono {string} no dropdown de parcelas")
    public void selecionoNoDropdownParcelas(String text) {
        WebElement dropdown = getWait().until(ExpectedConditions.elementToBeClickable(
                By.cssSelector("[data-testid=\"installments-select\"]")));
        getJs().executeScript("arguments[0].click()", dropdown);
        sleep(500);
        WebElement option = getWait().until(ExpectedConditions.elementToBeClickable(
                By.xpath("//*[contains(normalize-space(), \"" + text + "\")]")));
        getJs().executeScript("arguments[0].click()", option);
    }

    @E("pressiono Enter no campo {string}")
    public void pressionoEnter(String testId) {
        WebElement el = byTestId(testId);
        el.sendKeys(Keys.ENTER);
        handlePossibleAlert();
    }
}
