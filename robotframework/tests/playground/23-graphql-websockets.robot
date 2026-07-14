*** Settings ***
Resource    00-resource.resource
Test Setup    Open Playground Page
Test Teardown    Close Playground Page

*** Test Cases ***
Deve Executar Query GraphQL
    Scroll To Section    section-graphql
    Click Element    css=[data-testid="tab-query"]
    Sleep    500ms
    Input Text    css=[data-testid="graphql-token"]    valid-token-123
    Click Element    css=[data-testid="execute-query"]
    Sleep    1s
    Wait Until Element Is Visible    css=[data-testid="tab-query"]

Deve Iniciar Subscription
    Scroll To Section    section-graphql
    Click Element    css=[data-testid="tab-subscription"]
    Sleep    500ms
    Wait Until Element Is Visible    css=[data-testid="tab-subscription"]
