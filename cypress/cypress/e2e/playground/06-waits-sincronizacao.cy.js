describe('6 - Waits e Sincronizacao', () => {
  beforeEach(() => {
    cy.visit('https://playground-for-qa.vercel.app/playground')
  })

  it('deve clicar no countdown', () => {
    cy.get('[data-testid="section-waits-sincronizacao"]').scrollIntoView()
    cy.wait(500)
    cy.get('[data-testid="start-countdown"]').click()
    cy.wait(500)
    cy.get('[data-testid="start-countdown"]').should('be.visible')
  })

  it('deve alternar visibilidade', () => {
    cy.get('[data-testid="section-waits-sincronizacao"]').scrollIntoView()
    cy.wait(500)
    cy.get('[data-testid="toggle-visibility"]').click()
    cy.wait(500)
    cy.get('[data-testid="toggle-visibility"]').should('be.visible')
  })

  it('deve carregar dados', () => {
    cy.get('[data-testid="section-waits-sincronizacao"]').scrollIntoView()
    cy.wait(500)
    cy.get('[data-testid="slow-load-button"]').click()
    cy.wait(500)
    cy.get('[data-testid="slow-load-button"]').should('be.visible')
  })
})
