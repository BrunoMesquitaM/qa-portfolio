# language: pt
Funcionalidade: GraphQL e WebSockets
  Como usuario do playground
  Quero executar consultas GraphQL e iniciar subscriptions
  Para validar interaccoes com GraphQL e WebSockets

  Cenario: Executar query GraphQL com token
    Dado que estou na secao "graphql"
    Quando clico no elemento "tab-query"
    E digito "valid-token-123" no campo "graphql-token"
    E clico no elemento "execute-query"
    Entao o elemento "tab-query" deve estar visivel

  Cenario: Iniciar subscription GraphQL
    Dado que estou na secao "graphql"
    Quando clico no elemento "tab-subscription"
    Entao o elemento "tab-subscription" deve estar visivel
