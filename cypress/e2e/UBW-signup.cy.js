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
        cy.visit('https://web-staging.udhaar.pk')

        cy.get("body").then(($body) => {
  
        // Check if the left-side container button exists
        if ($body.find(".signUpLeftSideContainer.col-lg-3.col-md-4").length > 0) {

          // LEFT SIDE CONTAINER FOUND → Run Script 1
          cy.get("input[placeholder='03xxxxxxxxx']").type(number);
          cy.get(".ubButtonStyle.signUpButton.continueButton.textUppercase").click();
          cy.wait(7000)

        } else {

          // LEFT SIDE CONTAINER NOT FOUND → Run Script 2
          cy.get("input[placeholder='03xxxxxxxxx']").type(number);
          cy.get(".ubButtonStyle.variantBContinueButton.textUppercase").click();
          cy.wait(7000)

        }

      });

        //Enter OTP
        cy.get('input[aria-label="Please enter verification code. Digit 1"]').type('0')
        cy.get('input[aria-label="Digit 2"]').type('0')
        cy.get('input[aria-label="Digit 3"]').type('0')
        cy.get('input[aria-label="Digit 4"]').type('0')
        cy.wait(5000)

        //Enter PIN
        cy.get('input[aria-label="Please enter verification code. Digit 1"]').type('1')
        cy.get('input[aria-label="Digit 2"]').type('1')
        cy.get('input[aria-label="Digit 3"]').type('2')
        cy.get('input[aria-label="Digit 4"]').type('2')
       }

        //Accounts_Module
        //Random number generation function
        function randomnumber(){
          const randomPhone = '03' + Math.floor(100000000 + Math.random() * 900000000);
          return randomPhone;
        }

        //Inputamountinfield
        function randomnumwithdigit (value){
          const randomnumber = Math.floor(value + Math.random() * 1000)
          return randomnumber;
        }

        //Add contact
        function addcontact(){
        cy.wait(7000)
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
        cy.get('.ninv_search-bar').type('Lemon')
        cy.contains('.single-cst', 'Lemon').click()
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

        function txnedit (){
          // cy.get('svg[width=27]').click()
          cy.get('body > div:nth-child(1) > section:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)').click()
          cy.get("p[class='p-0 m-0 UBRightSidebarEditIcon'] svg").click()
          cy.get("input[placeholder='Rs.500']").clear().type(randomnumwithdigit(3))
          cy.get('.dateRangeInput.withDateStyle.MuiBox-root.css-0').click()
          cy.get('div:nth-child(5) button:nth-child(3)').click()
          cy.get('.ubButtonStyle.applyDateBtn').click()
          cy.get('textarea[placeholder="Add detailed note here..."]').clear().type('Revised easyload amount on credit')
          cy.get('div:nth-child(3) div:nth-child(1) div:nth-child(1) div:nth-child(1) input:nth-child(1)').click()
          cy.get('.ninv_search-bar').click()
          cy.get('.ninv_search-bar').type('Lemon')
          cy.contains('.single-cst', 'Lemon').click()
          cy.get("button[class='ubButtonStyle marginLeft15 foundationBlueNormalBg foundationWhite buttonPrimary'] span").click() 
        }

        function txndelete (){
          cy.get('body > div:nth-child(1) > section:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)').click()
          cy.get("p[class='p-0 m-0 UBRightSidebarDeleteIcon'] svg").click()
          cy.get(".ubButtonStyle.foundationWhiteBg.foundationErrorRed.fontSize14.fontWeight400.textUppercase.cursorPointer.deleteItemBtn").click()
        }

        function reports (){
          cy.get("svg[width='27']").click()
          cy.get("button[id='viewReportButton'] span").click()
          cy.get("button[id='downloadReportButton'] span").click({ force: true })
          cy.get("div[role='button']").click()
          cy.get("div[role='dialog'] div:nth-child(4)").click()
          cy.get(".ubButtonStyle.foundationInk800.fontSize14.fontWeight400.textUppercase.cursorPointer.apply-btn").click()
          cy.get("div[role='button']").click()
          cy.get("div[class='bodyModal'] button:nth-child(2)").click()
          cy.contains('label.radioOption', 'Name (A - Z)').click({ force: true });
          cy.get("button[class='ubButtonStyle foundationInk800 fontSize14 fontWeight400 textUppercase cursorPointer apply-btn'] span").click()
          cy.get("div[role='button']").click()
          cy.get("button[class='ubButtonStyle foundationInk800 fontSize14 fontWeight400 textUppercase cursorPointer clear-btn'] span").click()
          cy.get("section[class='undefined NewDesignWrapper'] button:nth-child(2)").click()
          cy.get("button:nth-child(3)").click()
          cy.get("svg[width='27']").click()
        }

        //Stock_Module

        function randomName(length = 6) {
          const chars = "abcdefghijklmnopqrstuvwxyz";
          let name = chars.charAt(Math.floor(Math.random() * chars.length)).toUpperCase();

          for (let i = 1; i < length; i++) {
            name += chars.charAt(Math.floor(Math.random() * chars.length));
          }

          return name;
        }

        const itemname = randomName(6);

        function createitem (){
          cy.wait(5000)
          cy.get("div[class='sideNameItemWrapper MuiBox-root css-0'] div:nth-child(3) div:nth-child(1)").click()
          cy.get("button[id='item_create_btn'] span").click({force : true})
          cy.get("input[placeholder='e.g. Sugar']").type(itemname)
          cy.get("input[placeholder='e.g. 50']").type("10")
          cy.get("input[placeholder='e.g. 120']").type("290")
          cy.get("input[placeholder='e.g. 100']").type("250")
          cy.get("div[class='col-md-5'] input[placeholder='e.g. 10']").type("5")
          cy.get("#panel1a-header").click()
          cy.get("input[placeholder='e.g. 8901234567890']").type("34222245222")
          cy.get("input[placeholder='e.g. 6785434567890']").type("33222224")
          cy.get("div[class='marginBottom15 col-md-6'] div:nth-child(2) p:nth-child(1)").click()
          cy.get("div:nth-child(4) button:nth-child(4)").click()
          cy.get("button[class='ubButtonStyle applyDateBtn'] span").click()
          cy.get("div:nth-child(4) div:nth-child(1) div:nth-child(1) div:nth-child(2) p:nth-child(1)").click()
          cy.get("body > div:nth-child(2) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > button:nth-child(7)").click()
          cy.get("button[class='ubButtonStyle applyDateBtn'] span").click()
          cy.get("input[placeholder='e.g. 75']").type("300")
          cy.get("div[class='col-md-6'] input[placeholder='e.g. 10']").type("5")
          cy.get("div:nth-child(7) div:nth-child(1) div:nth-child(1) div:nth-child(2)").click()
          cy.get("body > div:nth-child(2) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > button:nth-child(1) > svg:nth-child(1)").click()
          cy.get(".MuiButtonBase-root.MuiPickersDay-root.MuiPickersDay-dayWithMargin.css-6exafu[tabindex='0']").click()
          cy.get(".ubButtonStyle.applyDateBtn").click()
          cy.get("button[class='ubButtonStyle buttonPrimary'] span").click()
        }

        function addquickitem (){
          cy.get("button[class='ubButtonStyle textUppercase addquickitem'] span").click()
          cy.get("input[placeholder='Enter item name']").type(randomName(6))
          cy.get("input[placeholder='0']").type("20")
          cy.get("div[class='input_parent_base_style undefined'] input[placeholder='Rs. 0']").eq(0).type("150")
          // cy.get('.generic-scrollbar.ItemsContainer').scrollTo('right', { ensureScrollable: false });
          // cy.wait(100);
          // cy.get("input[placeholder='Rs. 0'][aria-label='Loss Rs. 0']").type("200", { scrollBehavior: 'center' })
          cy.get(".ubButtonStyle.savequickitem.textUppercase").click()
        }

        function searchitems (){
          cy.get("input[placeholder='Search items']").type(itemname)
          cy.wait(2000)
          cy.get(".closeIcon").click()
        }

        function filter (){
          cy.get("div[class='filter_btn']").click()
          cy.get("body > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2)").click()
          cy.get(".ubButtonStyle.foundationInk800.fontSize14.fontWeight400.textUppercase.cursorPointer.apply-btn").click()
          cy.get("div[class='filter_btn']").click()
          cy.get("button[class='MuiButtonBase-root MuiTab-root MuiTab-textColorPrimary MuiTab-fullWidth css-11wokan']").click()
          cy.get("body > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(2) > div:nth-child(4)").click()
          cy.get(".ubButtonStyle.foundationInk800.fontSize14.fontWeight400.textUppercase.cursorPointer.apply-btn").click()
          cy.get("div[class='filter_btn']").click()
          cy.get("button[class='ubButtonStyle foundationInk800 fontSize14 fontWeight400 textUppercase cursorPointer clear-btn'] span").click()
          // cy.get('#scrollableDiv').scrollTo('bottom', { ensureScrollable: false });
        }

        function stockin (){
          cy.get("button[class='ubButtonStyle greyButton marginLeft15 stockInOutButton'] span").click()
          cy.get("body > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2) > input:nth-child(2)").type("Lemon")
          cy.get('input[placeholder*="Rs"]')
            .filter(':visible')       // only visible input
            .first()                  // only select 1
            .should('exist')
            .then(($input) => {
            cy.wrap($input).clear({ force: true }).type("300", { force: true });
          });
          cy.get("input[placeholder='0']").type("10")
          cy.get(".dateRangeInput.withDateStyle.MuiBox-root.css-0").click()
          cy.get("div:nth-child(4) button:nth-child(2)").click()
          cy.get("button[class='ubButtonStyle applyDateBtn'] span").click()
          cy.get(".ubButtonStyle.foundationBlueNormalBg.saveUnitConversion.foundationWhite.fontSize14.fontWeight400.textUppercase.marginLeft12").click()
        }

        function stockout (){
          cy.get("button[class='ubButtonStyle greyButton marginLeft15 stockInOutButton'] span").click()
          cy.get("button[class='MuiButtonBase-root MuiTab-root MuiTab-textColorPrimary MuiTab-fullWidth css-11wokan']").click()
          cy.get("div[class='ub-search-bar stockinoutsearch'] input[placeholder='Search items']").type("Peach")
          cy.get('input[placeholder*="Rs"]')
            .filter(':visible')       // only visible input
            .first()                  // only select 1
            .should('exist')
            .then(($input) => {
            cy.wrap($input).clear({ force: true }).type("200", { force: true });
          });
          cy.get("input[placeholder='0']").type("10")
          cy.get(".dateRangeInput.withDateStyle.MuiBox-root.css-0").click()
          cy.get("div:nth-child(4) button:nth-child(6)").click()
          cy.get(".ubButtonStyle.applyDateBtn").click()
          cy.get(".ubButtonStyle.foundationBlueNormalBg.saveUnitConversion.foundationWhite.fontSize14.fontWeight400.textUppercase.marginLeft12").click()
        }

        function bulkupload (){
          cy.get("button[class='ubButtonStyle greyButton marginLeft15'] span").click()
          cy.get(".p-0.m-0.foundationGreenColor.fontSize14.downloadTemplateBtn").click()
          cy.get(".ubButtonStyle.cancelUploadsave.foundationBlack.fontSize14.fontWeight400.textUppercase.marginLeft12").click()
        }

        function actionsedit (){
          cy.get('.generic-scrollbar.ItemsContainer').scrollTo('right', { ensureScrollable: false });
          cy.wait(100);
          cy.get("body div[id='root'] div[id='scrollableDiv'] div[id='scrollableDiv'] div:nth-child(1) div:nth-child(6) div:nth-child(1)").click({ scrollBehavior: 'center' }) 
          cy.get("body > div:nth-child(2) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)").click()
          cy.contains('Edit item').should('be.visible');
          cy.get("input[placeholder='e.g. Sugar']").clear().type("Pineapple")
          cy.get("input[placeholder='e.g. 50']").clear().type("100")
          cy.get("button[class='ubButtonStyle buttonPrimary'] span").click()
        }

        function actionsstockinout (){
          cy.get('.generic-scrollbar.ItemsContainer').scrollTo('right', { ensureScrollable: false });
          cy.wait(100);
          cy.get("body div[id='root'] div[id='scrollableDiv'] div[id='scrollableDiv'] div:nth-child(1) div:nth-child(6) div:nth-child(1) button:nth-child(1) svg").click({ scrollBehavior: 'center' })
          cy.get("body > div:nth-child(2) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1)").click()
          cy.contains('Stock In/Out').should('be.visible');
          cy.get("body > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > svg:nth-child(1) > path:nth-child(2)").click()
        }

        function actionsreports (){
          cy.get('.generic-scrollbar.ItemsContainer').scrollTo('right', { ensureScrollable: false });
          cy.wait(100);
          cy.get("body div[id='root'] div[id='scrollableDiv'] div[id='scrollableDiv'] div:nth-child(1) div:nth-child(6) div:nth-child(1) button:nth-child(1) svg").click({ scrollBehavior: 'center' })
          cy.get("body > div:nth-child(2) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1)").click()
          cy.contains('Item report').should('be.visible');
          cy.get("svg[width='27']").click()
        }

        function actionsdelete (){
          cy.get('.generic-scrollbar.ItemsContainer').scrollTo('right', { ensureScrollable: false });
          cy.wait(100);
          cy.get("body div[id='root'] div[id='scrollableDiv'] div[id='scrollableDiv'] div:nth-child(1) div:nth-child(6) div:nth-child(1) button:nth-child(1) svg").click({ scrollBehavior: 'center' })
          cy.get("body > div:nth-child(2) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(4) > div:nth-child(1)").click()
          cy.get(".ubButtonStyle.foundationWhiteBg.foundationErrorRed.fontSize14.fontWeight400.textUppercase.cursorPointer.deleteItemBtn").click()
        }

        function streports (){
          cy.get("button[class='ubButtonStyle buttonTeritary marginLeft15'] span").click()
          cy.contains('Stock book reports').should('be.visible');
          cy.get("div[role='button']").click()
          cy.get("button[class='ubButtonStyle foundationInk800 fontSize14 fontWeight400 textUppercase cursorPointer clear-btn'] span").click()
          cy.get("section[class='undefined NewDesignWrapper'] button:nth-child(2)").click()
          cy.get("button:nth-child(3)").click()
          cy.get("div[class='UBAppTabsWrapper MuiBox-root css-0'] button:nth-child(1)").click()
          cy.get("button[class='ubButtonStyle buttonTeritary marginLeft12 downloadReportBtn'] span").click()
          cy.get("svg[width='27']").click()
        }
        

      it('Enter number', () => {
        Login('03170815010')
        //Accounts
        // addcontact()
        // searchcontact()
        // itook()
        // igave()
        // selectdate()
        // txnedit()
        // txndelete()
        // reports()
        // Stock
        createitem()
        addquickitem()
        searchitems()
        filter()
        stockin()
        stockout()
        randomName()
        bulkupload()
        actionsedit()
        actionsstockinout()
        actionsreports()
        actionsdelete()
        streports()
      })
})
