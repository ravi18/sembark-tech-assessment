/// <reference types="cypress" />

declare global {
  namespace Cypress {
    interface Chainable {
      /**
       * Custom command to get element by data-testid
       * @example cy.getByTestId('product-card')
       */
      getByTestId(value: string): Chainable<JQuery<HTMLElement>>;

      /**
       * Clear all storage
       */
      clearAllStorage(): Chainable<void>;
    }
  }
}

Cypress.Commands.add("getByTestId", (testId: string) => {
  return cy.get(`[data-testid="${testId}"]`);
});

Cypress.Commands.add("clearAllStorage", () => {
  cy.clearLocalStorage();
  cy.clearCookies();
});

const resizeObserverLoopErrRe = /^[^(ResizeObserver loop limit exceeded)]/;
Cypress.on("uncaught:exception", (err) => {
  if (resizeObserverLoopErrRe.test(err.message)) {
    return false;
  }
});

export {};
