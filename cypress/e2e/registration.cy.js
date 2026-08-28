import { selectors } from '../fixtures/selectors';

describe('Parabank Registration', () => {

  it('should register a new user', () => {

    cy.visit('https://parabank.parasoft.com/parabank/index.htm');

    cy.contains('Register').click();
     cy.get(selectors.firstName).type('Oluwatosin');
    cy.get(selectors.lastName).type('Emmanuella');
    cy.get(selectors.address).type('57 Alibiro Street');
    cy.get(selectors.city).type('Okokomaiko');
    cy.get(selectors.state).type('Lagos');
    cy.get(selectors.zipCode).type('102113');
    cy.get(selectors.phoneNumber).type('08123205111');
     cy.get(selectors.ssn).type('123456789');
     
     cy.get(selectors.registerUsername).type('Toysy');
    cy.get(selectors.registerPassword).type('Moranugab1*');
    cy.get(selectors.confirmPassword).type('Moranugab1*');

    cy.get(selectors.registerButton).click();

  });

});
   