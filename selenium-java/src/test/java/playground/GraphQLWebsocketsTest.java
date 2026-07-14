package playground;

import org.openqa.selenium.By;
import org.testng.annotations.Test;

public class GraphQLWebsocketsTest extends BaseTest {

    @Test
    public void deveExecutarQueryGraphQL() {
        scrollToSection("section-graphql");
        byTestId("tab-query").click();
        sleep(500);
        byTestId("graphql-token").sendKeys("valid-token-123");
        byTestId("execute-query").click();
        sleep(1000);
        waitVisible("tab-query");
    }

    @Test
    public void deveIniciarSubscription() {
        scrollToSection("section-graphql");
        byTestId("tab-subscription").click();
        sleep(500);
        waitVisible("tab-subscription");
    }
}
