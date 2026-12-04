Feature: Opportunity management
  As a CRM user
  I want to prepare an opportunity
  So that the sales pipeline can be tracked

  @regression
  Scenario: Open and fill the opportunity form
    Given I am signed in to the CRM
    When I open the opportunity creation form
    And I enter the sample opportunity details
    Then the opportunity details are present in the form
