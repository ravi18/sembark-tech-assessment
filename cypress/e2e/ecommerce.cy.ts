describe("E-commerce Application", () => {
  beforeEach(() => {
    cy.visit("http://localhost:5173");
  });

  it("should load the home page with products", () => {
    cy.contains("ShopEasy").should("be.visible");
    cy.get('[data-testid="product-card"]').should("have.length.greaterThan", 0);
  });

  it("should navigate to product detail page", () => {
    cy.get('[data-testid="product-card"]').first().click();
    cy.url().should("include", "/product/");
    cy.url().should("include", "/details");
    cy.contains("Add to Cart").should("be.visible");
  });

  it("should add product to cart", () => {
    cy.get('[data-testid="product-card"]').first().click();
    cy.contains("Add to Cart").click();
    cy.get('[data-testid="cart-icon"]').should("contain", "1");
  });

  it("should filter products by category", () => {
    cy.contains("Categories").should("be.visible");
    cy.get('input[type="checkbox"]').first().check();
    cy.get('[data-testid="product-card"]').should("have.length.greaterThan", 0);
  });

  it("should navigate to cart page", () => {
    cy.get('[data-testid="cart-icon"]').click();
    cy.url().should("include", "/cart");
    cy.contains("Your Shopping Cart").should("be.visible");
  });

  it("should remove item from cart", () => {
    // Add item to cart first
    cy.get('[data-testid="product-card"]').first().click();
    cy.contains("Add to Cart").click();

    // Go to cart and remove
    cy.get('[data-testid="cart-icon"]').click();
    cy.contains("Remove").click();
    cy.contains("Your cart is empty").should("be.visible");
  });
});
