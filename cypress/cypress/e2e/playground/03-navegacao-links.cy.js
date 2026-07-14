describe('3 - Navegacao e Links', () => {
  beforeEach(() => {
    cy.visit('https://playground-for-qa.vercel.app/playground')
  })

  it('deve navegar entre paginas', () => {
    cy.get('[data-testid="section-navegacao-links"]').scrollIntoView()
    cy.wait(500)
    cy.get('[data-testid="link-about"]').click()
    cy.get('[data-testid="current-page"]').should('contain', 'Sobre')
    cy.get('[data-testid="link-contact"]').click()
    cy.get('[data-testid="current-page"]').should('contain', 'Contato')
    cy.get('[data-testid="button-back"]').click()
    cy.get('[data-testid="current-page"]').should('contain', 'Sobre')
    cy.get('[data-testid="button-forward"]').click()
    cy.get('[data-testid="current-page"]').should('contain', 'Contato')
  })
})
