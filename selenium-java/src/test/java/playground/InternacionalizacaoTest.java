package playground;

import org.testng.annotations.Test;

public class InternacionalizacaoTest extends BaseTest {

    @Test
    public void devePreencherCampoDeNotificacoes() {
        scrollToSection("section-i18n");
        byTestId("notifications-input").sendKeys("5");
        sleep(500);
        waitVisible("pluralized-notifications");
    }

    @Test
    public void devePreencherValorMonetario() {
        scrollToSection("section-i18n");
        byTestId("amount-input").sendKeys("5678,90");
        waitVisible("amount-parsed");
    }

    @Test
    public void deveAlterarLocaleEPreencherDados() {
        scrollToSection("section-i18n");
        byTestId("toggle-locale").click();
        sleep(500);
        waitVisible("current-locale");
    }
}
