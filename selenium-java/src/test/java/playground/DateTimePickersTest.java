package playground;

import org.testng.annotations.Test;

public class DateTimePickersTest extends BaseTest {

    @Test
    public void devePreencherDataHoraERange() {
        scrollToSection("section-data-pickers");
        byTestId("input-date").sendKeys("2026-05-15");
        byTestId("input-time").sendKeys("14:45");
        byTestId("input-range-start").sendKeys("2026-05-01");
        byTestId("input-range-end").sendKeys("2026-05-31");
        waitVisible("input-range-start");
    }
}
