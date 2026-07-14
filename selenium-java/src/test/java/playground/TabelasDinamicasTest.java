package playground;

import org.testng.annotations.Test;

public class TabelasDinamicasTest extends BaseTest {

    @Test
    public void deveInteragirComTabela() {
        scrollToSection("section-tabelas-dinamicas");
        byTestId("table-search").sendKeys("João");
        sleep(500);
        waitVisible("cell-name-1");
        byTestId("edit-1").click();
        waitVisible("edit-1");
    }
}
