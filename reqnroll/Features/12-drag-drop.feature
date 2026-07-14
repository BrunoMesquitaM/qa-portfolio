# language: pt
Funcionalidade: Drag and Drop
  Como usuario do playground
  Quero interagir com o quadro Kanban
  Para validar elementos de arrastar e soltar

  Cenario: Clicar em coluna do Kanban
    Dado que estou na secao "drag-drop"
    Quando clico no elemento "kanban-column-todo"
    Entao o elemento "kanban-column-todo" deve estar visivel

  Cenario: Resetar o quadro Kanban
    Dado que estou na secao "drag-drop"
    Quando clico no elemento "reset-board"
    Entao o elemento "kanban-column-backlog" deve estar visivel
