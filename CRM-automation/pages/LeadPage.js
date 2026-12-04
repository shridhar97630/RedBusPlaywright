class LeadPage {
  constructor(page) {
    this.page = page;
    this.formHeading = page.getByRole('heading', { name: 'CREATE', exact: true });
    this.firstNameInput = page.locator('#first_name');
    this.lastNameInput = page.locator('#last_name');
    this.emailInput = page.locator('#Leads0emailAddress0');
  }

  async fillLead(lead) {
    await this.firstNameInput.fill(lead.firstName);
    await this.lastNameInput.fill(lead.lastName);
    await this.emailInput.fill(lead.email);
  }
}

module.exports = LeadPage;
