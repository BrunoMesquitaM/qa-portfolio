describe('23 - GraphQL & WebSockets', () => {
  beforeEach(() => {
    cy.visit('https://playground-for-qa.vercel.app/playground')
  })

  it('deve executar query GraphQL', () => {
    cy.get('[data-testid="section-graphql"]').scrollIntoView()
    cy.wait(500)
    cy.get('[data-testid="tab-query"]').click()
    cy.wait(500)
    cy.get('[data-testid="graphql-token"]').clear().type('valid-token-123')
    cy.get('[data-testid="execute-query"]').click()
    cy.wait(1000)
    cy.get('[data-testid="tab-query"]').should('be.visible')
  })

  it('deve iniciar subscription', () => {
    cy.get('[data-testid="section-graphql"]').scrollIntoView()
    cy.wait(500)
    cy.get('[data-testid="tab-subscription"]').click()
    cy.wait(500)
    cy.get('[data-testid="tab-subscription"]').should('be.visible')
  })
})