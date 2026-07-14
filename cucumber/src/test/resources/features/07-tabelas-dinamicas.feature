# language: pt
Funcionalidade: Tabelas Dinamicas
  Como usuario do playground
  Quero pesquisar e interagir com tabelas de dados
  Para validar a manipulacao de dados tabulares

  Cenario: Pesquisar e interagir com linha da tabela
    Dado que estou na secao "tabelas-dinamicas"
    Quando digito "Joao" no campo "table-search"
    Entao o elemento "cell-name-1" deve estar visivel
    Quando clico no elemento "edit-1"
    Entao o elemento "edit-1" deve estar visivel
