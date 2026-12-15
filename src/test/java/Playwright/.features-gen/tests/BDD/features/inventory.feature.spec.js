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

  test('Products are displayed sorted by name (A to Z)', { tag: ['@inventory', '@positive', '@sort', '@ascending'] }, async ({ Given, When, Then, And, page }) => { 
    await Given('I am on the login page', null, { page }); 
    await When('I enter valid credentials', null, { page }); 
    await Then('I should be redirected to the inventory page', null, { page }); 
    await And('the sort option "Name (A to Z)" should be selected by default', null, { page }); 
    await And('the product names should be sorted in ascending order', null, { page }); 
  });

  test('Products are displayed sorted by name (Z to A)', { tag: ['@inventory', '@positive', '@sort', '@descending'] }, async ({ Given, When, Then, And, page }) => { 
    await Given('I am on the login page', null, { page }); 
    await When('I enter valid credentials', null, { page }); 
    await Then('I should be redirected to the inventory page', null, { page }); 
    await And('the sort option "Name (Z to A)" should be selected', null, { page }); 
    await And('the product names should be sorted in descending order', null, { page }); 
  });

  test('Products are displayed sorted by Price (low to high)', { tag: ['@inventory', '@positive', '@sort', '@ascending', '@prices'] }, async ({ Given, When, Then, And, page }) => { 
    await Given('I am on the login page', null, { page }); 
    await When('I enter valid credentials', null, { page }); 
    await Then('I should be redirected to the inventory page', null, { page }); 
    await And('the sort option "Price (low to high)" should be selected', null, { page }); 
    await And('the product prices should be sorted in ascending order', null, { page }); 
  });

  test('Products are displayed sorted by Price (high to tow)', { tag: ['@inventory', '@positive', '@sort', '@descending', '@prices'] }, async ({ Given, When, Then, And, page }) => { 
    await Given('I am on the login page', null, { page }); 
    await When('I enter valid credentials', null, { page }); 
    await Then('I should be redirected to the inventory page', null, { page }); 
    await And('the sort option "Price (high to low)" should be selected', null, { page }); 
    await And('the product prices should be sorted in descending order', null, { page }); 
  });

  test('Footer - persistence of copy', { tag: ['@inventory', '@positive', '@footer'] }, async ({ Given, When, Then, And, page }) => { 
    await Given('I am on the login page', null, { page }); 
    await When('I enter valid credentials', null, { page }); 
    await Then('I should be redirected to the inventory page', null, { page }); 
    await And('The footer copy should display the exact text "© 2026 Sauce Labs. All Rights Reserved. Terms of Service | Privacy Policy"', null, { page }); 
  });

  test('Footer - persistence of social media', { tag: ['@inventory', '@positive', '@footer', '@social1'] }, async ({ Given, When, Then, And, page }) => { 
    await Given('I am on the login page', null, { page }); 
    await When('I enter valid credentials', null, { page }); 
    await Then('I should be redirected to the inventory page', null, { page }); 
    await And('each social link should have to the exact text', null, { page }); 
  });

  test('Footer - persistence of social media pages', { tag: ['@inventory', '@positive', '@footer', '@social2'] }, async ({ Given, When, Then, And, context, page }) => { 
    await Given('I am on the login page', null, { page }); 
    await When('I enter valid credentials', null, { page }); 
    await Then('I should be redirected to the inventory page', null, { page }); 
    await And('each social link should redirect to the exact page', null, { context, page }); 
  });

  test('Details of each product', { tag: ['@inventory', '@positive', '@details'] }, async ({ Given, When, Then, And, page }) => { 
    await Given('I am on the login page', null, { page }); 
    await When('I enter valid credentials', null, { page }); 
    await Then('I should be redirected to the inventory page', null, { page }); 
    await And('each product should display the expected details name, description, price, image and "Add to cart" button', null, { page }); 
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
  {"pwTestLine":24,"pickleLine":23,"tags":["@inventory","@positive","@sort","@ascending"],"steps":[{"pwStepLine":25,"gherkinStepLine":24,"keywordType":"Context","textWithKeyword":"Given I am on the login page","stepMatchArguments":[]},{"pwStepLine":26,"gherkinStepLine":25,"keywordType":"Action","textWithKeyword":"When I enter valid credentials","stepMatchArguments":[]},{"pwStepLine":27,"gherkinStepLine":26,"keywordType":"Outcome","textWithKeyword":"Then I should be redirected to the inventory page","stepMatchArguments":[]},{"pwStepLine":28,"gherkinStepLine":27,"keywordType":"Outcome","textWithKeyword":"And the sort option \"Name (A to Z)\" should be selected by default","stepMatchArguments":[{"group":{"start":16,"value":"\"Name (A to Z)\"","children":[{"start":17,"value":"Name (A to Z)","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":29,"gherkinStepLine":28,"keywordType":"Outcome","textWithKeyword":"And the product names should be sorted in ascending order","stepMatchArguments":[]}]},
  {"pwTestLine":32,"pickleLine":31,"tags":["@inventory","@positive","@sort","@descending"],"steps":[{"pwStepLine":33,"gherkinStepLine":32,"keywordType":"Context","textWithKeyword":"Given I am on the login page","stepMatchArguments":[]},{"pwStepLine":34,"gherkinStepLine":33,"keywordType":"Action","textWithKeyword":"When I enter valid credentials","stepMatchArguments":[]},{"pwStepLine":35,"gherkinStepLine":34,"keywordType":"Outcome","textWithKeyword":"Then I should be redirected to the inventory page","stepMatchArguments":[]},{"pwStepLine":36,"gherkinStepLine":35,"keywordType":"Outcome","textWithKeyword":"And the sort option \"Name (Z to A)\" should be selected","stepMatchArguments":[{"group":{"start":16,"value":"\"Name (Z to A)\"","children":[{"start":17,"value":"Name (Z to A)","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":37,"gherkinStepLine":36,"keywordType":"Outcome","textWithKeyword":"And the product names should be sorted in descending order","stepMatchArguments":[]}]},
  {"pwTestLine":40,"pickleLine":39,"tags":["@inventory","@positive","@sort","@ascending","@prices"],"steps":[{"pwStepLine":41,"gherkinStepLine":40,"keywordType":"Context","textWithKeyword":"Given I am on the login page","stepMatchArguments":[]},{"pwStepLine":42,"gherkinStepLine":41,"keywordType":"Action","textWithKeyword":"When I enter valid credentials","stepMatchArguments":[]},{"pwStepLine":43,"gherkinStepLine":42,"keywordType":"Outcome","textWithKeyword":"Then I should be redirected to the inventory page","stepMatchArguments":[]},{"pwStepLine":44,"gherkinStepLine":43,"keywordType":"Outcome","textWithKeyword":"And the sort option \"Price (low to high)\" should be selected","stepMatchArguments":[{"group":{"start":16,"value":"\"Price (low to high)\"","children":[{"start":17,"value":"Price (low to high)","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":45,"gherkinStepLine":44,"keywordType":"Outcome","textWithKeyword":"And the product prices should be sorted in ascending order","stepMatchArguments":[]}]},
  {"pwTestLine":48,"pickleLine":47,"tags":["@inventory","@positive","@sort","@descending","@prices"],"steps":[{"pwStepLine":49,"gherkinStepLine":48,"keywordType":"Context","textWithKeyword":"Given I am on the login page","stepMatchArguments":[]},{"pwStepLine":50,"gherkinStepLine":49,"keywordType":"Action","textWithKeyword":"When I enter valid credentials","stepMatchArguments":[]},{"pwStepLine":51,"gherkinStepLine":50,"keywordType":"Outcome","textWithKeyword":"Then I should be redirected to the inventory page","stepMatchArguments":[]},{"pwStepLine":52,"gherkinStepLine":51,"keywordType":"Outcome","textWithKeyword":"And the sort option \"Price (high to low)\" should be selected","stepMatchArguments":[{"group":{"start":16,"value":"\"Price (high to low)\"","children":[{"start":17,"value":"Price (high to low)","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":53,"gherkinStepLine":52,"keywordType":"Outcome","textWithKeyword":"And the product prices should be sorted in descending order","stepMatchArguments":[]}]},
  {"pwTestLine":56,"pickleLine":55,"tags":["@inventory","@positive","@footer"],"steps":[{"pwStepLine":57,"gherkinStepLine":56,"keywordType":"Context","textWithKeyword":"Given I am on the login page","stepMatchArguments":[]},{"pwStepLine":58,"gherkinStepLine":57,"keywordType":"Action","textWithKeyword":"When I enter valid credentials","stepMatchArguments":[]},{"pwStepLine":59,"gherkinStepLine":58,"keywordType":"Outcome","textWithKeyword":"Then I should be redirected to the inventory page","stepMatchArguments":[]},{"pwStepLine":60,"gherkinStepLine":59,"keywordType":"Outcome","textWithKeyword":"And The footer copy should display the exact text \"© 2026 Sauce Labs. All Rights Reserved. Terms of Service | Privacy Policy\"","stepMatchArguments":[{"group":{"start":46,"value":"\"© 2026 Sauce Labs. All Rights Reserved. Terms of Service | Privacy Policy\"","children":[{"start":47,"value":"© 2026 Sauce Labs. All Rights Reserved. Terms of Service | Privacy Policy","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":63,"pickleLine":62,"tags":["@inventory","@positive","@footer","@social1"],"steps":[{"pwStepLine":64,"gherkinStepLine":63,"keywordType":"Context","textWithKeyword":"Given I am on the login page","stepMatchArguments":[]},{"pwStepLine":65,"gherkinStepLine":64,"keywordType":"Action","textWithKeyword":"When I enter valid credentials","stepMatchArguments":[]},{"pwStepLine":66,"gherkinStepLine":65,"keywordType":"Outcome","textWithKeyword":"Then I should be redirected to the inventory page","stepMatchArguments":[]},{"pwStepLine":67,"gherkinStepLine":66,"keywordType":"Outcome","textWithKeyword":"And each social link should have to the exact text","stepMatchArguments":[]}]},
  {"pwTestLine":70,"pickleLine":69,"tags":["@inventory","@positive","@footer","@social2"],"steps":[{"pwStepLine":71,"gherkinStepLine":70,"keywordType":"Context","textWithKeyword":"Given I am on the login page","stepMatchArguments":[]},{"pwStepLine":72,"gherkinStepLine":71,"keywordType":"Action","textWithKeyword":"When I enter valid credentials","stepMatchArguments":[]},{"pwStepLine":73,"gherkinStepLine":72,"keywordType":"Outcome","textWithKeyword":"Then I should be redirected to the inventory page","stepMatchArguments":[]},{"pwStepLine":74,"gherkinStepLine":73,"keywordType":"Outcome","textWithKeyword":"And each social link should redirect to the exact page","stepMatchArguments":[]}]},
  {"pwTestLine":77,"pickleLine":76,"tags":["@inventory","@positive","@details"],"steps":[{"pwStepLine":78,"gherkinStepLine":77,"keywordType":"Context","textWithKeyword":"Given I am on the login page","stepMatchArguments":[]},{"pwStepLine":79,"gherkinStepLine":78,"keywordType":"Action","textWithKeyword":"When I enter valid credentials","stepMatchArguments":[]},{"pwStepLine":80,"gherkinStepLine":79,"keywordType":"Outcome","textWithKeyword":"Then I should be redirected to the inventory page","stepMatchArguments":[]},{"pwStepLine":81,"gherkinStepLine":80,"keywordType":"Outcome","textWithKeyword":"And each product should display the expected details name, description, price, image and \"Add to cart\" button","stepMatchArguments":[{"group":{"start":85,"value":"\"Add to cart\"","children":[{"start":86,"value":"Add to cart","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
]; // bdd-data-end