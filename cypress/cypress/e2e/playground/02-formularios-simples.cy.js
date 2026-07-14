describe('2 - Formularios Simples', () => {
  beforeEach(() => {
    cy.visit('https://playground-for-qa.vercel.app/playground')
  })

  it('deve preencher e enviar formulario', () => {
    cy.get('[data-testid="section-formularios-simples"]').scrollIntoView()
    cy.wait(500)
    cy.get('[data-testid="input-name"]').clear().type('Joao Silva')
    cy.get('[data-testid="input-email"]').clear().type('joao@exemplo.com')
    cy.get('[data-testid="input-password"]').clear().type('Senha@123')
    cy.get('[data-testid="input-confirm-password"]').clear().type('Senha@123')
    cy.get('[data-testid="checkbox-terms"]').check()
    cy.get('[data-testid="submit-button"]').click()
    cy.wait(1000)
    cy.get('[data-testid="text-output"]').should('exist')
  })

  it('deve limpar formulario', () => {
    cy.get('[data-testid="section-formularios-simples"]').scrollIntoView()
    cy.wait(500)
    cy.get('[data-testid="input-name"]').clear().type('Teste')
    cy.get('[data-testid="clear-button"]').click()
    cy.wait(500)
    cy.get('[data-testid="input-name"]').should('have.value', '')
  })
})