*** Settings ***
Resource    00-resource.resource
Test Setup    Open Playground Page
Test Teardown    Close Playground Page

*** Test Cases ***
Deve Ajustar Configuracoes De Concorrencia
    Scroll To Section    section-performance
    Input Text    css=[data-testid="concurrency-range"]    15
    Wait Until Element Is Visible    css=[data-testid="concurrency-value"]

Deve Ajustar Taxa De Erro
    Scroll To Section    section-performance
    Input Text    css=[data-testid="error-rate-range"]    30
    Wait Until Element Is Visible    css=[data-testid="error-rate-value"]

Deve Ativar Throttling E Cache
    Scroll To Section    section-performance
    Click Element    css=[data-testid="toggle-throttle"]
    Wait Until Element Is Visible    css=[data-testid="toggle-throttle"]
    Click Element    css=[data-testid="toggle-cache"]
    Wait Until Element Is Visible    css=[data-testid="toggle-cache"]
