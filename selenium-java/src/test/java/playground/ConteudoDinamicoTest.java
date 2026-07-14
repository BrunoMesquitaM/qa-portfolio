package playground;

import org.testng.annotations.Test;

public class ConteudoDinamicoTest extends BaseTest {

    @Test
    public void deveCarregarItensEReceberAtualizacoes() {
        scrollToSection("section-conteudo-dinamico");
        byTestId("load-more-manual").click();
        sleep(500);
        waitVisible("items-count");
        sleep(3000);
        waitVisible("updates-count");
    }
}
