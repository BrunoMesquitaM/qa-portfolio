*** Settings ***
Resource    00-resource.resource
Test Setup    Open Playground Page
Test Teardown    Close Playground Page

*** Test Cases ***
Deve Interagir Com Tabela
    Scroll To Section    section-tabelas-dinamicas
    Input Text    css=[data-testid="table-search"]    João
    Sleep    500ms
    Wait Until Element Is Visible    css=[data-testid="cell-name-1"]
    Click Element    css=[data-testid="edit-1"]
    Wait Until Element Is Visible    css=[data-testid="edit-1"]
