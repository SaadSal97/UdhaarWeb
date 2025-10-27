describe('Signup test suite', () => {
  
  // it('Signup', () => {
  //   cy.visit('https://web-stage.udhaar.pk/Accounts')
  //   cy.title().should('include','Udhaar Book web')
  // })

  //Signup flow
  // function enternumber (number, buinessname) {
  //   cy.visit('https://web-stage.udhaar.pk')

  //   //Number enter
  //   cy.get('.input_base_style').type(number)

  //   //Continue btn click
  //   cy.get('.ubButtonStyle.signUpButton.foundationBlueDarkBg.whiteColor.textUppercase').click()
  //   cy.wait(3000)

  //   //Enter business name
  //   cy.get('.businessInput').type(buinessname)

  //   //Select category
  //   cy.get('.MuiAutocomplete-endAdornment.css-mxlkbn').click()
  //   cy.contains('li', 'Kiryana / mini-mart').click()

  //   //Continue btn click
  //   cy.get('.ubButtonStyle').click()
  //   cy.wait(2000)

  //   //Add contact
  //   cy.get('#root > section > div > div > div > div.heroSection.MuiBox-root.css-0 > div.heroSectionLeft.MuiBox-root.css-0 > div > button').click()
  //   cy.wait(3000)
  //   cy.get('#root > section > div > div > div > div.titleActionWrapper > div.titleActionLeftWrapper > p.p-0.m-0.backIcon').click()
  //   cy.get('#root > section > div > div > div > div.heroSection.MuiBox-root.css-0 > div.heroSectionLeft.MuiBox-root.css-0 > div > button').click()
  //   cy.get('input[placeholder="e.g. Zubair"]').type('Ali')
  //   cy.get('input[placeholder=03xxxxxxxxx]').type('03422345434')
  //   cy.get('#Supplier').check({ force: true })
  //   cy.get('.ubButtonStyle.buttonPrimary').click()

  // }

  // it('Enter number', () => {
  //   enternumber('03422345434', 'Karachi store')
  // })


  //Login flow
      function Login (number){
        cy.visit('https://web-stage.udhaar.pk')

        //Login
        cy.get('.input_base_style').type(number)
        cy.get('.ubButtonStyle.signUpButton.foundationBlueDarkBg.whiteColor.textUppercase').click()
        cy.wait(6000)

        //Enter OTP
        cy.get('input[aria-label="Please enter verification code. Digit 1"]').type('0')
        cy.get('input[aria-label="Digit 2"]').type('0')
        cy.get('input[aria-label="Digit 3"]').type('0')
        cy.get('input[aria-label="Digit 4"]').type('0')

        //Enter PIN
        cy.get('input[aria-label="Please enter verification code. Digit 1"]').type('1')
        cy.get('input[aria-label="Digit 2"]').type('1')
        cy.get('input[aria-label="Digit 3"]').type('2')
        cy.get('input[aria-label="Digit 4"]').type('2')
       }

        //Random number generation function
        function randomnumber(){
          const randomPhone = '03' + Math.floor(100000000 + Math.random() * 900000000);
          return randomPhone;
        }
      
        //Add contact
        function addcontact(){
        cy.wait(3000)
        cy.get('#addContactButton').click()
        cy.wait(3000)
        cy.get('#root > section > div > div > div > div.titleActionWrapper > div.titleActionLeftWrapper > p.p-0.m-0.backIcon').click()
        cy.get('#addContactButton').click()
        cy.get('input[placeholder="e.g. Zubair"]').type('Saim')
        cy.get('input[placeholder=03xxxxxxxxx]').type(randomnumber())
        cy.get('#Supplier').check({ force: true })
        cy.get('.ubButtonStyle.buttonPrimary').click()
        cy.get('svg[width="20"][height="20"]').click();
        }
        
        //Search contact
        function searchcontact(){
        cy.get('[aria-label="Accounts"]').click();
        cy.get('.search-input').type('Sohail Hussain')
        cy.get('.closeIcon').click()
        cy.get('.search-input').type('03218990021')
        cy.get('.closeIcon').click()
        }

        function itook (){
        cy.get('.invoiceListTableBody.AccountItemListWrapper')
        .contains('Meshaal Fatima').click()
        cy.get('button[id=tookButton] span').click()
        cy.get('input[placeholder="Rs.500"]').type('500')
        cy.get('.dateRangeInput.withDateStyle.MuiBox-root.css-0').click()
        cy.get('div:nth-child(5) button:nth-child(3)').click()
        cy.get('.ubButtonStyle.applyDateBtn').click()
        cy.get('textarea[placeholder="Add detailed note here..."]').type('Easyload amount')
        cy.get('.ubButtonStyle.buttonTeritary').click()
        cy.get('input[placeholder="Enter item name"]').click()
        cy.get('.ninv_search-bar').type('Peach')
        cy.contains('.single-cst', 'Peach').click()
        cy.get('.ubButtonStyle.marginLeft15.foundationBlueNormalBg.foundationWhite.buttonPrimary').click()
        cy.wait(3000)   
        }

        function igave (){
        cy.get('button[id=gaveButton] span').click()
        cy.get('input[placeholder="Rs.500"]').type('1250')
        cy.get('.dateRangeInput.withDateStyle.MuiBox-root.css-0').click()
        cy.get('div:nth-child(5) button:nth-child(3)').click()
        cy.get('.ubButtonStyle.applyDateBtn').click()
        cy.get('textarea[placeholder="Add detailed note here..."]').type('Easyload amount on credit')
        cy.get('.ubButtonStyle.buttonTeritary').click()
        cy.get('input[placeholder="Enter item name"]').click()
        cy.get('.ninv_search-bar').type('Peach')
        cy.contains('.single-cst', 'Peach').click()
        cy.get('.ubButtonStyle.marginLeft15.foundationBlueNormalBg.foundationWhite.buttonPrimary').click()
        cy.wait(3000)  
        }

        function selectdate (){
          cy.get('.dateRangeInput').click()
          cy.get('div:nth-child(5) button:nth-child(3)').click()
          cy.contains('.ubButtonStyle', 'Apply').click()
          cy.get('#downloadPdf').click()
        }

      it('Enter number', () => {
        Login('03170815010')
        addcontact()
        searchcontact()
        itook()
        igave()
        selectdate()
      })
})
