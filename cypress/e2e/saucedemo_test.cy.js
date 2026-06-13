describe('Serie I: Automatización Saucedemo', () => {

  it('Debe realizar el flujo completo de compra', () => {
    // 1. Navegar al sitio
    cy.visit('https://www.saucedemo.com/')

    // 2. Login con credenciales válidas
    cy.get('[data-test="username"]').type('standard_user')
    cy.get('[data-test="password"]').type('secret_sauce')
    cy.get('[data-test="login-button"]').click()

    // 3. Agregar dos productos (usando selectores específicos de la página)
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
    cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').click()

    // 4. Ir al carrito y Checkout
    cy.get('.shopping_cart_link').click()
    cy.get('[data-test="checkout"]').click()

    // 5. Formulario de información
    cy.get('[data-test="firstName"]').type('Pedro')
    cy.get('[data-test="lastName"]').type('Toc')
    cy.get('[data-test="postalCode"]').type('16001')
    cy.get('[data-test="continue"]').click()

    // 6. Finalizar y Verificar mensaje de éxito
    cy.get('[data-test="finish"]').click()
    cy.get('.complete-header').should('contain', 'Thank you for your order!')
  })

  it('Debe validar login fallido (Iteración extra)', () => {
    cy.visit('https://www.saucedemo.com/')
    cy.get('[data-test="username"]').type('usuario_invalido')
    cy.get('[data-test="password"]').type('clave_erronea')
    cy.get('[data-test="login-button"]').click()
    cy.get('[data-test="error"]').should('be.visible')
  })
})