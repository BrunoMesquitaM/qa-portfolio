*** Settings ***
Resource    00-resource.resource
Test Setup    Open Playground Page
Test Teardown    Close Playground Page

*** Test Cases ***
Deve Selecionar No Dropdown Customizado
    Scroll To Section    section-dropdowns-selects
    Click Element    css=[data-testid="select-input"]
    Wait Until Element Is Visible    css=[data-testid="select-input"]

Deve Selecionar No Dropdown Menu
    Scroll To Section    section-dropdowns-selects
    Click Element    css=[data-testid="dropdown-trigger"]
    Wait Until Element Is Visible    css=[data-testid="dropdown-trigger"]
