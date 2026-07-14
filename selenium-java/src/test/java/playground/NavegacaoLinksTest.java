package playground;

import org.testng.annotations.Test;

public class NavegacaoLinksTest extends BaseTest {

    @Test
    public void deveNavegarEntrePaginas() {
        scrollToSection("section-navegacao-links");
        byTestId("link-about").click();
        waitVisible("current-page");
        byTestId("link-contact").click();
        waitVisible("current-page");
        byTestId("button-back").click();
        waitVisible("current-page");
        byTestId("button-forward").click();
        waitVisible("current-page");
    }
}
