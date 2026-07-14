package playground;

import org.testng.annotations.Test;

public class WaitsSincronizacaoTest extends BaseTest {

    @Test
    public void deveClicarNoCountdown() {
        scrollToSection("section-waits-sincronizacao");
        byTestId("start-countdown").click();
        waitVisible("start-countdown");
    }

    @Test
    public void deveAlternarVisibilidade() {
        scrollToSection("section-waits-sincronizacao");
        byTestId("toggle-visibility").click();
        waitVisible("toggle-visibility");
    }

    @Test
    public void deveCarregarDados() {
        scrollToSection("section-waits-sincronizacao");
        byTestId("slow-load-button").click();
        waitVisible("slow-load-button");
    }
}
