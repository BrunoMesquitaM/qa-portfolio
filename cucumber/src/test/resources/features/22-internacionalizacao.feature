# language: pt
Funcionalidade: Internacionalizacao (i18n)
  Como usuario do playground
  Quero testar pluralizacao, formatacao monetaria e alternancia de locale
  Para validar recursos de internacionalizacao

  Cenario: Preencher campo de notificacoes com pluralizacao
    Dado que estou na secao "i18n"
    Quando digito "5" no campo "notifications-input"
    Entao o elemento "pluralized-notifications" deve estar visivel

  Cenario: Preencher valor monetario com separador brasileiro
    Dado que estou na secao "i18n"
    Quando digito "5678,90" no campo "amount-input"
    Entao o elemento "amount-parsed" deve estar visivel

  Cenario: Alterar locale
    Dado que estou na secao "i18n"
    Quando clico no elemento "toggle-locale"
    Entao o elemento "current-locale" deve estar visivel
