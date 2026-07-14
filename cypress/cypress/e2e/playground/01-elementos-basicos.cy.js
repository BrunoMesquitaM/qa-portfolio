describe('1 - Elementos Basicos', () => {
  beforeEach(() => {
    cy.visit('https://playground-for-qa.vercel.app/playground')
  })

  it('deve realizar clique simples', () => {
    cy.get('[data-testid="section-elementos-basicos"]').scrollIntoView()
    cy.wait(500)
    cy.get('[data-testid="click-button"]').eq(0).click()
    cy.wait(500)
    cy.get('[data-testid="click-button"]').eq(0).should('be.visible')
  })

  it('deve realizar duplo clique', () => {
    cy.get('[data-testid="section-elementos-basicos"]').scrollIntoView()
    cy.wait(500)
    cy.get('[data-testid="double-click-button"]').eq(0).dblclick()
    cy.wait(500)
    cy.get('[data-testid="double-click-button"]').eq(0).should('be.visible')
  })

  it('deve digitar no campo de texto', () => {
    cy.get('[data-testid="section-elementos-basicos"]').scrollIntoView()
    cy.wait(500)
    cy.get('[data-testid="text-input"]').clear().type('Teste')
    cy.wait(500)
    cy.get('[data-testid="char-counter"]').should('be.visible')
    cy.get('[data-testid="text-output"]').should('be.visible')
  })

  it('deve selecionar dropdown', () => {
    cy.get('[data-testid="section-elementos-basicos"]').scrollIntoView()
    cy.wait(500)
    cy.get('[data-testid="select-input"]').eq(0).click()
    cy.wait(500)
    cy.get('[data-testid="select-input"]').eq(0).should('be.visible')
  })

  it('deve mover slider', () => {
    cy.get('[data-testid="section-elementos-basicos"]').scrollIntoView()
    cy.wait(500)
    cy.get('[data-testid="range-input"]').invoke('val', 75).trigger('input', { force: true })
    cy.wait(500)
    cy.get('[data-testid="range-input"]').should('be.visible')
  })

  it('deve alternar switch', () => {
    cy.get('[data-testid="section-elementos-basicos"]').scrollIntoView()
    cy.wait(500)
    cy.get('[data-testid="toggle-switch"]').eq(0).click()
    cy.wait(500)
    cy.get('[data-testid="toggle-switch"]').eq(0).should('be.visible')
  })
})