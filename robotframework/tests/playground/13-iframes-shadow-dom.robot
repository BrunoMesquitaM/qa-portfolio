*** Settings ***
Resource    00-resource.resource
Test Setup    Open Playground Page
Test Teardown    Close Playground Page

*** Test Cases ***
Deve Navegar Entre Contextos
    Scroll To Section    section-iframes
    Click Element    xpath=//*[text()="Alternar para Iframe 1"]
    Sleep    500ms
    Wait Until Element Is Visible    css=[data-testid="current-context"]
    Click Element    xpath=//*[text()="Alternar para Iframe 2"]
    Sleep    500ms
    Wait Until Element Is Visible    css=[data-testid="current-context"]
    Click Element    xpath=//*[text()="Alternar para Shadow DOM"]
    Sleep    500ms
    Wait Until Element Is Visible    css=[data-testid="current-context"]
    Click Element    xpath=//*[text()="Retornar ao Contexto Principal"]
    Sleep    500ms
    Wait Until Element Is Visible    css=[data-testid="current-context"]
