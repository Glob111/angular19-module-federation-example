describe('Navigation Flow', () => {
  beforeEach(() => {
    cy.visit('/');
    // Wait for Module Federation to load all remotes
    cy.wait(2000); // Give time for remote modules to load
  });

  it('should navigate from Dashboard to Assets and then to Asset Details', () => {
    // Start at Dashboard
    cy.url().should('include', '/dashboard');
    cy.contains('Dashboard').should('be.visible');

    // Navigate to Assets
    cy.get('a[href="/assets"]').first().click();
    cy.url().should('include', '/assets');
    cy.contains('Assets').should('be.visible');

    // Click on first asset to view details
    cy.get('table tbody tr').first().within(() => {
      cy.contains('button', 'View Details').click();
    });

    // Should be on asset details page
    cy.url().should('match', /\/assets\/\d+/);
    cy.contains('Back to Assets').should('be.visible');
  });

  it('should navigate through all main sections', () => {
    // Dashboard
    cy.url().should('include', '/dashboard');
    
    // Navigate to Findings
    cy.get('a[href="/findings"]').first().click();
    cy.url().should('include', '/findings');
    cy.contains('Findings').should('be.visible');

    // Navigate to Users
    cy.get('a[href="/users"]').first().click();
    cy.url().should('include', '/users');
    cy.contains('Users').should('be.visible');

    // Navigate to Settings
    cy.get('a[href="/settings"]').first().click();
    cy.url().should('include', '/settings');
    cy.contains('Settings').should('be.visible');
  });
});

