# language: pt
Funcionalidade: Fluxo de Pagamentos
  Como usuario do playground
  Quero preencher dados de cartao, aplicar cupom e realizar pagamento
  Para validar um fluxo completo de checkout

  Cenario: Preencher dados do cartao de credito
    Dado que estou na secao "pagamentos"
    Quando clico no elemento "payment-credit"
    E digito "4242424242424242" no campo "card-number"
    E digito "12/28" no campo "card-expiry"
    E digito "123" no campo "card-cvv"
    E seleciono "3x de R$ 333.33" no dropdown de parcelas
    Entao o elemento "installments-select" deve estar visivel

  Cenario: Aplicar cupom de desconto
    Dado que estou na secao "pagamentos"
    Quando clico no elemento "payment-credit"
    E digito "DESCONTO10" no campo "coupon-input"
    E clico no elemento "apply-coupon"
    Entao o elemento "final-total" deve estar visivel

  Cenario: Realizar pagamento completo
    Dado que estou na secao "pagamentos"
    Quando clico no elemento "payment-credit"
    E digito "4242424242424242" no campo "card-number"
    E digito "12/28" no campo "card-expiry"
    E digito "123" no campo "card-cvv"
    E clico no elemento "pay-button"
    Entao o elemento "final-total" deve estar visivel
