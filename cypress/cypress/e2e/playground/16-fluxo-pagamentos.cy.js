describe('16 - Fluxo de Pagamentos - Formulário', () => {
  beforeEach(() => {
    cy.visit('https://playground-for-qa.vercel.app/playground')
  })

  it('deve preencher dados do cartão', () => {
    cy.get('[data-testid="section-pagamentos"]').scrollIntoView()
    cy.wait(500)
    cy.get('[data-testid="payment-credit"]').click()
    cy.get('[data-testid="card-number"]').clear().type('4242424242424242')
    cy.get('[data-testid="card-expiry"]').clear().type('12/28')
    cy.get('[data-testid="card-cvv"]').clear().type('123')
    cy.get('[data-testid="installments-select"]').click()
    cy.contains('3x de R$ 333.33').click()
    cy.get('[data-testid="installments-select"]').should('contain', '3x')
  })

  it('deve aplicar cupom', () => {
    cy.get('[data-testid="section-pagamentos"]').scrollIntoView()
    cy.wait(500)
    cy.get('[data-testid="payment-credit"]').click()
    cy.get('[data-testid="coupon-input"]').clear().type('DESCONTO10')
    cy.get('[data-testid="apply-coupon"]').click()
    cy.get('[data-testid="final-total"]').should('be.visible')
  })

  it('deve realizar pagamento', () => {
    cy.get('[data-testid="section-pagamentos"]').scrollIntoView()
    cy.wait(500)
    cy.get('[data-testid="payment-credit"]').click()
    cy.get('[data-testid="card-number"]').type('4242424242424242')
    cy.get('[data-testid="card-expiry"]').type('12/28')
    cy.get('[data-testid="card-cvv"]').type('123')
    cy.get('[data-testid="pay-button"]').click()
    cy.wait(1000)
    cy.get('[data-testid="final-total"]').should('be.visible')
  })
})