*** Settings ***
Resource    00-resource.resource
Test Setup    Open Playground Page
Test Teardown    Close Playground Page

*** Test Cases ***
Deve Preencher E Enviar Formulario
    Scroll To Section    section-formularios-simples
    Input Text    css=[data-testid="input-name"]    Joao Silva
    Input Text    css=[data-testid="input-email"]    joao@exemplo.com
    Input Text    css=[data-testid="input-password"]    Senha@123
    Input Text    css=[data-testid="input-confirm-password"]    Senha@123
    Click Element    css=[data-testid="checkbox-terms"]
    Click Element    css=[data-testid="submit-button"]
    Sleep    1s
    Wait Until Page Contains Element    css=[data-testid="text-output"]

Deve Limpar Formulario
    Scroll To Section    section-formularios-simples
    Input Text    css=[data-testid="input-name"]    Teste
    Click Element    css=[data-testid="clear-button"]
    Sleep    500ms
    Wait Until Page Contains Element    css=[data-testid="input-name"]
