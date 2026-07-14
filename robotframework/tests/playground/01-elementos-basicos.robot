*** Settings ***
Resource    00-resource.resource
Test Setup    Open Playground Page
Test Teardown    Close Playground Page

*** Test Cases ***
Deve Realizar Clique Simples
    Scroll To Section    section-elementos-basicos
    Click Element    css=[data-testid="click-button"]
    Wait Until Element Is Visible    css=[data-testid="click-button"]

Deve Realizar Duplo Clique
    Scroll To Section    section-elementos-basicos
    Double Click Element    css=[data-testid="double-click-button"]
    Wait Until Element Is Visible    css=[data-testid="double-click-button"]

Deve Digitar No Campo De Texto
    Scroll To Section    section-elementos-basicos
    Input Text    css=[data-testid="text-input"]    Teste
    Wait Until Element Is Visible    css=[data-testid="char-counter"]
    Wait Until Element Is Visible    css=[data-testid="text-output"]

Deve Selecionar Dropdown
    Scroll To Section    section-elementos-basicos
    Click Element    css=[data-testid="select-input"]
    Wait Until Element Is Visible    css=[data-testid="select-input"]

Deve Mover Slider
    Scroll To Section    section-elementos-basicos
    Input Text    css=[data-testid="range-input"]    75
    Wait Until Element Is Visible    css=[data-testid="range-input"]

Deve Alternar Switch
    Scroll To Section    section-elementos-basicos
    Click Element    css=[data-testid="toggle-switch"]
    Wait Until Element Is Visible    css=[data-testid="toggle-switch"]
