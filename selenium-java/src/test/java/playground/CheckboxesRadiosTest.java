package playground;

import org.testng.annotations.Test;

public class CheckboxesRadiosTest extends BaseTest {

    @Test
    public void deveSelecionarCheckboxes() {
        scrollToSection("section-checkboxes-radios");
        byTestId("checkbox-select-all").click();
        waitVisible("checkbox-count");
    }

    @Test
    public void deveSelecionarRadio() {
        scrollToSection("section-checkboxes-radios");
        byTestId("radio-radio1").click();
        waitVisible("radio-radio1");
    }
}
