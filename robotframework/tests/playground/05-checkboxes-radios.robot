*** Settings ***
Resource    00-resource.resource
Test Setup    Open Playground Page
Test Teardown    Close Playground Page

*** Test Cases ***
Deve Selecionar Checkboxes
    Scroll To Section    section-checkboxes-radios
    Click Element    css=[data-testid="checkbox-select-all"]
    Wait Until Element Is Visible    css=[data-testid="checkbox-count"]

Deve Selecionar Radio
    Scroll To Section    section-checkboxes-radios
    Click Element    css=[data-testid="radio-radio1"]
    Wait Until Element Is Visible    css=[data-testid="radio-radio1"]
