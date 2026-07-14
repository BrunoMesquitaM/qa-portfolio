describe('7 - Tabelas Dinâmicas', () => {
  beforeEach(() => {
    cy.visit('https://playground-for-qa.vercel.app/playground')
  })

  it('deve interagir com tabela', () => {
    cy.get('[data-testid="section-tabelas-dinamicas"]').scrollIntoView()
    cy.wait(500)
    cy.get('[data-testid="table-search"]').clear().type('João')
    cy.wait(500)
    cy.get('[data-testid="cell-name-1"]').should('be.visible')
    cy.get('[data-testid="edit-1"]').click()
    cy.wait(500)
    cy.get('[data-testid="edit-1"]').should('be.visible')
  })
})
