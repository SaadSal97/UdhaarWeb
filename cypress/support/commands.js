Cypress.Commands.add('signup', (number, businessname) => {

describe('Signup test suite', () => {
    
    it('Signup', () => {
        cy.visit('https://web-stage.udhaar.pk')
        cy.title().should('include','Udhaar Book web')
    })

        cy.visit('https://web-stage.udhaar.pk')
        //Number enter
        cy.get('.input_base_style').type(number)

        //Continue btn click
        cy.get('.ubButtonStyle.signUpButton.foundationBlueDarkBg.whiteColor.textUppercase').click()
        cy.wait(2000)

        //Enter business name
        cy.get('.businessInput').type(businessname)

        //Select category
        cy.get('.MuiAutocomplete-endAdornment.css-mxlkbn').click()
        cy.contains('li', 'Kiryana / mini-mart').click()

        //Continue btn click
        cy.get('.ubButtonStyle').click()
    }

    // it('signup', () => {
    //     enternumber('03234433234', 'Karachi store')
    // })

)})
