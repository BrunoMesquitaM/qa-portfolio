# language: pt
Funcionalidade: Waits e Sincronizacao
  Como usuario do playground
  Quero lidar com elementos que mudam ao longo do tempo
  Para validar estrategias de espera

  Cenario: Clicar no countdown
    Dado que estou na secao "waits-sincronizacao"
    Quando clico no elemento "start-countdown"
    Entao o elemento "start-countdown" deve estar visivel

  Cenario: Alternar visibilidade de elemento
    Dado que estou na secao "waits-sincronizacao"
    Quando clico no elemento "toggle-visibility"
    Entao o elemento "toggle-visibility" deve estar visivel

  Cenario: Carregar dados lentos
    Dado que estou na secao "waits-sincronizacao"
    Quando clico no elemento "slow-load-button"
    Entao o elemento "slow-load-button" deve estar visivel
