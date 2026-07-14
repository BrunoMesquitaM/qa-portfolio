describe('4 - Alertas e Modais', () => {
  beforeEach(() => {
    cy.visit('https://playground-for-qa.vercel.app/playground')
  })

  it('deve clicar no alert', () => {
    cy.get('[data-testid="section-alertas-modais"]').scrollIntoView()
    cy.wait(500)
    cy.get('[data-testid="button-alert"]').click()
    cy.wait(500)
    cy.get('[data-testid="button-alert"]').should('be.visible')
  })

  it('deve clicar no confirm', () => {
    cy.get('[data-testid="section-alertas-modais"]').scrollIntoView()
    cy.wait(500)
    cy.get('[data-testid="button-confirm"]').click()
    cy.wait(500)
    cy.get('[data-testid="button-confirm"]').should('be.visible')
  })

  it('deve abrir modal', () => {
    cy.get('[data-testid="section-alertas-modais"]').scrollIntoView()
    cy.wait(500)
    cy.get('[data-testid="button-modal"]').click()
    cy.wait(500)
    cy.get('[data-testid="button-modal"]').should('be.visible')
  })
})
