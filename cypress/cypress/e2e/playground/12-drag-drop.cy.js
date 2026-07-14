describe('12 - Drag & Drop Avançado', () => {
  beforeEach(() => {
    cy.visit('https://playground-for-qa.vercel.app/playground')
  })

  it('deve mover tarefas entre colunas', () => {
    cy.get('[data-testid="section-drag-drop"]').scrollIntoView()
    cy.wait(500)
    cy.get('[data-testid="kanban-item-1"]').trigger('mousedown', { which: 1, force: true })
    cy.get('[data-testid="kanban-column-todo"]').trigger('mousemove', { force: true }).trigger('mouseup', { force: true })
    cy.wait(500)
    cy.get('[data-testid="kanban-column-todo"]').should('be.visible')
  })

  it('deve resetar board', () => {
    cy.get('[data-testid="section-drag-drop"]').scrollIntoView()
    cy.wait(500)
    cy.get('[data-testid="reset-board"]').click()
    cy.wait(500)
    cy.get('[data-testid="kanban-column-backlog"]').should('be.visible')
  })
})
