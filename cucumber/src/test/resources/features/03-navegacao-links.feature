# language: pt
Funcionalidade: Navegacao e Links
  Como usuario do playground
  Quero navegar entre paginas internas
  Para validar o roteamento SPA

  Cenario: Navegar entre paginas usando botoes
    Dado que estou na secao "navegacao-links"
    Quando clico no elemento "link-about"
    Entao o elemento "current-page" deve estar visivel
    Quando clico no elemento "button-back"
    Entao o elemento "current-page" deve estar visivel
    Quando clico no elemento "button-forward"
    Entao o elemento "current-page" deve estar visivel
