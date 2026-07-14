package playground;

import org.testng.annotations.Test;

public class FormulariosComplexosTest extends BaseTest {

    @Test
    public void devePreencherComMascaraECampoDependente() {
        scrollToSection("section-formularios-complexos");
        byTestId("input-phone").sendKeys("11999998888");
        sleep(500);
        byTestId("toggle-dependent").click();
        sleep(500);
        waitVisible("input-number");
        byTestId("input-number").sendKeys("12345");
        byTestId("submit-complex-form").click();
        sleep(1000);
        waitAttached("text-output");
    }
}
