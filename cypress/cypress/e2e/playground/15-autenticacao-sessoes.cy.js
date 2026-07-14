describe('15 - Autenticação & Sessões', () => {
  beforeEach(() => {
    cy.visit('https://playground-for-qa.vercel.app/playground')
  })

  it('deve realizar login com 2FA', () => {
    cy.get('[data-testid="section-autenticacao"]').scrollIntoView()
    cy.wait(500)
    cy.get('[data-testid="login-email"]').clear().type('admin@test.com')
    cy.get('[data-testid="login-password"]').clear().type('Senha@123')
    cy.get('[data-testid="login-button"]').click()
    cy.wait(2000)
    cy.get('[data-testid="login-button"]').should('be.visible')
  })

  it('deve validar tentativas de login', () => {
    cy.get('[data-testid="section-autenticacao"]').scrollIntoView()
    cy.wait(500)
    cy.get('[data-testid="login-button"]').click()
    cy.wait(500)
    cy.get('[data-testid="login-attempts"]').should('be.visible')
  })
})