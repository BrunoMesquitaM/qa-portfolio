package playground;

import org.testng.annotations.Test;

public class DropdownsSelectsTest extends BaseTest {

    @Test
    public void deveSelecionarNoDropdownCustomizado() {
        scrollToSection("section-dropdowns-selects");
        byTestId("select-input").click();
        waitVisible("select-input");
    }

    @Test
    public void deveSelecionarNoDropdownMenu() {
        scrollToSection("section-dropdowns-selects");
        byTestId("dropdown-trigger").click();
        waitVisible("dropdown-trigger");
    }
}
