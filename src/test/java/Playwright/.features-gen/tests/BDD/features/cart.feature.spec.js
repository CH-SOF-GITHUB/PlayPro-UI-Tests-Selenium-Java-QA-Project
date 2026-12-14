// Generated from: tests\BDD\features\cart.feature
import { test } from "playwright-bdd";

test.describe('Swag Labs Cart', () => {

  test('Add new product', { tag: ['@cart', '@smoke', '@newProduct'] }, async ({ Given, When, Then, And, page }) => { 
    await Given('I am on the login page', null, { page }); 
    await When('I enter valid credentials', null, { page }); 
    await Then('I should be redirected to the inventory page', null, { page }); 
    await And('I add any product from the inventory page', null, { page }); 
    await Then('The cart badge account should be incremented', null, { page }); 
    await And('I click on the cart link', null, { page }); 
    await Then('I should be redirected to the cart page', null, { page }); 
    await And('The cart should be contain the product already added', null, { page }); 
  });

  test('Add multiple products', { tag: ['@cart', '@smoke', '@multipleProducts'] }, async ({ Given, When, Then, And, page }) => { 
    await Given('I am on the login page', null, { page }); 
    await When('I enter valid credentials', null, { page }); 
    await Then('I should be redirected to the inventory page', null, { page }); 
    await And('I add multiple products from the inventory page', null, { page }); 
    await Then('The cart badge account should be equal to number of products added', null, { page }); 
    await And('I click on the cart link', null, { page }); 
    await Then('I should be redirected to the cart page', null, { page }); 
    await And('The cart should be contain the products already added', null, { page }); 
  });

  test('Add new product and delete it from cart', { tag: ['@cart', '@smoke', '@newProduct', '@remove'] }, async ({ Given, When, Then, And, page }) => { 
    await Given('I am on the login page', null, { page }); 
    await When('I enter valid credentials', null, { page }); 
    await Then('I should be redirected to the inventory page', null, { page }); 
    await And('I add any product from the inventory page', null, { page }); 
    await Then('The cart badge account should be incremented', null, { page }); 
    await And('I click on the cart link', null, { page }); 
    await Then('I should be redirected to the cart page', null, { page }); 
    await And('The cart should be contain the product already added', null, { page }); 
    await And('I click on Remove button', null, { page }); 
    await Then('The product should be deleted and The cart should be empty', null, { page }); 
  });

  test('Add multiple products and delete them from cart', { tag: ['@cart', '@smoke', '@multipleProducts', '@remove'] }, async ({ Given, When, Then, And, page }) => { 
    await Given('I am on the login page', null, { page }); 
    await When('I enter valid credentials', null, { page }); 
    await Then('I should be redirected to the inventory page', null, { page }); 
    await And('I add multiple products from the inventory page', null, { page }); 
    await Then('The cart badge account should be equal to number of products added', null, { page }); 
    await And('I click on the cart link', null, { page }); 
    await Then('I should be redirected to the cart page', null, { page }); 
    await And('The cart should be contain the products already added', null, { page }); 
    await And('I click on Remove button for in front of each product', null, { page }); 
    await Then('All products should be deleted and The cart should be empty', null, { page }); 
  });

  test('Add multiple products and continue to the shopping', { tag: ['@cart', '@smoke', '@multipleProducts', '@continueShopping'] }, async ({ Given, When, Then, And, page }) => { 
    await Given('I am on the login page', null, { page }); 
    await When('I enter valid credentials', null, { page }); 
    await Then('I should be redirected to the inventory page', null, { page }); 
    await And('I add multiple products from the inventory page', null, { page }); 
    await Then('The cart badge account should be equal to number of products added', null, { page }); 
    await And('I click on the cart link', null, { page }); 
    await Then('I should be redirected to the cart page', null, { page }); 
    await And('The cart should be contain the products already added', null, { page }); 
    await And('I click on "Continue Shopping" button', null, { page }); 
    await Then('I should be return to the inventory page', null, { page }); 
    await And('the cart state should be conserved', null, { page }); 
  });

  test('Cart is by default is empty', { tag: ['@cart', '@smoke', '@cartEmpty'] }, async ({ Given, When, Then, And, page }) => { 
    await Given('I am on the login page', null, { page }); 
    await When('I enter valid credentials', null, { page }); 
    await Then('I should be redirected to the inventory page', null, { page }); 
    await And('I click on the cart link', null, { page }); 
    await Then('I should be redirected to the cart page', null, { page }); 
    await And('The cart should be empty', null, { page }); 
  });

});

// == technical section ==

