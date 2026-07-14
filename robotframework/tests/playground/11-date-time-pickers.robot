*** Settings ***
Resource    00-resource.resource
Test Setup    Open Playground Page
Test Teardown    Close Playground Page

*** Test Cases ***
Deve Preencher Data Hora E Range
    Scroll To Section    section-data-pickers
    Input Text    css=[data-testid="input-date"]    2026-05-15
    Input Text    css=[data-testid="input-time"]    14:45
    Input Text    css=[data-testid="input-range-start"]    2026-05-01
    Input Text    css=[data-testid="input-range-end"]    2026-05-31
    Wait Until Element Is Visible    css=[data-testid="input-range-start"]
