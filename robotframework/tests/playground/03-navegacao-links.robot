*** Settings ***
Resource    00-resource.resource
Test Setup    Open Playground Page
Test Teardown    Close Playground Page

*** Test Cases ***
Deve Navegar Entre Paginas
    Scroll To Section    section-navegacao-links
    Click Element    css=[data-testid="link-about"]
    Wait Until Element Is Visible    css=[data-testid="current-page"]
    Click Element    css=[data-testid="link-contact"]
    Wait Until Element Is Visible    css=[data-testid="current-page"]
    Click Element    css=[data-testid="button-back"]
    Wait Until Element Is Visible    css=[data-testid="current-page"]
    Click Element    css=[data-testid="button-forward"]
    Wait Until Element Is Visible    css=[data-testid="current-page"]