test.beforeAll('BeforeAll Hooks', ({ $runBeforeAllHooks }) => $runBeforeAllHooks(test, {  }, bddFileData));
test.afterAll('AfterAll Hooks', ({ $registerAfterAllHooks }) => $registerAfterAllHooks(test, {  }, bddFileData));

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('tests\\BDD\\features\\cart.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":8,"tags":["@cart","@smoke","@newProduct"],"steps":[{"pwStepLine":7,"gherkinStepLine":9,"keywordType":"Context","textWithKeyword":"Given I am on the login page","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":10,"keywordType":"Action","textWithKeyword":"When I enter valid credentials","stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":11,"keywordType":"Outcome","textWithKeyword":"Then I should be redirected to the inventory page","stepMatchArguments":[]},{"pwStepLine":10,"gherkinStepLine":12,"keywordType":"Outcome","textWithKeyword":"And I add any product from the inventory page","stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":13,"keywordType":"Outcome","textWithKeyword":"Then The cart badge account should be incremented","stepMatchArguments":[]},{"pwStepLine":12,"gherkinStepLine":14,"keywordType":"Outcome","textWithKeyword":"And I click on the cart link","stepMatchArguments":[]},{"pwStepLine":13,"gherkinStepLine":15,"keywordType":"Outcome","textWithKeyword":"Then I should be redirected to the cart page","stepMatchArguments":[]},{"pwStepLine":14,"gherkinStepLine":16,"keywordType":"Outcome","textWithKeyword":"And The cart should be contain the product already added","stepMatchArguments":[]}]},
  {"pwTestLine":17,"pickleLine":19,"tags":["@cart","@smoke","@multipleProducts"],"steps":[{"pwStepLine":18,"gherkinStepLine":20,"keywordType":"Context","textWithKeyword":"Given I am on the login page","stepMatchArguments":[]},{"pwStepLine":19,"gherkinStepLine":21,"keywordType":"Action","textWithKeyword":"When I enter valid credentials","stepMatchArguments":[]},{"pwStepLine":20,"gherkinStepLine":22,"keywordType":"Outcome","textWithKeyword":"Then I should be redirected to the inventory page","stepMatchArguments":[]},{"pwStepLine":21,"gherkinStepLine":23,"keywordType":"Outcome","textWithKeyword":"And I add multiple products from the inventory page","stepMatchArguments":[]},{"pwStepLine":22,"gherkinStepLine":24,"keywordType":"Outcome","textWithKeyword":"Then The cart badge account should be equal to number of products added","stepMatchArguments":[]},{"pwStepLine":23,"gherkinStepLine":25,"keywordType":"Outcome","textWithKeyword":"And I click on the cart link","stepMatchArguments":[]},{"pwStepLine":24,"gherkinStepLine":26,"keywordType":"Outcome","textWithKeyword":"Then I should be redirected to the cart page","stepMatchArguments":[]},{"pwStepLine":25,"gherkinStepLine":27,"keywordType":"Outcome","textWithKeyword":"And The cart should be contain the products already added","stepMatchArguments":[]}]},
  {"pwTestLine":28,"pickleLine":30,"tags":["@cart","@smoke","@newProduct","@remove"],"steps":[{"pwStepLine":29,"gherkinStepLine":31,"keywordType":"Context","textWithKeyword":"Given I am on the login page","stepMatchArguments":[]},{"pwStepLine":30,"gherkinStepLine":32,"keywordType":"Action","textWithKeyword":"When I enter valid credentials","stepMatchArguments":[]},{"pwStepLine":31,"gherkinStepLine":33,"keywordType":"Outcome","textWithKeyword":"Then I should be redirected to the inventory page","stepMatchArguments":[]},{"pwStepLine":32,"gherkinStepLine":34,"keywordType":"Outcome","textWithKeyword":"And I add any product from the inventory page","stepMatchArguments":[]},{"pwStepLine":33,"gherkinStepLine":35,"keywordType":"Outcome","textWithKeyword":"Then The cart badge account should be incremented","stepMatchArguments":[]},{"pwStepLine":34,"gherkinStepLine":36,"keywordType":"Outcome","textWithKeyword":"And I click on the cart link","stepMatchArguments":[]},{"pwStepLine":35,"gherkinStepLine":37,"keywordType":"Outcome","textWithKeyword":"Then I should be redirected to the cart page","stepMatchArguments":[]},{"pwStepLine":36,"gherkinStepLine":38,"keywordType":"Outcome","textWithKeyword":"And The cart should be contain the product already added","stepMatchArguments":[]},{"pwStepLine":37,"gherkinStepLine":39,"keywordType":"Outcome","textWithKeyword":"And I click on Remove button","stepMatchArguments":[]},{"pwStepLine":38,"gherkinStepLine":40,"keywordType":"Outcome","textWithKeyword":"Then The product should be deleted and The cart should be empty","stepMatchArguments":[]}]},
  {"pwTestLine":41,"pickleLine":43,"tags":["@cart","@smoke","@multipleProducts","@remove"],"steps":[{"pwStepLine":42,"gherkinStepLine":44,"keywordType":"Context","textWithKeyword":"Given I am on the login page","stepMatchArguments":[]},{"pwStepLine":43,"gherkinStepLine":45,"keywordType":"Action","textWithKeyword":"When I enter valid credentials","stepMatchArguments":[]},{"pwStepLine":44,"gherkinStepLine":46,"keywordType":"Outcome","textWithKeyword":"Then I should be redirected to the inventory page","stepMatchArguments":[]},{"pwStepLine":45,"gherkinStepLine":47,"keywordType":"Outcome","textWithKeyword":"And I add multiple products from the inventory page","stepMatchArguments":[]},{"pwStepLine":46,"gherkinStepLine":48,"keywordType":"Outcome","textWithKeyword":"Then The cart badge account should be equal to number of products added","stepMatchArguments":[]},{"pwStepLine":47,"gherkinStepLine":49,"keywordType":"Outcome","textWithKeyword":"And I click on the cart link","stepMatchArguments":[]},{"pwStepLine":48,"gherkinStepLine":50,"keywordType":"Outcome","textWithKeyword":"Then I should be redirected to the cart page","stepMatchArguments":[]},{"pwStepLine":49,"gherkinStepLine":51,"keywordType":"Outcome","textWithKeyword":"And The cart should be contain the products already added","stepMatchArguments":[]},{"pwStepLine":50,"gherkinStepLine":52,"keywordType":"Outcome","textWithKeyword":"And I click on Remove button for in front of each product","stepMatchArguments":[]},{"pwStepLine":51,"gherkinStepLine":53,"keywordType":"Outcome","textWithKeyword":"Then All products should be deleted and The cart should be empty","stepMatchArguments":[]}]},
  {"pwTestLine":54,"pickleLine":56,"tags":["@cart","@smoke","@multipleProducts","@continueShopping"],"steps":[{"pwStepLine":55,"gherkinStepLine":57,"keywordType":"Context","textWithKeyword":"Given I am on the login page","stepMatchArguments":[]},{"pwStepLine":56,"gherkinStepLine":58,"keywordType":"Action","textWithKeyword":"When I enter valid credentials","stepMatchArguments":[]},{"pwStepLine":57,"gherkinStepLine":59,"keywordType":"Outcome","textWithKeyword":"Then I should be redirected to the inventory page","stepMatchArguments":[]},{"pwStepLine":58,"gherkinStepLine":60,"keywordType":"Outcome","textWithKeyword":"And I add multiple products from the inventory page","stepMatchArguments":[]},{"pwStepLine":59,"gherkinStepLine":61,"keywordType":"Outcome","textWithKeyword":"Then The cart badge account should be equal to number of products added","stepMatchArguments":[]},{"pwStepLine":60,"gherkinStepLine":62,"keywordType":"Outcome","textWithKeyword":"And I click on the cart link","stepMatchArguments":[]},{"pwStepLine":61,"gherkinStepLine":63,"keywordType":"Outcome","textWithKeyword":"Then I should be redirected to the cart page","stepMatchArguments":[]},{"pwStepLine":62,"gherkinStepLine":64,"keywordType":"Outcome","textWithKeyword":"And The cart should be contain the products already added","stepMatchArguments":[]},{"pwStepLine":63,"gherkinStepLine":65,"keywordType":"Outcome","textWithKeyword":"And I click on \"Continue Shopping\" button","stepMatchArguments":[{"group":{"start":11,"value":"\"Continue Shopping\"","children":[{"start":12,"value":"Continue Shopping","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":64,"gherkinStepLine":66,"keywordType":"Outcome","textWithKeyword":"Then I should be return to the inventory page","stepMatchArguments":[]},{"pwStepLine":65,"gherkinStepLine":67,"keywordType":"Outcome","textWithKeyword":"And the cart state should be conserved","stepMatchArguments":[]}]},
  {"pwTestLine":68,"pickleLine":70,"tags":["@cart","@smoke","@cartEmpty"],"steps":[{"pwStepLine":69,"gherkinStepLine":71,"keywordType":"Context","textWithKeyword":"Given I am on the login page","stepMatchArguments":[]},{"pwStepLine":70,"gherkinStepLine":72,"keywordType":"Action","textWithKeyword":"When I enter valid credentials","stepMatchArguments":[]},{"pwStepLine":71,"gherkinStepLine":73,"keywordType":"Outcome","textWithKeyword":"Then I should be redirected to the inventory page","stepMatchArguments":[]},{"pwStepLine":72,"gherkinStepLine":74,"keywordType":"Outcome","textWithKeyword":"And I click on the cart link","stepMatchArguments":[]},{"pwStepLine":73,"gherkinStepLine":75,"keywordType":"Outcome","textWithKeyword":"Then I should be redirected to the cart page","stepMatchArguments":[]},{"pwStepLine":74,"gherkinStepLine":76,"keywordType":"Outcome","textWithKeyword":"And The cart should be empty","stepMatchArguments":[]}]},
]; // bdd-data-end