# language: pt
Funcionalidade: Performance e Stress
  Como usuario do playground
  Quero ajustar configuracoes de concorrencia, erro e throttle
  Para validar componentes de stress test

  Cenario: Ajustar concorrencia
    Dado que estou na secao "performance"
    Quando envio o valor "15" para o campo "concurrency-range"
    Entao o elemento "concurrency-value" deve estar visivel

  Cenario: Ajustar taxa de erro
    Dado que estou na secao "performance"
    Quando envio o valor "30" para o campo "error-rate-range"
    Entao o elemento "error-rate-value" deve estar visivel

  Cenario: Ativar throttling e cache
    Dado que estou na secao "performance"
    Quando clico no elemento "toggle-throttle"
    E clico no elemento "toggle-cache"
    Entao o elemento "toggle-throttle" deve estar visivel
