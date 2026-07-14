*** Settings ***
Resource    00-resource.resource
Test Setup    Open Playground Page
Test Teardown    Close Playground Page

*** Test Cases ***
Deve Fazer Upload De Arquivo
    Scroll To Section    section-upload-arquivos
    Sleep    1s
    Choose File    css=[data-testid="file-input"]    ${CURDIR}${/}07-tabelas-dinamicas.robot
    Sleep    2s
    Wait Until Element Is Visible    css=[data-testid="dropzone"]
