package playground;

import org.testng.annotations.Test;

public class MultiWindowTabsTest extends BaseTest {

    @Test
    public void devePreencherESalvarDadosCompartilhados() {
        scrollToSection("section-multiplas-janelas");
        byTestId("shared-data-input").sendKeys("Dados Sync Test");
        byTestId("update-storage").click();
        waitVisible("shared-data-input");
    }

    @Test
    public void devePreencherEEnviarMensagem() {
        scrollToSection("section-multiplas-janelas");
        byTestId("broadcast-input").sendKeys("Hello World");
        byTestId("broadcast-button").click();
        waitVisible("message-log");
    }

    @Test
    public void deveLimparLogDeMensagens() {
        scrollToSection("section-multiplas-janelas");
        byTestId("clear-log").click();
        waitAttached("message-log");
    }
}
