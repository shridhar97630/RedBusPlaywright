Feature: CRM login
  As a CRM user
  I want to sign in securely
  So that I can access customer relationship records

  @smoke
  Scenario: Sign in with valid credentials
    Given the CRM login page is open
    When I sign in with valid CRM credentials
    Then the CRM dashboard is displayed

  @regression
  Scenario: Reject invalid credentials
    Given the CRM login page is open
    When I sign in with an invalid password
    Then the CRM login error is displayed
