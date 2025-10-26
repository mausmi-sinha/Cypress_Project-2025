describe('simplilearn login related test cases', () => {
  it('open simplilearn and login with in-valid crendential', () => {

    //launch the app
    cy.visit('https://accounts.simplilearn.com')

    //find login button
    //cy.get('a[class="login"]').click()

    //welcome page should visible
    cy.get('img[alt="Simplilearn Logo"]').should('be.visible')

    //Enter user name
    let emailadd= 'mausmi@123'
    cy.get('input[name="user_login"]').type(emailadd)
    

    //3.enter passward
    let password='mausmi'
    cy.get('input[id="password"]').type(password)

    //4.click login button
    cy.get('input[title="Login"]').click()

    //5. verify that error-message is displayed
    cy.get('div[class="error_msg"]').should('be.visible')


     })

    })