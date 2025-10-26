describe('sample test to launch the app', () => {
  it('open simplilearn', () => {
    cy.visit('https://fortraynetworks.lms.simplilearn.com/affiliate/user/login')
  })


  it('open google', () => {
    cy.visit('https://www.google.com/?zx=1760199366764&no_sw_cr=1')
  })

   it('open swaglab', () => {
    cy.visit('https://www.saucedemo.com/')

    //verify the title of web page

    cy.title().should('eq','Swag Labs')

    //verify the logo of the page

    cy.get('div[class="login_logo"]').should('be.visible')

    //varify the text of the page

    cy.get('div[class="login_logo"]').should('be.visible')

    //varify the username text

    cy.get('input[id="user-name"]').should('be.visible')

    //varify the passward text

    cy.get('input[id="password"]').should('be.visible')

    //varify the login button

    cy.get('input[id="login-button"]').should('be.visible')


  })

})