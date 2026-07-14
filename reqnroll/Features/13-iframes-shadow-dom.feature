# language: pt
Funcionalidade: Iframes e Shadow DOM
  Como usuario do playground
  Quero alternar entre contextos de iframes e Shadow DOM
  Para validar navegacao entre contextos isolados

  Cenario: Navegar entre contextos (iframe, Shadow DOM e retorno)
    Dado que estou na secao "iframes"
    Quando clico no elemento com texto "Alternar para Iframe 1"
    Entao o elemento "current-context" deve estar visivel
    Quando clico no elemento com texto "Alternar para Iframe 2"
    Entao o elemento "current-context" deve estar visivel
    Quando clico no elemento com texto "Alternar para Shadow DOM"
    Entao o elemento "current-context" deve estar visivel
    Quando clico no elemento com texto "Retornar ao Contexto Principal"
    Entao o elemento "current-context" deve estar visivel
