describe('Login', () => {
  beforeEach(() => cy.visit('https://www.saucedemo.com'))

  const login = (user, pass) => {
    cy.get('[data-test="username"]').type(user)
    cy.get('[data-test="password"]').type(pass)
    cy.get('[data-test="login-button"]').click()
  }

  it('TC01 valid login', () => {
    login('standard_user', 'secret_sauce')
    cy.url().should('include', '/inventory.html')
  })

  it('TC02 wrong password', () => {
    login('standard_user', 'wrong_password')
    cy.get('[data-test="error"]').should('be.visible')
  })

  it('TC05 locked user', () => {
    login('locked_out_user', 'secret_sauce')
    cy.get('[data-test="error"]').should('contain', 'locked out')
  })
})
