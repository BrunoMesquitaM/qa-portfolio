# language: pt
Funcionalidade: Elementos Basicos
  Como usuario do playground
  Quero interagir com botoes, campos de texto e controles basicos
  Para validar o funcionamento dos elementos fundamentais

  Cenario: Clicar em botao simples
    Dado que estou na secao "elementos-basicos"
    Quando clico no elemento "click-button"
    Entao o elemento "click-button" deve estar visivel

  Cenario: Duplo clique em botao
    Dado que estou na secao "elementos-basicos"
    Quando clico duas vezes no elemento "double-click-button"
    Entao o elemento "double-click-button" deve estar visivel

  Cenario: Digitar texto em campo de entrada
    Dado que estou na secao "elementos-basicos"
    Quando digito "Teste Cypress" no campo "text-input"
    Entao o elemento "text-output" deve estar visivel

  Cenario: Selecionar opcao no dropdown nativo
    Dado que estou na secao "elementos-basicos"
    Quando clico no elemento "select-input"
    Entao o elemento "select-input" deve estar visivel

  Cenario: Mover slider
    Dado que estou na secao "elementos-basicos"
    Quando envio o valor "75" para o campo "range-input"
    Entao o elemento "range-input" deve estar visivel

  Cenario: Alternar switch
    Dado que estou na secao "elementos-basicos"
    Quando clico no elemento "toggle-switch"
    Entao o elemento "toggle-switch" deve estar visivel
