describe('13 - Iframes & Shadow DOM', () => {
  beforeEach(() => {
    cy.visit('https://playground-for-qa.vercel.app/playground')
  })

  it('deve navegar entre contextos', () => {
    cy.get('[data-testid="section-iframes"]').scrollIntoView()
    cy.wait(500)
    cy.contains('Alternar para Iframe 1').click()
    cy.wait(500)
    cy.get('[data-testid="current-context"]').should('be.visible')
    
    cy.contains('Alternar para Iframe 2').click()
    cy.wait(500)
    cy.get('[data-testid="current-context"]').should('be.visible')
    
    cy.contains('Alternar para Shadow DOM').click()
    cy.wait(500)
    cy.get('[data-testid="current-context"]').should('be.visible')
    
    cy.contains('Retornar ao Contexto Principal').click()
    cy.wait(500)
    cy.get('[data-testid="current-context"]').should('be.visible')
  })
})