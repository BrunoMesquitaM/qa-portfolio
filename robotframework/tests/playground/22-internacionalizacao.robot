*** Settings ***
Resource    00-resource.resource
Test Setup    Open Playground Page
Test Teardown    Close Playground Page

*** Test Cases ***
Deve Preencher Campo De Notificacoes
    Scroll To Section    section-i18n
    Input Text    css=[data-testid="notifications-input"]    5
    Sleep    500ms
    Wait Until Element Is Visible    css=[data-testid="pluralized-notifications"]

Deve Preencher Valor Monetario
    Scroll To Section    section-i18n
    Input Text    css=[data-testid="amount-input"]    5678,90
    Wait Until Element Is Visible    css=[data-testid="amount-parsed"]

Deve Alterar Locale E Preencher Dados
    Scroll To Section    section-i18n
    Click Element    css=[data-testid="toggle-locale"]
    Sleep    500ms
    Wait Until Element Is Visible    css=[data-testid="current-locale"]
