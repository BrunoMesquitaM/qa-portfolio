# language: pt
Funcionalidade: Acessibilidade
  Como usuario do playground
  Quero interagir com elementos focaveis e regioes ARIA
  Para validar recursos de acessibilidade

  Cenario: Navegar via teclado e usar regiao ARIA
    Dado que estou na secao "acessibilidade"
    Quando clico no elemento "aria-button-1"
    Entao o elemento "aria-live-region" deve estar visivel
    Quando clico no elemento "focusable-div"
    Entao o elemento "focusable-div" deve estar visivel
