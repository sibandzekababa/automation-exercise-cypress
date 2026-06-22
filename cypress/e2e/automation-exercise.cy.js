Cypress.on('uncaught:exception', (err, runnable) => {
  return false
})

describe('Automation Exercise E-commerce Test Suite', () => {
  let userEmail;
  const userPassword = 'Password123!';
  const userName = 'Test Student';

  beforeEach(() => {
    cy.visit('/', { failOnStatusCode: false })
  })

  
  afterEach(function () {
    const testTitle = this.currentTest.title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    cy.screenshot(testTitle);
  })

  it('Test Case 1: Verify Homepage Loads Successfully', () => {
    cy.url().should('include', 'automationexercise.com')
    cy.get('body', { timeout: 10000 }).should('be.visible')
    cy.get('.logo img', { timeout: 10000 }).should('be.visible')
  })

  it('Test Case 2: Register a New User Account', () => {
    userEmail = `student${Date.now()}@test.com`

    cy.contains('Signup / Login').click({ force: true })
    cy.get('[data-qa="signup-name"]').type(userName)
    cy.get('[data-qa="signup-email"]').type(userEmail)
    cy.get('[data-qa="signup-button"]').click({ force: true })

    cy.get('#id_gender1').check()
    cy.get('[data-qa="password"]').type(userPassword)
    cy.get('[data-qa="days"]').select('15')
    cy.get('[data-qa="months"]').select('January')
    cy.get('[data-qa="years"]').select('2000')

    cy.get('[data-qa="first_name"]').type('John')
    cy.get('[data-qa="last_name"]').type('Doe')
    cy.get('[data-qa="address"]').type('123 Test Street')
    cy.get('[data-qa="country"]').select('United States')
    cy.get('[data-qa="state"]').type('California')
    cy.get('[data-qa="city"]').type('Los Angeles')
    cy.get('[data-qa="zipcode"]').type('90001')
    cy.get('[data-qa="mobile_number"]').type('1234567890')
    cy.get('[data-qa="create-account"]').click({ force: true })

    cy.get('[data-qa="account-created"]', { timeout: 10000 }).should('be.visible')
    cy.get('[data-qa="continue-button"]').click({ force: true })

    cy.contains(`Logged in as ${userName}`).should('be.visible')

    cy.contains('Delete Account').click({ force: true })
    cy.get('[data-qa="account-deleted"]', { timeout: 10000 }).should('be.visible')
    cy.get('[data-qa="continue-button"]').click({ force: true })
  })

  it('Test Case 3: Login and Logout With Valid Credentials', () => {
    const temporalEmail = `auth${Date.now()}@test.com`
    cy.contains('Signup / Login').click({ force: true })
    cy.get('[data-qa="signup-name"]').type(userName)
    cy.get('[data-qa="signup-email"]').type(temporalEmail)
    cy.get('[data-qa="signup-button"]').click({ force: true })
    
    cy.get('#id_gender1').check()
    cy.get('[data-qa="password"]').type(userPassword)
    cy.get('[data-qa="days"]').select('15')
    cy.get('[data-qa="months"]').select('January')
    cy.get('[data-qa="years"]').select('2000')

    cy.get('[data-qa="first_name"]').type('John')
    cy.get('[data-qa="last_name"]').type('Doe')
    cy.get('[data-qa="address"]').type('123 Test Street')
    cy.get('[data-qa="country"]').select('United States')
    cy.get('[data-qa="state"]').type('California')
    cy.get('[data-qa="city"]').type('Los Angeles')
    cy.get('[data-qa="zipcode"]').type('90001')
    cy.get('[data-qa="mobile_number"]').type('1234567890')
    cy.get('[data-qa="create-account"]').click({ force: true })
    
    cy.get('[data-qa="account-created"]', { timeout: 15000 }).should('be.visible')
    cy.get('[data-qa="continue-button"]').click({ force: true })
    cy.contains('Logout').click({ force: true })

    cy.login(temporalEmail, userPassword)
    cy.contains(`Logged in as ${userName}`).should('be.visible')
    cy.contains('Logout').click({ force: true })
    cy.url().should('include', '/login')
  })

  it('Test Case 4: Login With Invalid Credentials', () => {
    cy.login('fakeuser9999@invalid.com', 'WrongPassword123!')
    cy.contains('Your email or password is incorrect!').should('be.visible')
  })

  it('Test Case 5: Search for a Product', () => {
    cy.contains('Products').click({ force: true })
    cy.url().should('include', '/products')
    cy.get('#search_product').type('dress')
    cy.get('#submit_search').click({ force: true })
    cy.get('.title').should('contain', 'Searched Products')
  })

  it('Test Case 6: View Product Details', () => {
    cy.contains('Products').click({ force: true })
    cy.get('.choose .nav-pills a').first().click({ force: true })
    cy.url().should('include', '/product_details')

    cy.get('.product-information h2').should('be.visible')
    cy.get('.product-information p').eq(0).should('contain', 'Category:')
    cy.get('.product-information span span').should('be.visible')
  })

  it('Test Case 7: Add Product to Cart', () => {
    cy.contains('Products').click({ force: true })
    cy.get('.features_items', { timeout: 15000 }).should('be.visible')
    cy.get('.productinfo .add-to-cart').first().click({ force: true })
    
    cy.get('.modal-content', { timeout: 10000 }).should('be.visible')
    cy.contains('View Cart').click({ force: true })
    cy.url().should('include', '/view_cart')
  })

  it('Test Case 8: Remove Product From Cart', () => {
    cy.contains('Products').click({ force: true })
    cy.get('.features_items', { timeout: 15000 }).should('be.visible')
    cy.get('.productinfo .add-to-cart').first().click({ force: true })
    
    cy.get('.modal-content', { timeout: 10000 }).should('be.visible')
    cy.contains('View Cart').click({ force: true })
    cy.url().should('include', '/view_cart')
    
    cy.get('#cart_info_table', { timeout: 10000 }).should('be.visible')
    cy.get('.cart_quantity_delete', { timeout: 10000 }).first().click({ force: true })
  })

  it('Test Case 9: Submit Contact Us Form', () => {
    cy.get('a[href="/contact_us"]', { timeout: 10000 }).click({ force: true })
    cy.get('[data-qa="name"]').type('QA Automator')
    cy.get('[data-qa="email"]').type('qa@tester.com')
    cy.get('[data-qa="subject"]').type('Bug Report')
    cy.get('[data-qa="message"]').type('Automated testing query entries.')

    cy.on('window:confirm', () => true)

    cy.get('[data-qa="submit-button"]').click({ force: true })
    cy.get('.status').should('be.visible')
  })

  it('Challenge 1: Add Multiple Products to Cart', () => {
    cy.contains('Products').click({ force: true })
    cy.get('.features_items', { timeout: 15000 }).should('be.visible')
    
    cy.get('.productinfo .add-to-cart').eq(0).click({ force: true })
    cy.get('.modal-content', { timeout: 10000 }).should('be.visible')
    cy.contains('Continue Shopping').click({ force: true })
    
    cy.get('.productinfo .add-to-cart').eq(1).click({ force: true })
    cy.get('.modal-content', { timeout: 10000 }).should('be.visible')
    cy.contains('View Cart').click({ force: true })
    
    cy.url().should('include', '/view_cart')
    cy.get('#cart_info_table tbody tr', { timeout: 15000 }).should('have.length.gte', 2)
  })

  it('Challenge 3: Subscribe to Newsletter in Footer', () => {
    cy.get('#footer').scrollIntoView()
    cy.get('#susbscribe_email').type('subscriber@test.com')
    cy.get('#subscribe').click({ force: true })
  })

  it('Challenge 4: Test Category Navigation Panel', () => {
    cy.get('#accordian').scrollIntoView().should('be.visible')
    cy.get('a[href="#Women"]').click({ force: true })
    cy.get('a[href="/category_products/1"]', { timeout: 5000 }).first().click({ force: true })
    cy.get('.title').should('be.visible').and('contain.text', 'Women - Dress Products')
  })
})
