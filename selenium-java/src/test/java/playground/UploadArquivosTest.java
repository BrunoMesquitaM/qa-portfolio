package playground;

import org.testng.annotations.Test;

import java.nio.file.Paths;

public class UploadArquivosTest extends BaseTest {

    @Test
    public void deveFazerUploadDeArquivo() {
        scrollToSection("section-upload-arquivos");
        sleep(1000);
        String path = Paths.get("src/test/java/playground/UploadArquivosTest.java").toAbsolutePath().toString();
        byTestId("file-input").sendKeys(path);
        sleep(2000);
        waitVisible("dropzone");
    }
}
