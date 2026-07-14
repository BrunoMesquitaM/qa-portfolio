*** Settings ***
Resource    00-resource.resource
Test Setup    Open Playground Page
Test Teardown    Close Playground Page

*** Test Cases ***
Deve Preencher Formulario E Criar Usuario
    Scroll To Section    section-api-rest
    Input Text    css=[data-testid="new-user-name"]    Novo Usuário
    Input Text    css=[data-testid="new-user-email"]    novo@teste.com
    Click Element    css=[data-testid="create-user"]
    Sleep    1s
    Wait Until Element Is Visible    css=[data-testid="http-status"]

Deve Buscar Usuarios
    Scroll To Section    section-api-rest
    Click Element    css=[data-testid="fetch-users"]
    Sleep    1s
    Wait Until Element Is Visible    css=[data-testid="http-status"]

Deve Testar Paginacao
    Scroll To Section    section-api-rest
    Click Element    css=[data-testid="next-page"]
    Sleep    500ms
    Wait Until Element Is Visible    css=[data-testid="prev-page"]
