// Generated from: tests\BDD\features\inventory.feature
import { test } from "playwright-bdd";

test.describe('Swag Labs Inventory', () => {

  test('Display catalog and product information', { tag: ['@inventory', '@smoke', '@positive'] }, async ({ Given, When, Then, And, page }) => { 
    await Given('I am on the login page', null, { page }); 
    await When('I enter valid credentials', null, { page }); 
    await Then('I should be redirected to the inventory page', null, { page }); 
    await And('the inventory page header should display the logo, menu button and cart link', null, { page }); 
    await And('the product catalog should display 6 products', null, { page }); 
    await And('each product should show a name, description, price, image and an "Add to cart" button', null, { page }); 
    await And('the sort option "Name (A to Z)" should be selected by default', null, { page }); 
    await And('the cart badge should not be visible', null, { page }); 
  });

  test('Display informations of all products correctly', { tag: ['@inventory', '@positive', '@data'] }, async ({ Given, When, Then, And, page }) => { 
    await Given('I am on the login page', null, { page }); 
    await When('I enter valid credentials', null, { page }); 
    await Then('I should be redirected to the inventory page', null, { page }); 
    await And('each product should display the expected name, description, price, image and an "Add to cart" button', null, { page }); 
  });

});

// == technical section ==

test.beforeAll('BeforeAll Hooks', ({ $runBeforeAllHooks }) => $runBeforeAllHooks(test, {  }, bddFileData));
test.afterAll('AfterAll Hooks', ({ $registerAfterAllHooks }) => $registerAfterAllHooks(test, {  }, bddFileData));

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('tests\\BDD\\features\\inventory.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":5,"tags":["@inventory","@smoke","@positive"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given I am on the login page","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":7,"keywordType":"Action","textWithKeyword":"When I enter valid credentials","stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":8,"keywordType":"Outcome","textWithKeyword":"Then I should be redirected to the inventory page","stepMatchArguments":[]},{"pwStepLine":10,"gherkinStepLine":9,"keywordType":"Outcome","textWithKeyword":"And the inventory page header should display the logo, menu button and cart link","stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":10,"keywordType":"Outcome","textWithKeyword":"And the product catalog should display 6 products","stepMatchArguments":[{"group":{"start":35,"value":"6"},"parameterTypeName":"int"}]},{"pwStepLine":12,"gherkinStepLine":11,"keywordType":"Outcome","textWithKeyword":"And each product should show a name, description, price, image and an \"Add to cart\" button","stepMatchArguments":[{"group":{"start":66,"value":"\"Add to cart\"","children":[{"start":67,"value":"Add to cart","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":13,"gherkinStepLine":12,"keywordType":"Outcome","textWithKeyword":"And the sort option \"Name (A to Z)\" should be selected by default","stepMatchArguments":[{"group":{"start":16,"value":"\"Name (A to Z)\"","children":[{"start":17,"value":"Name (A to Z)","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":14,"gherkinStepLine":13,"keywordType":"Outcome","textWithKeyword":"And the cart badge should not be visible","stepMatchArguments":[]}]},
  {"pwTestLine":17,"pickleLine":16,"tags":["@inventory","@positive","@data"],"steps":[{"pwStepLine":18,"gherkinStepLine":17,"keywordType":"Context","textWithKeyword":"Given I am on the login page","stepMatchArguments":[]},{"pwStepLine":19,"gherkinStepLine":18,"keywordType":"Action","textWithKeyword":"When I enter valid credentials","stepMatchArguments":[]},{"pwStepLine":20,"gherkinStepLine":19,"keywordType":"Outcome","textWithKeyword":"Then I should be redirected to the inventory page","stepMatchArguments":[]},{"pwStepLine":21,"gherkinStepLine":20,"keywordType":"Outcome","textWithKeyword":"And each product should display the expected name, description, price, image and an \"Add to cart\" button","stepMatchArguments":[{"group":{"start":80,"value":"\"Add to cart\"","children":[{"start":81,"value":"Add to cart","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
]; // bdd-data-end