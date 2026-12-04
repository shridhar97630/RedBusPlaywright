Feature: Customer management
  As a CRM user
  I want to prepare a customer account
  So that customer information can be managed centrally

  @regression
  Scenario: Open and fill the customer form
    Given I am signed in to the CRM
    When I open the customer creation form
    And I enter the sample customer details
    Then the customer details are present in the form
