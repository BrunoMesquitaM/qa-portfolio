# language: pt
Funcionalidade: Alertas e Modais
  Como usuario do playground
  Quero interagir com alertas, confirmacoes e modais
  Para validar o tratamento de dialogos

  Cenario: Disparar alerta JS
    Dado que estou na secao "alertas-modais"
    Quando clico no elemento "button-alert"
    Entao o elemento "button-alert" deve estar visivel

  Cenario: Disparar confirmacao
    Dado que estou na secao "alertas-modais"
    Quando clico no elemento "button-confirm"
    Entao o elemento "button-confirm" deve estar visivel

  Cenario: Abrir modal
    Dado que estou na secao "alertas-modais"
    Quando clico no elemento "button-modal"
    Entao o elemento "button-modal" deve estar visivel
