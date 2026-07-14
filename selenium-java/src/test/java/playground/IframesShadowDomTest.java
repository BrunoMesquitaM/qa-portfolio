package playground;

import org.openqa.selenium.By;
import org.testng.annotations.Test;

public class IframesShadowDomTest extends BaseTest {

    @Test
    public void deveNavegarEntreContextos() {
        scrollToSection("section-iframes");
        sleep(500);
        driver.findElement(By.xpath("//*[text()=\"Alternar para Iframe 1\"]")).click();
        sleep(500);
        waitVisible("current-context");
        driver.findElement(By.xpath("//*[text()=\"Alternar para Iframe 2\"]")).click();
        sleep(500);
        waitVisible("current-context");
        driver.findElement(By.xpath("//*[text()=\"Alternar para Shadow DOM\"]")).click();
        sleep(500);
        waitVisible("current-context");
        driver.findElement(By.xpath("//*[text()=\"Retornar ao Contexto Principal\"]")).click();
        sleep(500);
        waitVisible("current-context");
    }
}
