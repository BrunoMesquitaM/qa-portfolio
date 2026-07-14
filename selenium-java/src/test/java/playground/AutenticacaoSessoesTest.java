package playground;

import org.testng.annotations.Test;

public class AutenticacaoSessoesTest extends BaseTest {

    @Test
    public void deveRealizarLoginCom2FA() {
        scrollToSection("section-autenticacao");
        byTestId("login-email").sendKeys("admin@test.com");
        byTestId("login-password").sendKeys("Senha@123");
        byTestId("login-button").click();
        sleep(2000);
        waitVisible("login-button");
    }

    @Test
    public void deveValidarTentativasDeLogin() {
        scrollToSection("section-autenticacao");
        byTestId("login-button").click();
        sleep(500);
        waitVisible("login-attempts");
    }
}
