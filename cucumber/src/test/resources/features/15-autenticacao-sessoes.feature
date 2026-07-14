# language: pt
Funcionalidade: Autenticacao e Sessoes
  Como usuario do playground
  Quero testar fluxos de login com 2FA e tentativas de acesso
  Para validar mecanismos de autenticacao

  Cenario: Realizar login com 2FA
    Dado que estou na secao "autenticacao"
    Quando digito "admin@test.com" no campo "login-email"
    E digito "Senha@123" no campo "login-password"
    E clico no elemento "login-button"
    Entao o elemento "login-button" deve estar visivel

  Cenario: Validar tentativas de login sem preenchimento
    Dado que estou na secao "autenticacao"
    Quando clico no elemento "login-button"
    Entao o elemento "login-attempts" deve estar visivel
