*** Settings ***
Resource    00-resource.resource
Test Setup    Open Playground Page
Test Teardown    Close Playground Page

*** Test Cases ***
Deve Carregar Itens E Receber Atualizacoes
    Scroll To Section    section-conteudo-dinamico
    Click Element    css=[data-testid="load-more-manual"]
    Sleep    500ms
    Wait Until Element Is Visible    css=[data-testid="items-count"]
    Sleep    3s
    Wait Until Element Is Visible    css=[data-testid="updates-count"]
