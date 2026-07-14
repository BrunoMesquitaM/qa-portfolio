*** Settings ***
Resource    00-resource.resource
Test Setup    Open Playground Page
Test Teardown    Close Playground Page

*** Test Cases ***
Deve Preencher Dados Do Cartao
    Scroll To Section    section-pagamentos
    Click Element    css=[data-testid="payment-credit"]
    Input Text    css=[data-testid="card-number"]    4242424242424242
    Input Text    css=[data-testid="card-expiry"]    12/28
    Input Text    css=[data-testid="card-cvv"]    123
    Click Element    css=[data-testid="installments-select"]
    Click Element    xpath=//*[text()="3x de R$ 333.33"]
    Wait Until Element Is Visible    css=[data-testid="installments-select"]

Deve Aplicar Cupom
    Scroll To Section    section-pagamentos
    Click Element    css=[data-testid="payment-credit"]
    Input Text    css=[data-testid="coupon-input"]    DESCONTO10
    Click Element    css=[data-testid="apply-coupon"]
    Wait Until Element Is Visible    css=[data-testid="final-total"]

Deve Realizar Pagamento
    Scroll To Section    section-pagamentos
    Click Element    css=[data-testid="payment-credit"]
    Input Text    css=[data-testid="card-number"]    4242424242424242
    Input Text    css=[data-testid="card-expiry"]    12/28
    Input Text    css=[data-testid="card-cvv"]    123
    Click Element    css=[data-testid="pay-button"]
    Sleep    1s
    Wait Until Element Is Visible    css=[data-testid="final-total"]
