describe('18 - Conteúdo Dinâmico', () => {
  beforeEach(() => {
    cy.visit('https://playground-for-qa.vercel.app/playground')
  })

  it('deve carregar itens e receber atualizações', () => {
    cy.get('[data-testid="section-conteudo-dinamico"]').scrollIntoView()
    cy.wait(500)
    cy.get('[data-testid="load-more-manual"]').click()
    cy.wait(500)
    cy.get('[data-testid="items-count"]').should('be.visible')
    cy.wait(3000)
    cy.get('[data-testid="updates-count"]').should('be.visible')
  })
})
