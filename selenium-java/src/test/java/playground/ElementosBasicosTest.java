package playground;

import org.testng.annotations.Test;

public class ElementosBasicosTest extends BaseTest {

    @Test
    public void deveRealizarCliqueSimples() {
        scrollToSection("section-elementos-basicos");
        byTestId("click-button").click();
        waitVisible("click-button");
    }

    @Test
    public void deveRealizarDuploClique() {
        scrollToSection("section-elementos-basicos");
        byTestId("double-click-button").click();
        waitVisible("double-click-button");
    }

    @Test
    public void deveDigitarNoCampoDeTexto() {
        scrollToSection("section-elementos-basicos");
        byTestId("text-input").sendKeys("Teste");
        waitVisible("char-counter");
        waitVisible("text-output");
    }

    @Test
    public void deveSelecionarDropdown() {
        scrollToSection("section-elementos-basicos");
        byTestId("select-input").click();
        waitVisible("select-input");
    }

    @Test
    public void deveMoverSlider() {
        scrollToSection("section-elementos-basicos");
        WebElement slider = byTestId("range-input");
        slider.clear();
        slider.sendKeys("75");
        waitVisible("range-input");
    }

    @Test
    public void deveAlternarSwitch() {
        scrollToSection("section-elementos-basicos");
        byTestId("toggle-switch").click();
        waitVisible("toggle-switch");
    }
}
