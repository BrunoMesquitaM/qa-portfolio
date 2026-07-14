*** Settings ***
Resource    00-resource.resource
Test Setup    Open Playground Page
Test Teardown    Close Playground Page

*** Test Cases ***
Deve Preencher E Salvar Dados Compartilhados
    Scroll To Section    section-multiplas-janelas
    Input Text    css=[data-testid="shared-data-input"]    Dados Sync Test
    Click Element    css=[data-testid="update-storage"]
    Wait Until Element Is Visible    css=[data-testid="shared-data-input"]

Deve Preencher E Enviar Mensagem
    Scroll To Section    section-multiplas-janelas
    Input Text    css=[data-testid="broadcast-input"]    Hello World
    Click Element    css=[data-testid="broadcast-button"]
    Wait Until Element Is Visible    css=[data-testid="message-log"]

Deve Limpar Log De Mensagens
    Scroll To Section    section-multiplas-janelas
    Click Element    css=[data-testid="clear-log"]
    Wait Until Page Contains Element    css=[data-testid="message-log"]
