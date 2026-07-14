# language: pt
Funcionalidade: Checkboxes e Radios
  Como usuario do playground
  Quero selecionar checkboxes e radios
  Para validar elementos de selecao multipla e unica

  Cenario: Selecionar todos os checkboxes
    Dado que estou na secao "checkboxes-radios"
    Quando clico no elemento "checkbox-select-all"
    Entao o elemento "checkbox-count" deve estar visivel

  Cenario: Selecionar radio button
    Dado que estou na secao "checkboxes-radios"
    Quando seleciono o radio "radio-radio1"
    Entao o elemento "radio-radio1" deve estar visivel
