package playground;

import org.openqa.selenium.By;
import org.testng.annotations.Test;

public class FluxoPagamentosTest extends BaseTest {

    @Test
    public void devePreencherDadosDoCartao() {
        scrollToSection("section-pagamentos");
        byTestId("payment-credit").click();
        byTestId("card-number").sendKeys("4242424242424242");
        byTestId("card-expiry").sendKeys("12/28");
        byTestId("card-cvv").sendKeys("123");
        byTestId("installments-select").click();
        driver.findElement(By.xpath("//*[text()=\"3x de R$ 333.33\"]")).click();
        waitVisible("installments-select");
    }

    @Test
    public void deveAplicarCupom() {
        scrollToSection("section-pagamentos");
        byTestId("payment-credit").click();
        byTestId("coupon-input").sendKeys("DESCONTO10");
        byTestId("apply-coupon").click();
        waitVisible("final-total");
    }

    @Test
    public void deveRealizarPagamento() {
        scrollToSection("section-pagamentos");
        byTestId("payment-credit").click();
        byTestId("card-number").sendKeys("4242424242424242");
        byTestId("card-expiry").sendKeys("12/28");
        byTestId("card-cvv").sendKeys("123");
        byTestId("pay-button").click();
        sleep(1000);
        waitVisible("final-total");
    }
}
