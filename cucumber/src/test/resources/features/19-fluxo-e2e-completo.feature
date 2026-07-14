# language: pt
Funcionalidade: Fluxo E2E Completo
  Como usuario do playground
  Quero executar um fluxo completo de cadastro e login
  Para validar a jornada completa do usuario

  Cenario: Preencher cadastro no fluxo E2E
    Dado que estou na secao "e2e"
    Quando clico no elemento "step-register"
    E digito "Usuario Teste" no campo "e2e-register-name"
    E digito "usuario@teste.com" no campo "e2e-register-email"
    E digito "Senha@123" no campo "e2e-register-password"
    E digito "Senha@123" no campo "e2e-register-confirm"
    E marco o checkbox "e2e-register-terms"
    E clico no elemento "e2e-register-submit"
    Entao o elemento "current-step" deve estar visivel

  Cenario: Realizar login apos cadastro
    Dado que estou na secao "e2e"
    Quando clico no elemento "step-register"
    E digito "Usuario Teste" no campo "e2e-register-name"
    E digito "usuario@teste.com" no campo "e2e-register-email"
    E digito "Senha@123" no campo "e2e-register-password"
    E digito "Senha@123" no campo "e2e-register-confirm"
    E marco o checkbox "e2e-register-terms"
    E clico no elemento "e2e-register-submit"
    E digito "usuario@teste.com" no campo "login-email"
    E digito "Senha@123" no campo "login-password"
    E clico no elemento "login-button"
    Entao o elemento "current-step" deve estar visivel

  Cenario: Resetar fluxo E2E
    Dado que estou na secao "e2e"
    Quando clico no elemento "reset-e2e"
    Entao o elemento "current-step" deve estar visivel
