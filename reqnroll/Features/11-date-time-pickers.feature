# language: pt
Funcionalidade: Date e Time Pickers
  Como usuario do playground
  Quero preencher campos de data, hora e intervalo
  Para validar componentes de data/hora

  Cenario: Preencher data, hora e intervalo
    Dado que estou na secao "data-pickers"
    Quando envio o valor "2026-05-15" para o campo "input-date"
    E envio o valor "14:45" para o campo "input-time"
    E envio o valor "2026-05-01" para o campo "input-range-start"
    E envio o valor "2026-05-31" para o campo "input-range-end"
    Entao o elemento "input-range-start" deve estar visivel
