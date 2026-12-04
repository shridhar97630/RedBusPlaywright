Feature: Lead management
  As a CRM user
  I want to prepare a lead record
  So that I can qualify a potential customer

  @smoke
  Scenario: Open and fill the lead form
    Given I am signed in to the CRM
    When I open the lead creation form
    And I enter the sample lead details
    Then the lead details are present in the form
