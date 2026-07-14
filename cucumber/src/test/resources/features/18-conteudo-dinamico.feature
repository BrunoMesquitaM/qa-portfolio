# language: pt
Funcionalidade: Conteudo Dinamico
  Como usuario do playground
  Quero carregar mais itens e receber atualizacoes em tempo real
  Para validar conteudo que muda dinamicamente

  Cenario: Carregar mais itens e receber atualizacoes
    Dado que estou na secao "conteudo-dinamico"
    Quando clico no elemento "load-more-manual"
    Entao o elemento "items-count" deve estar visivel
    E o elemento "updates-count" deve estar visivel
