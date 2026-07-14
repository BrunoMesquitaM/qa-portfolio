package playground;

import org.testng.annotations.Test;

public class FluxoE2ECompletoTest extends BaseTest {

    @Test
    public void devePreencherCadastroNoFluxoE2E() {
        scrollToSection("section-e2e");
        byTestId("step-register").click();
        byTestId("e2e-register-name").sendKeys("Usuário Teste");
        byTestId("e2e-register-email").sendKeys("usuario@teste.com");
        byTestId("e2e-register-password").sendKeys("Senha@123");
        byTestId("e2e-register-confirm").sendKeys("Senha@123");
        byTestId("e2e-register-terms").click();
        byTestId("e2e-register-submit").click();
        sleep(1000);
        waitVisible("current-step");
    }

    @Test
    public void devePreencherLoginNoFluxoE2E() {
        scrollToSection("section-e2e");
        byTestId("step-register").click();
        byTestId("e2e-register-name").sendKeys("Usuário Teste");
        byTestId("e2e-register-email").sendKeys("usuario@teste.com");
        byTestId("e2e-register-password").sendKeys("Senha@123");
        byTestId("e2e-register-confirm").sendKeys("Senha@123");
        byTestId("e2e-register-terms").click();
        byTestId("e2e-register-submit").click();
        sleep(1000);
        byTestId("login-email").sendKeys("usuario@teste.com");
        byTestId("login-password").sendKeys("Senha@123");
        byTestId("login-button").click();
        sleep(1000);
        waitVisible("current-step");
    }

    @Test
    public void deveResetarFluxoE2E() {
        scrollToSection("section-e2e");
        byTestId("reset-e2e").click();
        sleep(500);
        waitVisible("current-step");
    }
}
