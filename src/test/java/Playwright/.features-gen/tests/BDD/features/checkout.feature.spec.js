// Generated from: tests\BDD\features\checkout.feature
import { test } from "playwright-bdd";

test.describe('Swag Labs Checkout', () => {

  test('Add any product and navigate to checkout page', { tag: ['@checkout', '@smoke', '@e2e', '@positive', '@checkout1'] }, async ({ Given, When, Then, And, page }) => { 
    await Given('I am on the login page', null, { page }); 
    await When('I enter valid credentials', null, { page }); 
    await Then('I should be redirected to the inventory page', null, { page }); 
    await And('I add any product from the inventory page', null, { page }); 
    await Then('The cart badge account should be incremented', null, { page }); 
    await And('I click on the cart link', null, { page }); 
    await Then('I should be redirected to the cart page', null, { page }); 
    await And('The cart should be contain the product already added', null, { page }); 
    await And('I click on "Checkout" button', null, { page }); 
    await Then('I should be redirected to Checkout Page (step 1)', null, { page }); 
  });

  test('Add multiple products and navigate to checkout page', { tag: ['@checkout', '@smoke', '@e2e', '@positive', '@checkout2'] }, async ({ Given, When, Then, And, page }) => { 
    await Given('I am on the login page', null, { page }); 
    await When('I enter valid credentials', null, { page }); 
    await Then('I should be redirected to the inventory page', null, { page }); 
    await And('I add multiple products from the inventory page', null, { page }); 
    await Then('The cart badge account should be equal to number of products added', null, { page }); 
    await And('I click on the cart link', null, { page }); 
    await Then('I should be redirected to the cart page', null, { page }); 
    await And('The cart should be contain the products already added', null, { page }); 
    await And('I click on "Checkout" button', null, { page }); 
    await Then('I should be redirected to Checkout Page (step 1)', null, { page }); 
  });

  test('Continue to Step 2 (Checkout: Overview)', { tag: ['@checkout', '@smoke', '@e2e', '@positive', '@checkout3'] }, async ({ Given, When, Then, And, page }) => { 
    await Given('I am on the login page', null, { page }); 
    await When('I enter valid credentials', null, { page }); 
    await Then('I should be redirected to the inventory page', null, { page }); 
    await And('I add multiple products from the inventory page', null, { page }); 
    await Then('The cart badge account should be equal to number of products added', null, { page }); 
    await And('I click on the cart link', null, { page }); 
    await Then('I should be redirected to the cart page', null, { page }); 
    await And('The cart should be contain the products already added', null, { page }); 
    await And('I click on "Checkout" button', null, { page }); 
    await Then('I should be redirected to Checkout Page (step 1)', null, { page }); 
    await And('I enter First Name "John"', null, { page }); 
    await And('I enter Last Name "Doe"', null, { page }); 
    await And('I enter Zip/Postal Code "10001"', null, { page }); 
    await And('I click on "Continue" button', null, { page }); 
    await Then('I should be redirected to Checkout Overview Page (step 2)', null, { page }); 
  });

  test('Checkout Complete', { tag: ['@checkout', '@smoke', '@e2e', '@positive', '@complete'] }, async ({ Given, When, Then, And, page }) => { 
    await Given('I am on the login page', null, { page }); 
    await When('I enter valid credentials', null, { page }); 
    await Then('I should be redirected to the inventory page', null, { page }); 
    await And('I add multiple products from the inventory page', null, { page }); 
    await Then('The cart badge account should be equal to number of products added', null, { page }); 
    await And('I click on the cart link', null, { page }); 
    await Then('I should be redirected to the cart page', null, { page }); 
    await And('The cart should be contain the products already added', null, { page }); 
    await And('I click on "Checkout" button', null, { page }); 
    await Then('I should be redirected to Checkout Page (step 1)', null, { page }); 
    await And('I enter First Name "John"', null, { page }); 
    await And('I enter Last Name "Doe"', null, { page }); 
    await And('I enter Zip/Postal Code "10001"', null, { page }); 
    await And('I click on "Continue" button', null, { page }); 
    await Then('I should be redirected to Checkout Overview Page (step 2)', null, { page }); 
    await And('I click on "Finish" button', null, { page }); 
    await Then('I should be redirected to Checkout Complete Page (step 3)', null, { page }); 
    await And('The order confirmation "Thank you for your order!" should be displayed', null, { page }); 
  });

  test('Checkout - Information : Required First Name', { tag: ['@checkout', '@smoke', '@e2e', '@positive', '@negative', '@validation', '@required', '@firstName'] }, async ({ Given, When, Then, And, page }) => { 
    await Given('I am on the login page', null, { page }); 
    await When('I enter valid credentials', null, { page }); 
    await Then('I should be redirected to the inventory page', null, { page }); 
    await And('I add multiple products from the inventory page', null, { page }); 
    await Then('The cart badge account should be equal to number of products added', null, { page }); 
    await And('I click on the cart link', null, { page }); 
    await Then('I should be redirected to the cart page', null, { page }); 
    await And('The cart should be contain the products already added', null, { page }); 
    await And('I click on "Checkout" button', null, { page }); 
    await Then('I should be redirected to Checkout Page (step 1)', null, { page }); 
    await And('I enter First Name ""', null, { page }); 
    await And('I enter Last Name "Doe"', null, { page }); 
    await And('I enter Zip/Postal Code "10001"', null, { page }); 
    await And('I click on "Continue" button', null, { page }); 
    await Then('The information error message "Error: First Name is required" is displayed', null, { page }); 
  });

});

