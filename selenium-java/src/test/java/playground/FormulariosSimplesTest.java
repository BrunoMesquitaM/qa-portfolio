package playground;

import org.testng.annotations.Test;

public class FormulariosSimplesTest extends BaseTest {

    @Test
    public void devePreencherEEnviarFormulario() {
        scrollToSection("section-formularios-simples");
        byTestId("input-name").sendKeys("Joao Silva");
        byTestId("input-email").sendKeys("joao@exemplo.com");
        byTestId("input-password").sendKeys("Senha@123");
        byTestId("input-confirm-password").sendKeys("Senha@123");
        byTestId("checkbox-terms").click();
        byTestId("submit-button").click();
        sleep(1000);
        waitAttached("text-output");
    }

    @Test
    public void deveLimparFormulario() {
        scrollToSection("section-formularios-simples");
        byTestId("input-name").sendKeys("Teste");
        byTestId("clear-button").click();
        sleep(500);
        waitAttached("input-name");
    }
}
