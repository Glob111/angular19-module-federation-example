// Import commands.js using ES2015 syntax:
import './commands'

// Alternatively you can use CommonJS syntax:
// require('./commands')

// Handle uncaught exceptions from Module Federation
// This is necessary because Module Federation uses import.meta
// which can cause errors in certain contexts
Cypress.on('uncaught:exception', (err, runnable) => {
  // Ignore errors related to import.meta (Module Federation)
  if (err.message.includes('import.meta') ||
      err.message.includes('Cannot use \'import.meta\' outside a module')) {
    return false; // Prevent Cypress from failing the test
  }

  // Ignore other common Module Federation/Webpack errors
  if (err.message.includes('ChunkLoadError') ||
      err.message.includes('Loading chunk') ||
      err.message.includes('Failed to fetch dynamically imported module')) {
    return false;
  }

  // Return true for other errors so they still fail the test
  return true;
});

// Prevent TypeScript errors
declare global {
  namespace Cypress {
    interface Chainable {
      // Add custom command types here if needed
    }
  }
}

export {}

