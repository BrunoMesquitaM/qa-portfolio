# language: pt
Funcionalidade: Formularios Complexos
  Como usuario do playground
  Quero preencher formularios com mascara e campos dependentes
  Para validar formularios avancados

  Cenario: Preencher formulario com mascara de telefone e campo dependente
    Dado que estou na secao "formularios-complexos"
    Quando digito "11999998888" no campo "input-phone"
    E altero o toggle "toggle-dependent"
    E digito "12345" no campo "input-number"
    E submeto o formulario complexo
    Entao o elemento "text-output" deve estar presente no DOM
