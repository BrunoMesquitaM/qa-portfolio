describe('22 - Internacionalização (i18n) - Formulários', () => {
  beforeEach(() => {
    cy.visit('https://playground-for-qa.vercel.app/playground')
  })

  it('deve preencher campo de notificações', () => {
    cy.get('[data-testid="section-i18n"]').scrollIntoView()
    cy.wait(500)
    cy.get('[data-testid="notifications-input"]').clear().type('5')
    cy.wait(500)
    cy.get('[data-testid="pluralized-notifications"]').should('be.visible')
  })

  it('deve preencher valor monetário', () => {
    cy.get('[data-testid="section-i18n"]').scrollIntoView()
    cy.wait(500)
    cy.get('[data-testid="amount-input"]').clear()
    cy.get('[data-testid="amount-input"]').type('5678,90')
    cy.get('[data-testid="amount-parsed"]').should('be.visible')
  })

  it('deve alterar locale e preencher dados', () => {
    cy.get('[data-testid="section-i18n"]').scrollIntoView()
    cy.wait(500)
    cy.get('[data-testid="toggle-locale"]').click()
    cy.wait(500)
    cy.get('[data-testid="current-locale"]').should('be.visible')
  })
})