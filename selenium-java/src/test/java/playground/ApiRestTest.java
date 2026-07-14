package playground;

import org.testng.annotations.Test;

public class ApiRestTest extends BaseTest {

    @Test
    public void devePreencherFormularioECriarUsuario() {
        scrollToSection("section-api-rest");
        byTestId("new-user-name").sendKeys("Novo Usuário");
        byTestId("new-user-email").sendKeys("novo@teste.com");
        byTestId("create-user").click();
        sleep(1000);
        waitVisible("http-status");
    }

    @Test
    public void deveBuscarUsuarios() {
        scrollToSection("section-api-rest");
        byTestId("fetch-users").click();
        sleep(1000);
        waitVisible("http-status");
    }

    @Test
    public void deveTestarPaginacao() {
        scrollToSection("section-api-rest");
        byTestId("next-page").click();
        sleep(500);
        waitVisible("prev-page");
    }
}
