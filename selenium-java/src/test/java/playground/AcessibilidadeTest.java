package playground;

import org.testng.annotations.Test;

public class AcessibilidadeTest extends BaseTest {

    @Test
    public void deveNavegarViaTecladoEUsarARIA() {
        scrollToSection("section-acessibilidade");
        byTestId("aria-button-1").click();
        sleep(500);
        waitVisible("aria-live-region");
        byTestId("focusable-div").click();
        sleep(500);
        waitVisible("focusable-div");
    }
}
