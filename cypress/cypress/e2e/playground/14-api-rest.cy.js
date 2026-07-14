describe('14 - API REST - Formulário de Criação', () => {
  beforeEach(() => {
    cy.visit('https://playground-for-qa.vercel.app/playground')
  })

  it('deve preencher formulário e criar usuário', () => {
    cy.get('[data-testid="section-api-rest"]').scrollIntoView()
    cy.wait(500)
    cy.get('[data-testid="new-user-name"]').clear().type('Novo Usuário')
    cy.get('[data-testid="new-user-email"]').clear().type('novo@teste.com')
    cy.get('[data-testid="create-user"]').click()
    cy.wait(1000)
    cy.get('[data-testid="http-status"]').should('be.visible')
  })

  it('deve buscar usuários', () => {
    cy.get('[data-testid="section-api-rest"]').scrollIntoView()
    cy.wait(500)
    cy.get('[data-testid="fetch-users"]').click()
    cy.wait(1000)
    cy.get('[data-testid="http-status"]').should('be.visible')
  })

  it('deve testar paginação', () => {
    cy.get('[data-testid="section-api-rest"]').scrollIntoView()
    cy.wait(500)
    cy.get('[data-testid="next-page"]').click({ force: true })
    cy.wait(500)
    cy.get('[data-testid="prev-page"]').should('be.visible')
  })
})