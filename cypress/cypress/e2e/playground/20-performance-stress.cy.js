describe('20 - Performance & Stress - Formulário', () => {
  beforeEach(() => {
    cy.visit('https://playground-for-qa.vercel.app/playground')
  })

  it('deve ajustar configurações de concorrência', () => {
    cy.get('[data-testid="section-performance"]').scrollIntoView()
    cy.wait(500)
    cy.get('[data-testid="concurrency-range"]').invoke('val', 15)
    cy.get('[data-testid="concurrency-range"]').trigger('input', { force: true })
    cy.get('[data-testid="concurrency-value"]').should('be.visible')
  })

  it('deve ajustar taxa de erro', () => {
    cy.get('[data-testid="section-performance"]').scrollIntoView()
    cy.wait(500)
    cy.get('[data-testid="error-rate-range"]').invoke('val', 30)
    cy.get('[data-testid="error-rate-range"]').trigger('input', { force: true })
    cy.get('[data-testid="error-rate-value"]').should('be.visible')
  })

  it('deve ativar throttling e cache', () => {
    cy.get('[data-testid="section-performance"]').scrollIntoView()
    cy.wait(500)
    cy.get('[data-testid="toggle-throttle"]').click()
    cy.get('[data-testid="toggle-throttle"]').should('be.visible')
    cy.get('[data-testid="toggle-cache"]').click()
    cy.get('[data-testid="toggle-cache"]').should('be.visible')
  })
})