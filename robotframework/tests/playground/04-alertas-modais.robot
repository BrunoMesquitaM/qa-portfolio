*** Settings ***
Resource    00-resource.resource
Test Setup    Open Playground Page
Test Teardown    Close Playground Page

*** Test Cases ***
Deve Clicar No Alert
    Scroll To Section    section-alertas-modais
    Click Element    css=[data-testid="button-alert"]
    Wait Until Element Is Visible    css=[data-testid="button-alert"]

Deve Clicar No Confirm
    Scroll To Section    section-alertas-modais
    Click Element    css=[data-testid="button-confirm"]
    Wait Until Element Is Visible    css=[data-testid="button-confirm"]

Deve Abrir Modal
    Scroll To Section    section-alertas-modais
    Click Element    css=[data-testid="button-modal"]
    Wait Until Element Is Visible    css=[data-testid="button-modal"]
