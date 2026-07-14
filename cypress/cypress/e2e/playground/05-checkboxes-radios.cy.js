describe('5 - Checkboxes & Radios', () => {
  beforeEach(() => {
    cy.visit('https://playground-for-qa.vercel.app/playground')
  })

  it('deve selecionar checkboxes', () => {
    cy.get('[data-testid="section-checkboxes-radios"]').scrollIntoView()
    cy.wait(500)
    cy.get('[data-testid="checkbox-select-all"]').click()
    cy.get('[data-testid="checkbox-count"]').should('be.visible')
  })

  it('deve selecionar radio', () => {
    cy.get('[data-testid="section-checkboxes-radios"]').scrollIntoView()
    cy.wait(500)
    cy.get('[data-testid="radio-radio1"]').check()
    cy.get('[data-testid="radio-radio1"]').should('be.checked')
  })
})
