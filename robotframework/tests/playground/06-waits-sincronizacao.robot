*** Settings ***
Resource    00-resource.resource
Test Setup    Open Playground Page
Test Teardown    Close Playground Page

*** Test Cases ***
Deve Clicar No Countdown
    Scroll To Section    section-waits-sincronizacao
    Click Element    css=[data-testid="start-countdown"]
    Wait Until Element Is Visible    css=[data-testid="start-countdown"]

Deve Alternar Visibilidade
    Scroll To Section    section-waits-sincronizacao
    Click Element    css=[data-testid="toggle-visibility"]
    Wait Until Element Is Visible    css=[data-testid="toggle-visibility"]

Deve Carregar Dados
    Scroll To Section    section-waits-sincronizacao
    Click Element    css=[data-testid="slow-load-button"]
    Wait Until Element Is Visible    css=[data-testid="slow-load-button"]
