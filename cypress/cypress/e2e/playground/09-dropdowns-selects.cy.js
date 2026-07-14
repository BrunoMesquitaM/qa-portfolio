describe('9 - Dropdowns e Selects - Campos de Formulário', () => {
  beforeEach(() => {
    cy.visit('https://playground-for-qa.vercel.app/playground')
  })

  it('deve selecionar no dropdown customizado', () => {
    cy.get('[data-testid="section-dropdowns-selects"]').scrollIntoView()
    cy.wait(500)
    cy.get('[data-testid="select-input"]').eq(0).click()
    cy.wait(500)
    cy.get('[data-testid="select-input"]').eq(0).should('be.visible')
  })

  it('deve selecionar no dropdown menu', () => {
    cy.get('[data-testid="section-dropdowns-selects"]').scrollIntoView()
    cy.wait(500)
    cy.get('[data-testid="dropdown-trigger"]').click()
    cy.wait(500)
    cy.get('[data-testid="dropdown-trigger"]').should('be.visible')
  })
})
