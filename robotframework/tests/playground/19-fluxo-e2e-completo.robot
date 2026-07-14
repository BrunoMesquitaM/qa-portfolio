*** Settings ***
Resource    00-resource.resource
Test Setup    Open Playground Page
Test Teardown    Close Playground Page

*** Test Cases ***
Deve Preencher Cadastro No Fluxo E2E
    Scroll To Section    section-e2e
    Click Element    css=[data-testid="step-register"]
    Input Text    css=[data-testid="e2e-register-name"]    Usuário Teste
    Input Text    css=[data-testid="e2e-register-email"]    usuario@teste.com
    Input Text    css=[data-testid="e2e-register-password"]    Senha@123
    Input Text    css=[data-testid="e2e-register-confirm"]    Senha@123
    Click Element    css=[data-testid="e2e-register-terms"]
    Click Element    css=[data-testid="e2e-register-submit"]
    Sleep    1s
    Wait Until Element Is Visible    css=[data-testid="current-step"]

Deve Preencher Login No Fluxo E2E
    Scroll To Section    section-e2e
    Click Element    css=[data-testid="step-register"]
    Input Text    css=[data-testid="e2e-register-name"]    Usuário Teste
    Input Text    css=[data-testid="e2e-register-email"]    usuario@teste.com
    Input Text    css=[data-testid="e2e-register-password"]    Senha@123
    Input Text    css=[data-testid="e2e-register-confirm"]    Senha@123
    Click Element    css=[data-testid="e2e-register-terms"]
    Click Element    css=[data-testid="e2e-register-submit"]
    Sleep    1s
    Input Text    css=[data-testid="login-email"]    usuario@teste.com
    Input Text    css=[data-testid="login-password"]    Senha@123
    Click Element    css=[data-testid="login-button"]
    Sleep    1s
    Wait Until Element Is Visible    css=[data-testid="current-step"]

Deve Resetar Fluxo E2E
    Scroll To Section    section-e2e
    Click Element    css=[data-testid="reset-e2e"]
    Sleep    500ms
    Wait Until Element Is Visible    css=[data-testid="current-step"]
