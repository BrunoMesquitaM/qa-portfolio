# language: pt
Funcionalidade: Upload de Arquivos
  Como usuario do playground
  Quero fazer upload de arquivos
  Para validar o componente de file input

  Cenario: Fazer upload de arquivo
    Dado que estou na secao "upload-arquivos"
    Quando faço upload do arquivo "C:\\Users\\Bruno\\Documents\\cypress-playground-cucumber\\pom.xml" para "file-input"
    Entao o elemento "dropzone" deve estar visivel
