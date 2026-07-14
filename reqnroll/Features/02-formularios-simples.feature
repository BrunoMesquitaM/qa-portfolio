# language: pt
Funcionalidade: Formularios Simples
  Como usuario do playground
  Quero preencher e enviar formularios
  Para validar o fluxo basico de cadastro

  Cenario: Preencher e enviar formulario completo
    Dado que estou na secao "formularios-simples"
    Quando digito "Maria Silva" no campo "input-name"
    E digito "maria@teste.com" no campo "input-email"
    E digito "Senha@123" no campo "input-password"
    E digito "Senha@123" no campo "input-confirm-password"
    E marco o checkbox "checkbox-terms"
    E clico no elemento "submit-button"
    Entao o elemento "text-output" deve estar presente no DOM

  Cenario: Limpar formulario preenchido
    Dado que estou na secao "formularios-simples"
    Quando digito "Texto temporario" no campo "input-name"
    E clico no elemento "clear-button"
    Entao o elemento "input-name" deve estar visivel
