describe('17 - Multi-Window & Tabs - Formulários', () => {
  beforeEach(() => {
    cy.visit('https://playground-for-qa.vercel.app/playground')
  })

  it('deve preencher e salvar dados compartilhados', () => {
    cy.get('[data-testid="section-multiplas-janelas"]').scrollIntoView()
    cy.wait(500)
    cy.get('[data-testid="shared-data-input"]').clear().type('Dados Sync Test')
    cy.get('[data-testid="update-storage"]').click()
    cy.get('[data-testid="shared-data-input"]').should('have.value', 'Dados Sync Test')
  })

  it('deve preencher e enviar mensagem', () => {
    cy.get('[data-testid="section-multiplas-janelas"]').scrollIntoView()
    cy.wait(500)
    cy.get('[data-testid="broadcast-input"]').clear().type('Hello World')
    cy.get('[data-testid="broadcast-button"]').click()
    cy.get('[data-testid="message-log"]').should('contain', 'Hello World')
  })

  it('deve limpar log de mensagens', () => {
    cy.get('[data-testid="section-multiplas-janelas"]').scrollIntoView()
    cy.wait(500)
    cy.get('[data-testid="clear-log"]').click()
    cy.get('[data-testid="message-log"]').should('contain', 'Nenhum evento')
  })
})
