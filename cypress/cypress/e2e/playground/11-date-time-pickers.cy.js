describe('11 - Date & Time Pickers - Campos de Formulário', () => {
  beforeEach(() => {
    cy.visit('https://playground-for-qa.vercel.app/playground')
  })

  it('deve preencher data, hora e range', () => {
    cy.get('[data-testid="section-data-pickers"]').scrollIntoView()
    cy.wait(500)
    
    cy.get('[data-testid="input-date"]').clear()
    cy.get('[data-testid="input-date"]').type('2026-05-15')
    cy.get('[data-testid="input-date"]').should('have.value', '2026-05-15')
     
    cy.get('[data-testid="input-time"]').clear()
    cy.get('[data-testid="input-time"]').type('14:45')
    cy.get('[data-testid="input-time"]').should('have.value', '14:45')
     
    cy.get('[data-testid="input-range-start"]').clear()
    cy.get('[data-testid="input-range-start"]').type('2026-05-01')
    cy.get('[data-testid="input-range-start"]').should('have.value', '2026-05-01')
     
    cy.get('[data-testid="input-range-end"]').clear()
    cy.get('[data-testid="input-range-end"]').type('2026-05-31')
    cy.get('[data-testid="input-range-end"]').should('have.value', '2026-05-31')
     
    cy.get('[data-testid="input-range-start"]').should('be.visible')
  })
})