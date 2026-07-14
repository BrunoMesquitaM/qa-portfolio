describe('21 - Acessibilidade (A11y)', () => {
  beforeEach(() => {
    cy.visit('https://playground-for-qa.vercel.app/playground')
  })

  it('deve navegar via teclado e usar ARIA', () => {
    cy.get('[data-testid="section-acessibilidade"]').scrollIntoView()
    cy.wait(500)
    cy.get('[data-testid="aria-button-1"]').focus().click()
    cy.wait(500)
    cy.get('[data-testid="aria-live-region"]').should('be.visible')
    cy.get('[data-testid="accessible-input"]').focus()
    cy.get('[data-testid="focusable-div"]').focus().type('{enter}')
    cy.wait(500)
    cy.get('[data-testid="focusable-div"]').should('be.visible')
  })
})
