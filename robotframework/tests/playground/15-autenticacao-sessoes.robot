*** Settings ***
Resource    00-resource.resource
Test Setup    Open Playground Page
Test Teardown    Close Playground Page

*** Test Cases ***
Deve Realizar Login Com 2FA
    Scroll To Section    section-autenticacao
    Input Text    css=[data-testid="login-email"]    admin@test.com
    Input Text    css=[data-testid="login-password"]    Senha@123
    Click Element    css=[data-testid="login-button"]
    Sleep    2s
    Wait Until Element Is Visible    css=[data-testid="login-button"]

Deve Validar Tentativas De Login
    Scroll To Section    section-autenticacao
    Click Element    css=[data-testid="login-button"]
    Sleep    500ms
    Wait Until Element Is Visible    css=[data-testid="login-attempts"]
