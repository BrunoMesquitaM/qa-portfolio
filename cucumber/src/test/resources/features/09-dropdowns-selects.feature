# language: pt
Funcionalidade: Dropdowns e Selects
  Como usuario do playground
  Quero interagir com dropdowns customizados e menus
  Para validar componentes de selecao

  Cenario: Selecionar no dropdown customizado
    Dado que estou na secao "dropdowns-selects"
    Quando clico no elemento "select-input"
    Entao o elemento "select-input" deve estar visivel

  Cenario: Abrir dropdown menu
    Dado que estou na secao "dropdowns-selects"
    Quando clico no elemento "dropdown-trigger"
    Entao o elemento "dropdown-trigger" deve estar visivel
