package playground;

import org.testng.annotations.Test;

public class PerformanceStressTest extends BaseTest {

    @Test
    public void deveAjustarConfiguracoesDeConcorrencia() {
        scrollToSection("section-performance");
        byTestId("concurrency-range").sendKeys("15");
        waitVisible("concurrency-value");
    }

    @Test
    public void deveAjustarTaxaDeErro() {
        scrollToSection("section-performance");
        byTestId("error-rate-range").sendKeys("30");
        waitVisible("error-rate-value");
    }

    @Test
    public void deveAtivarThrottlingECache() {
        scrollToSection("section-performance");
        byTestId("toggle-throttle").click();
        waitVisible("toggle-throttle");
        byTestId("toggle-cache").click();
        waitVisible("toggle-cache");
    }
}