// == technical section ==

test.beforeAll('BeforeAll Hooks', ({ $runBeforeAllHooks }) => $runBeforeAllHooks(test, {  }, bddFileData));
test.afterAll('AfterAll Hooks', ({ $registerAfterAllHooks }) => $registerAfterAllHooks(test, {  }, bddFileData));

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('tests\\BDD\\features\\checkout.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":8,"tags":["@checkout","@smoke","@e2e","@positive","@checkout1"],"steps":[{"pwStepLine":7,"gherkinStepLine":9,"keywordType":"Context","textWithKeyword":"Given I am on the login page","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":10,"keywordType":"Action","textWithKeyword":"When I enter valid credentials","stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":11,"keywordType":"Outcome","textWithKeyword":"Then I should be redirected to the inventory page","stepMatchArguments":[]},{"pwStepLine":10,"gherkinStepLine":12,"keywordType":"Outcome","textWithKeyword":"And I add any product from the inventory page","stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":13,"keywordType":"Outcome","textWithKeyword":"Then The cart badge account should be incremented","stepMatchArguments":[]},{"pwStepLine":12,"gherkinStepLine":14,"keywordType":"Outcome","textWithKeyword":"And I click on the cart link","stepMatchArguments":[]},{"pwStepLine":13,"gherkinStepLine":15,"keywordType":"Outcome","textWithKeyword":"Then I should be redirected to the cart page","stepMatchArguments":[]},{"pwStepLine":14,"gherkinStepLine":16,"keywordType":"Outcome","textWithKeyword":"And The cart should be contain the product already added","stepMatchArguments":[]},{"pwStepLine":15,"gherkinStepLine":17,"keywordType":"Outcome","textWithKeyword":"And I click on \"Checkout\" button","stepMatchArguments":[{"group":{"start":11,"value":"\"Checkout\"","children":[{"start":12,"value":"Checkout","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":16,"gherkinStepLine":18,"keywordType":"Outcome","textWithKeyword":"Then I should be redirected to Checkout Page (step 1)","stepMatchArguments":[{"group":{"start":46,"value":"1"},"parameterTypeName":"int"}]}]},
  {"pwTestLine":19,"pickleLine":21,"tags":["@checkout","@smoke","@e2e","@positive","@checkout2"],"steps":[{"pwStepLine":20,"gherkinStepLine":22,"keywordType":"Context","textWithKeyword":"Given I am on the login page","stepMatchArguments":[]},{"pwStepLine":21,"gherkinStepLine":23,"keywordType":"Action","textWithKeyword":"When I enter valid credentials","stepMatchArguments":[]},{"pwStepLine":22,"gherkinStepLine":24,"keywordType":"Outcome","textWithKeyword":"Then I should be redirected to the inventory page","stepMatchArguments":[]},{"pwStepLine":23,"gherkinStepLine":25,"keywordType":"Outcome","textWithKeyword":"And I add multiple products from the inventory page","stepMatchArguments":[]},{"pwStepLine":24,"gherkinStepLine":26,"keywordType":"Outcome","textWithKeyword":"Then The cart badge account should be equal to number of products added","stepMatchArguments":[]},{"pwStepLine":25,"gherkinStepLine":27,"keywordType":"Outcome","textWithKeyword":"And I click on the cart link","stepMatchArguments":[]},{"pwStepLine":26,"gherkinStepLine":28,"keywordType":"Outcome","textWithKeyword":"Then I should be redirected to the cart page","stepMatchArguments":[]},{"pwStepLine":27,"gherkinStepLine":29,"keywordType":"Outcome","textWithKeyword":"And The cart should be contain the products already added","stepMatchArguments":[]},{"pwStepLine":28,"gherkinStepLine":30,"keywordType":"Outcome","textWithKeyword":"And I click on \"Checkout\" button","stepMatchArguments":[{"group":{"start":11,"value":"\"Checkout\"","children":[{"start":12,"value":"Checkout","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":29,"gherkinStepLine":31,"keywordType":"Outcome","textWithKeyword":"Then I should be redirected to Checkout Page (step 1)","stepMatchArguments":[{"group":{"start":46,"value":"1"},"parameterTypeName":"int"}]}]},
  {"pwTestLine":32,"pickleLine":34,"tags":["@checkout","@smoke","@e2e","@positive","@checkout3"],"steps":[{"pwStepLine":33,"gherkinStepLine":35,"keywordType":"Context","textWithKeyword":"Given I am on the login page","stepMatchArguments":[]},{"pwStepLine":34,"gherkinStepLine":36,"keywordType":"Action","textWithKeyword":"When I enter valid credentials","stepMatchArguments":[]},{"pwStepLine":35,"gherkinStepLine":37,"keywordType":"Outcome","textWithKeyword":"Then I should be redirected to the inventory page","stepMatchArguments":[]},{"pwStepLine":36,"gherkinStepLine":38,"keywordType":"Outcome","textWithKeyword":"And I add multiple products from the inventory page","stepMatchArguments":[]},{"pwStepLine":37,"gherkinStepLine":39,"keywordType":"Outcome","textWithKeyword":"Then The cart badge account should be equal to number of products added","stepMatchArguments":[]},{"pwStepLine":38,"gherkinStepLine":40,"keywordType":"Outcome","textWithKeyword":"And I click on the cart link","stepMatchArguments":[]},{"pwStepLine":39,"gherkinStepLine":41,"keywordType":"Outcome","textWithKeyword":"Then I should be redirected to the cart page","stepMatchArguments":[]},{"pwStepLine":40,"gherkinStepLine":42,"keywordType":"Outcome","textWithKeyword":"And The cart should be contain the products already added","stepMatchArguments":[]},{"pwStepLine":41,"gherkinStepLine":43,"keywordType":"Outcome","textWithKeyword":"And I click on \"Checkout\" button","stepMatchArguments":[{"group":{"start":11,"value":"\"Checkout\"","children":[{"start":12,"value":"Checkout","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":42,"gherkinStepLine":44,"keywordType":"Outcome","textWithKeyword":"Then I should be redirected to Checkout Page (step 1)","stepMatchArguments":[{"group":{"start":46,"value":"1"},"parameterTypeName":"int"}]},{"pwStepLine":43,"gherkinStepLine":45,"keywordType":"Outcome","textWithKeyword":"And I enter First Name \"John\"","stepMatchArguments":[{"group":{"start":19,"value":"\"John\"","children":[{"start":20,"value":"John","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":44,"gherkinStepLine":46,"keywordType":"Outcome","textWithKeyword":"And I enter Last Name \"Doe\"","stepMatchArguments":[{"group":{"start":18,"value":"\"Doe\"","children":[{"start":19,"value":"Doe","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":45,"gherkinStepLine":47,"keywordType":"Outcome","textWithKeyword":"And I enter Zip/Postal Code \"10001\"","stepMatchArguments":[{"group":{"start":24,"value":"\"10001\"","children":[{"start":25,"value":"10001","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":46,"gherkinStepLine":48,"keywordType":"Outcome","textWithKeyword":"And I click on \"Continue\" button","stepMatchArguments":[{"group":{"start":11,"value":"\"Continue\"","children":[{"start":12,"value":"Continue","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":47,"gherkinStepLine":49,"keywordType":"Outcome","textWithKeyword":"Then I should be redirected to Checkout Overview Page (step 2)","stepMatchArguments":[{"group":{"start":55,"value":"2"},"parameterTypeName":"int"}]}]},
  {"pwTestLine":50,"pickleLine":52,"tags":["@checkout","@smoke","@e2e","@positive","@complete"],"steps":[{"pwStepLine":51,"gherkinStepLine":53,"keywordType":"Context","textWithKeyword":"Given I am on the login page","stepMatchArguments":[]},{"pwStepLine":52,"gherkinStepLine":54,"keywordType":"Action","textWithKeyword":"When I enter valid credentials","stepMatchArguments":[]},{"pwStepLine":53,"gherkinStepLine":55,"keywordType":"Outcome","textWithKeyword":"Then I should be redirected to the inventory page","stepMatchArguments":[]},{"pwStepLine":54,"gherkinStepLine":56,"keywordType":"Outcome","textWithKeyword":"And I add multiple products from the inventory page","stepMatchArguments":[]},{"pwStepLine":55,"gherkinStepLine":57,"keywordType":"Outcome","textWithKeyword":"Then The cart badge account should be equal to number of products added","stepMatchArguments":[]},{"pwStepLine":56,"gherkinStepLine":58,"keywordType":"Outcome","textWithKeyword":"And I click on the cart link","stepMatchArguments":[]},{"pwStepLine":57,"gherkinStepLine":59,"keywordType":"Outcome","textWithKeyword":"Then I should be redirected to the cart page","stepMatchArguments":[]},{"pwStepLine":58,"gherkinStepLine":60,"keywordType":"Outcome","textWithKeyword":"And The cart should be contain the products already added","stepMatchArguments":[]},{"pwStepLine":59,"gherkinStepLine":61,"keywordType":"Outcome","textWithKeyword":"And I click on \"Checkout\" button","stepMatchArguments":[{"group":{"start":11,"value":"\"Checkout\"","children":[{"start":12,"value":"Checkout","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":60,"gherkinStepLine":62,"keywordType":"Outcome","textWithKeyword":"Then I should be redirected to Checkout Page (step 1)","stepMatchArguments":[{"group":{"start":46,"value":"1"},"parameterTypeName":"int"}]},{"pwStepLine":61,"gherkinStepLine":63,"keywordType":"Outcome","textWithKeyword":"And I enter First Name \"John\"","stepMatchArguments":[{"group":{"start":19,"value":"\"John\"","children":[{"start":20,"value":"John","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":62,"gherkinStepLine":64,"keywordType":"Outcome","textWithKeyword":"And I enter Last Name \"Doe\"","stepMatchArguments":[{"group":{"start":18,"value":"\"Doe\"","children":[{"start":19,"value":"Doe","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":63,"gherkinStepLine":65,"keywordType":"Outcome","textWithKeyword":"And I enter Zip/Postal Code \"10001\"","stepMatchArguments":[{"group":{"start":24,"value":"\"10001\"","children":[{"start":25,"value":"10001","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":64,"gherkinStepLine":66,"keywordType":"Outcome","textWithKeyword":"And I click on \"Continue\" button","stepMatchArguments":[{"group":{"start":11,"value":"\"Continue\"","children":[{"start":12,"value":"Continue","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":65,"gherkinStepLine":67,"keywordType":"Outcome","textWithKeyword":"Then I should be redirected to Checkout Overview Page (step 2)","stepMatchArguments":[{"group":{"start":55,"value":"2"},"parameterTypeName":"int"}]},{"pwStepLine":66,"gherkinStepLine":68,"keywordType":"Outcome","textWithKeyword":"And I click on \"Finish\" button","stepMatchArguments":[{"group":{"start":11,"value":"\"Finish\"","children":[{"start":12,"value":"Finish","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":67,"gherkinStepLine":69,"keywordType":"Outcome","textWithKeyword":"Then I should be redirected to Checkout Complete Page (step 3)","stepMatchArguments":[{"group":{"start":55,"value":"3"},"parameterTypeName":"int"}]},{"pwStepLine":68,"gherkinStepLine":70,"keywordType":"Outcome","textWithKeyword":"And The order confirmation \"Thank you for your order!\" should be displayed","stepMatchArguments":[{"group":{"start":23,"value":"\"Thank you for your order!\"","children":[{"start":24,"value":"Thank you for your order!","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":71,"pickleLine":73,"tags":["@checkout","@smoke","@e2e","@positive","@negative","@validation","@required","@firstName"],"steps":[{"pwStepLine":72,"gherkinStepLine":74,"keywordType":"Context","textWithKeyword":"Given I am on the login page","stepMatchArguments":[]},{"pwStepLine":73,"gherkinStepLine":75,"keywordType":"Action","textWithKeyword":"When I enter valid credentials","stepMatchArguments":[]},{"pwStepLine":74,"gherkinStepLine":76,"keywordType":"Outcome","textWithKeyword":"Then I should be redirected to the inventory page","stepMatchArguments":[]},{"pwStepLine":75,"gherkinStepLine":77,"keywordType":"Outcome","textWithKeyword":"And I add multiple products from the inventory page","stepMatchArguments":[]},{"pwStepLine":76,"gherkinStepLine":78,"keywordType":"Outcome","textWithKeyword":"Then The cart badge account should be equal to number of products added","stepMatchArguments":[]},{"pwStepLine":77,"gherkinStepLine":79,"keywordType":"Outcome","textWithKeyword":"And I click on the cart link","stepMatchArguments":[]},{"pwStepLine":78,"gherkinStepLine":80,"keywordType":"Outcome","textWithKeyword":"Then I should be redirected to the cart page","stepMatchArguments":[]},{"pwStepLine":79,"gherkinStepLine":81,"keywordType":"Outcome","textWithKeyword":"And The cart should be contain the products already added","stepMatchArguments":[]},{"pwStepLine":80,"gherkinStepLine":82,"keywordType":"Outcome","textWithKeyword":"And I click on \"Checkout\" button","stepMatchArguments":[{"group":{"start":11,"value":"\"Checkout\"","children":[{"start":12,"value":"Checkout","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":81,"gherkinStepLine":83,"keywordType":"Outcome","textWithKeyword":"Then I should be redirected to Checkout Page (step 1)","stepMatchArguments":[{"group":{"start":46,"value":"1"},"parameterTypeName":"int"}]},{"pwStepLine":82,"gherkinStepLine":84,"keywordType":"Outcome","textWithKeyword":"And I enter First Name \"\"","stepMatchArguments":[{"group":{"start":19,"value":"\"\"","children":[{"start":20,"value":"","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":83,"gherkinStepLine":85,"keywordType":"Outcome","textWithKeyword":"And I enter Last Name \"Doe\"","stepMatchArguments":[{"group":{"start":18,"value":"\"Doe\"","children":[{"start":19,"value":"Doe","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":84,"gherkinStepLine":86,"keywordType":"Outcome","textWithKeyword":"And I enter Zip/Postal Code \"10001\"","stepMatchArguments":[{"group":{"start":24,"value":"\"10001\"","children":[{"start":25,"value":"10001","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":85,"gherkinStepLine":87,"keywordType":"Outcome","textWithKeyword":"And I click on \"Continue\" button","stepMatchArguments":[{"group":{"start":11,"value":"\"Continue\"","children":[{"start":12,"value":"Continue","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":86,"gherkinStepLine":88,"keywordType":"Outcome","textWithKeyword":"Then The information error message \"Error: First Name is required\" is displayed","stepMatchArguments":[{"group":{"start":30,"value":"\"Error: First Name is required\"","children":[{"start":31,"value":"Error: First Name is required","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
]; // bdd-data-end