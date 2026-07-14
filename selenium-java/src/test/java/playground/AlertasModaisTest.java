package playground;

import org.testng.annotations.Test;

public class AlertasModaisTest extends BaseTest {

    @Test
    public void deveClicarNoAlert() {
        scrollToSection("section-alertas-modais");
        byTestId("button-alert").click();
        waitVisible("button-alert");
    }

    @Test
    public void deveClicarNoConfirm() {
        scrollToSection("section-alertas-modais");
        byTestId("button-confirm").click();
        waitVisible("button-confirm");
    }

    @Test
    public void deveAbrirModal() {
        scrollToSection("section-alertas-modais");
        byTestId("button-modal").click();
        waitVisible("button-modal");
    }
}
