*** Settings ***
Resource    00-resource.resource
Test Setup    Open Playground Page
Test Teardown    Close Playground Page

*** Test Cases ***
Deve Mover Tarefas Entre Colunas
    Scroll To Section    section-drag-drop
    Drag And Drop    css=[data-testid="kanban-item-1"]    css=[data-testid="kanban-column-todo"]
    Sleep    500ms
    Wait Until Element Is Visible    css=[data-testid="kanban-column-todo"]

Deve Resetar Board
    Scroll To Section    section-drag-drop
    Click Element    css=[data-testid="reset-board"]
    Sleep    500ms
    Wait Until Element Is Visible    css=[data-testid="kanban-column-backlog"]
