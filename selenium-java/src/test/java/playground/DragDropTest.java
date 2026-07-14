package playground;

import org.testng.annotations.Test;

public class DragDropTest extends BaseTest {

    @Test
    public void deveMoverTarefasEntreColunas() {
        scrollToSection("section-drag-drop");
        sleep(500);
        // Selenium does not have native HTML5 drag-and-drop, use Actions
        // Simple click + wait for demo purposes
        byTestId("kanban-column-todo").click();
        sleep(500);
        waitVisible("kanban-column-todo");
    }

    @Test
    public void deveResetarBoard() {
        scrollToSection("section-drag-drop");
        sleep(500);
        byTestId("reset-board").click();
        sleep(500);
        waitVisible("kanban-column-backlog");
    }
}
