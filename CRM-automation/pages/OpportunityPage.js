class OpportunityPage {
  constructor(page) {
    this.page = page;
    this.formHeading = page.getByRole('heading', { name: 'CREATE', exact: true });
    this.nameInput = page.locator('#name');
    this.amountInput = page.locator('#amount');
    this.typeSelect = page.locator('#opportunity_type');
    this.salesStageSelect = page.locator('#sales_stage');
  }

  async fillOpportunity(opportunity) {
    await this.nameInput.fill(opportunity.name);
    await this.amountInput.fill(opportunity.amount);
    await this.typeSelect.selectOption({ label: opportunity.type });
    await this.salesStageSelect.selectOption({ label: opportunity.salesStage });
  }
}

module.exports = OpportunityPage;
