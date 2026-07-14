*** Settings ***
Resource    00-resource.resource
Test Setup    Open Playground Page
Test Teardown    Close Playground Page

*** Test Cases ***
Deve Preencher Com Mascara E Campo Dependente
    Scroll To Section    section-formularios-complexos
    Input Text    css=[data-testid="input-phone"]    11999998888
    Sleep    500ms
    Click Element    css=[data-testid="toggle-dependent"]
    Sleep    500ms
    Wait Until Element Is Visible    css=[data-testid="input-number"]
    Input Text    css=[data-testid="input-number"]    12345
    Click Element    css=[data-testid="submit-complex-form"]
    Sleep    1s
    Wait Until Page Contains Element    css=[data-testid="text-output"]
