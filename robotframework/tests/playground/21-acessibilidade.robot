*** Settings ***
Resource    00-resource.resource
Test Setup    Open Playground Page
Test Teardown    Close Playground Page

*** Test Cases ***
Deve Navegar Via Teclado E Usar ARIA
    Scroll To Section    section-acessibilidade
    Click Element    css=[data-testid="aria-button-1"]
    Sleep    500ms
    Wait Until Element Is Visible    css=[data-testid="aria-live-region"]
    Click Element    css=[data-testid="focusable-div"]
    Sleep    500ms
    Wait Until Element Is Visible    css=[data-testid="focusable-div"]
