import React from 'react'
import ContactForm from '../contact/ContactForm'

describe('<ContactForm />', () => {
  it('renders', () => {
    cy.mount(<ContactForm />)
  });
  
  it('contains right inputs', () => {
    cy.mount(<ContactForm />)

    // Type in content to inputs
    cy.get('#contactForm__name').type('M Prashant Rao');
    cy.get('#contactForm__email').type('mprashantrao9@gmail.com');

    // Intentionally type too short text in textarea
    cy.get('#contactForm__message').type('Hey yash');

    // Submit form
    cy.get('.contactForm > button[type="submit"]').click();
    
    // Check for error
    cy.get('#contactForm__message').should('have.class', 'invalid');
  })
})
