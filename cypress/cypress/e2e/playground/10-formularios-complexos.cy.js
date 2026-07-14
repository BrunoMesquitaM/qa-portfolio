describe('10 - Formulários Complexos - Campos de Formulário', () => {
  beforeEach(() => {
    cy.visit('https://playground-for-qa.vercel.app/playground')
  })

  it('deve preencher com máscara e campo dependente', () => {
    cy.get('[data-testid="section-formularios-complexos"]').scrollIntoView()
    cy.wait(500)
    cy.get('[data-testid="input-phone"]').clear().type('11999998888')
    cy.get('[data-testid="input-phone"]').should('have.value', '(11) 99999-8888')
    
    cy.get('[data-testid="toggle-dependent"]').click()
    cy.wait(500)
    cy.get('[data-testid="input-number"]').should('be.visible').clear().type('12345')
    cy.get('[data-testid="input-number"]').should('have.value', '12345')
    
    cy.get('[data-testid="submit-complex-form"]').click()
    cy.wait(1000)
    cy.get('[data-testid="text-output"]').should('exist')
  })
})