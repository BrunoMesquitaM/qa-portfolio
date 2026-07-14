describe('8 - Upload de Arquivos', () => {
  beforeEach(() => {
    cy.visit('https://playground-for-qa.vercel.app/playground')
  })

  it('deve fazer upload de arquivo', () => {
    cy.get('[data-testid="section-upload-arquivos"]').scrollIntoView()
    cy.wait(1000)
    cy.get('[data-testid="file-input"]').selectFile('cypress/e2e/playground/08-upload-arquivos.cy.js', { force: true })
    cy.wait(2000)
    cy.get('[data-testid="dropzone"]').should('be.visible')
  })
})