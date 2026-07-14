# language: pt
Funcionalidade: API REST
  Como usuario do playground
  Quero interagir com a interface REST API
  Para validar operacoes de criacao, consulta e paginacao

  Cenario: Criar usuario via formulario REST
    Dado que estou na secao "api-rest"
    Quando digito "Novo Usuario" no campo "new-user-name"
    E digito "novo@teste.com" no campo "new-user-email"
    E clico no elemento "create-user"
    Entao o elemento "http-status" deve estar visivel

  Cenario: Buscar lista de usuarios
    Dado que estou na secao "api-rest"
    Quando clico no elemento "fetch-users"
    Entao o elemento "http-status" deve estar visivel

  Cenario: Navegar paginacao
    Dado que estou na secao "api-rest"
    Quando clico no elemento "next-page"
    Entao o elemento "prev-page" deve estar visivel
