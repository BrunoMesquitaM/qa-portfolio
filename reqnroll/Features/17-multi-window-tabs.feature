# language: pt
Funcionalidade: Multi-window e Tabs
  Como usuario do playground
  Quero testar comunicacao entre janelas e armazenamento compartilhado
  Para validar recursos de multi-tab

  Cenario: Preencher e salvar dados compartilhados
    Dado que estou na secao "multiplas-janelas"
    Quando digito "Dados Sync Test" no campo "shared-data-input"
    E clico no elemento "update-storage"
    Entao o elemento "shared-data-input" deve estar visivel

  Cenario: Enviar mensagem via BroadcastChannel
    Dado que estou na secao "multiplas-janelas"
    Quando digito "Hello World" no campo "broadcast-input"
    E clico no elemento "broadcast-button"
    Entao o elemento "message-log" deve estar visivel

  Cenario: Limpar log de mensagens
    Dado que estou na secao "multiplas-janelas"
    Quando clico no elemento "clear-log"
    Entao o elemento "message-log" deve estar visivel
