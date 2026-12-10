// Generated from: tests\BDD\features\login.feature
import { test } from "playwright-bdd";

test.describe('Swag labs Login', () => {

  test('Valid user login', { tag: ['@login', '@smoke', '@positive'] }, async ({ Given, When, Then, page }) => { 
    await Given('I am on the login page', null, { page }); 
    await When('I enter valid credentials', null, { page }); 
    await Then('I should be redirected to the inventory page', null, { page }); 
  });

  test('Invalid user login', { tag: ['@login', '@negative', '@invalid-login'] }, async ({ Given, When, Then, And, page }) => { 
    await Given('I am on the login page', null, { page }); 
    await When('I enter username "standard_user" and a password "secret_sau"', null, { page }); 
    await And('I click in Login button', null, { page }); 
    await Then('The sign-in error "Epic sadface: Username and password do not match any user in this service" is displayed', null, { page }); 
  });

  test.describe('Invalid user login with various credentials', () => {

    test('Example #1', { tag: ['@login', '@negative', '@outline'] }, async ({ Given, When, Then, And, page }) => { 
      await Given('I am on the login page', null, { page }); 
      await When('I enter username "unknown_user" and a password "secret_sauce"', null, { page }); 
      await And('I click in Login button', null, { page }); 
      await Then('The sign-in error "Epic sadface: Username and password do not match any user in this service" is displayed', null, { page }); 
    });

    test('Example #2', { tag: ['@login', '@negative', '@outline'] }, async ({ Given, When, Then, And, page }) => { 
      await Given('I am on the login page', null, { page }); 
      await When('I enter username "standard_user" and a password "secret_sau"', null, { page }); 
      await And('I click in Login button', null, { page }); 
      await Then('The sign-in error "Epic sadface: Username and password do not match any user in this service" is displayed', null, { page }); 
    });

    test('Example #3', { tag: ['@login', '@negative', '@outline'] }, async ({ Given, When, Then, And, page }) => { 
      await Given('I am on the login page', null, { page }); 
      await When('I enter username "locked_out_user" and a password "secret_sauce"', null, { page }); 
      await And('I click in Login button', null, { page }); 
      await Then('The sign-in error "Epic sadface: Sorry, this user has been locked out." is displayed', null, { page }); 
    });

    test('Example #4', { tag: ['@login', '@negative', '@outline'] }, async ({ Given, When, Then, And, page }) => { 
      await Given('I am on the login page', null, { page }); 
      await When('I enter username "" and a password ""', null, { page }); 
      await And('I click in Login button', null, { page }); 
      await Then('The sign-in error "Epic sadface: Username is required" is displayed', null, { page }); 
    });

    test('Example #5', { tag: ['@login', '@negative', '@outline'] }, async ({ Given, When, Then, And, page }) => { 
      await Given('I am on the login page', null, { page }); 
      await When('I enter username "standard_user" and a password ""', null, { page }); 
      await And('I click in Login button', null, { page }); 
      await Then('The sign-in error "Epic sadface: Password is required" is displayed', null, { page }); 
    });

    test('Example #6', { tag: ['@login', '@negative', '@outline'] }, async ({ Given, When, Then, And, page }) => { 
      await Given('I am on the login page', null, { page }); 
      await When('I enter username "" and a password "secret_sauce"', null, { page }); 
      await And('I click in Login button', null, { page }); 
      await Then('The sign-in error "Epic sadface: Username is required" is displayed', null, { page }); 
    });

  });

  test('Swag Labs logo is displayed', { tag: ['@login', '@ui'] }, async ({ Given, Then, page }) => { 
    await Given('I am on the login page', null, { page }); 
    await Then('The logo "Swag Labs" should be visible', null, { page }); 
  });

  test('Swag Labs accepted username and password are displayed', { tag: ['@login', '@ui', '@list'] }, async ({ Given, Then, And, page }) => { 
    await Given('I am on the login page', null, { page }); 
    await Then('List of accepted username should be visible', null, { page }); 
    await And('List of accepted username should have a correct title', null, { page }); 
    await And('List of accepted password should be visible', null, { page }); 
    await And('List of accepted password should have a correct title', null, { page }); 
  });

});

// == technical section ==

test.beforeAll('BeforeAll Hooks', ({ $runBeforeAllHooks }) => $runBeforeAllHooks(test, {  }, bddFileData));
test.afterAll('AfterAll Hooks', ({ $registerAfterAllHooks }) => $registerAfterAllHooks(test, {  }, bddFileData));

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('tests\\BDD\\features\\login.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":5,"tags":["@login","@smoke","@positive"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given I am on the login page","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":7,"keywordType":"Action","textWithKeyword":"When I enter valid credentials","stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":8,"keywordType":"Outcome","textWithKeyword":"Then I should be redirected to the inventory page","stepMatchArguments":[]}]},
  {"pwTestLine":12,"pickleLine":11,"tags":["@login","@negative","@invalid-login"],"steps":[{"pwStepLine":13,"gherkinStepLine":12,"keywordType":"Context","textWithKeyword":"Given I am on the login page","stepMatchArguments":[]},{"pwStepLine":14,"gherkinStepLine":13,"keywordType":"Action","textWithKeyword":"When I enter username \"standard_user\" and a password \"secret_sau\"","stepMatchArguments":[{"group":{"start":17,"value":"\"standard_user\"","children":[{"start":18,"value":"standard_user","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"},{"group":{"start":48,"value":"\"secret_sau\"","children":[{"start":49,"value":"secret_sau","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":15,"gherkinStepLine":14,"keywordType":"Action","textWithKeyword":"And I click in Login button","stepMatchArguments":[]},{"pwStepLine":16,"gherkinStepLine":15,"keywordType":"Outcome","textWithKeyword":"Then The sign-in error \"Epic sadface: Username and password do not match any user in this service\" is displayed","stepMatchArguments":[{"group":{"start":18,"value":"\"Epic sadface: Username and password do not match any user in this service\"","children":[{"start":19,"value":"Epic sadface: Username and password do not match any user in this service","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":21,"pickleLine":26,"tags":["@login","@negative","@outline"],"steps":[{"pwStepLine":22,"gherkinStepLine":19,"keywordType":"Context","textWithKeyword":"Given I am on the login page","stepMatchArguments":[]},{"pwStepLine":23,"gherkinStepLine":20,"keywordType":"Action","textWithKeyword":"When I enter username \"unknown_user\" and a password \"secret_sauce\"","stepMatchArguments":[{"group":{"start":17,"value":"\"unknown_user\"","children":[{"start":18,"value":"unknown_user","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"},{"group":{"start":47,"value":"\"secret_sauce\"","children":[{"start":48,"value":"secret_sauce","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":24,"gherkinStepLine":21,"keywordType":"Action","textWithKeyword":"And I click in Login button","stepMatchArguments":[]},{"pwStepLine":25,"gherkinStepLine":22,"keywordType":"Outcome","textWithKeyword":"Then The sign-in error \"Epic sadface: Username and password do not match any user in this service\" is displayed","stepMatchArguments":[{"group":{"start":18,"value":"\"Epic sadface: Username and password do not match any user in this service\"","children":[{"start":19,"value":"Epic sadface: Username and password do not match any user in this service","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":28,"pickleLine":27,"tags":["@login","@negative","@outline"],"steps":[{"pwStepLine":29,"gherkinStepLine":19,"keywordType":"Context","textWithKeyword":"Given I am on the login page","stepMatchArguments":[]},{"pwStepLine":30,"gherkinStepLine":20,"keywordType":"Action","textWithKeyword":"When I enter username \"standard_user\" and a password \"secret_sau\"","stepMatchArguments":[{"group":{"start":17,"value":"\"standard_user\"","children":[{"start":18,"value":"standard_user","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"},{"group":{"start":48,"value":"\"secret_sau\"","children":[{"start":49,"value":"secret_sau","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":31,"gherkinStepLine":21,"keywordType":"Action","textWithKeyword":"And I click in Login button","stepMatchArguments":[]},{"pwStepLine":32,"gherkinStepLine":22,"keywordType":"Outcome","textWithKeyword":"Then The sign-in error \"Epic sadface: Username and password do not match any user in this service\" is displayed","stepMatchArguments":[{"group":{"start":18,"value":"\"Epic sadface: Username and password do not match any user in this service\"","children":[{"start":19,"value":"Epic sadface: Username and password do not match any user in this service","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":35,"pickleLine":28,"tags":["@login","@negative","@outline"],"steps":[{"pwStepLine":36,"gherkinStepLine":19,"keywordType":"Context","textWithKeyword":"Given I am on the login page","stepMatchArguments":[]},{"pwStepLine":37,"gherkinStepLine":20,"keywordType":"Action","textWithKeyword":"When I enter username \"locked_out_user\" and a password \"secret_sauce\"","stepMatchArguments":[{"group":{"start":17,"value":"\"locked_out_user\"","children":[{"start":18,"value":"locked_out_user","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"},{"group":{"start":50,"value":"\"secret_sauce\"","children":[{"start":51,"value":"secret_sauce","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":38,"gherkinStepLine":21,"keywordType":"Action","textWithKeyword":"And I click in Login button","stepMatchArguments":[]},{"pwStepLine":39,"gherkinStepLine":22,"keywordType":"Outcome","textWithKeyword":"Then The sign-in error \"Epic sadface: Sorry, this user has been locked out.\" is displayed","stepMatchArguments":[{"group":{"start":18,"value":"\"Epic sadface: Sorry, this user has been locked out.\"","children":[{"start":19,"value":"Epic sadface: Sorry, this user has been locked out.","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":42,"pickleLine":29,"tags":["@login","@negative","@outline"],"steps":[{"pwStepLine":43,"gherkinStepLine":19,"keywordType":"Context","textWithKeyword":"Given I am on the login page","stepMatchArguments":[]},{"pwStepLine":44,"gherkinStepLine":20,"keywordType":"Action","textWithKeyword":"When I enter username \"\" and a password \"\"","stepMatchArguments":[{"group":{"start":17,"value":"\"\"","children":[{"start":18,"value":"","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"},{"group":{"start":35,"value":"\"\"","children":[{"start":36,"value":"","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":45,"gherkinStepLine":21,"keywordType":"Action","textWithKeyword":"And I click in Login button","stepMatchArguments":[]},{"pwStepLine":46,"gherkinStepLine":22,"keywordType":"Outcome","textWithKeyword":"Then The sign-in error \"Epic sadface: Username is required\" is displayed","stepMatchArguments":[{"group":{"start":18,"value":"\"Epic sadface: Username is required\"","children":[{"start":19,"value":"Epic sadface: Username is required","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":49,"pickleLine":30,"tags":["@login","@negative","@outline"],"steps":[{"pwStepLine":50,"gherkinStepLine":19,"keywordType":"Context","textWithKeyword":"Given I am on the login page","stepMatchArguments":[]},{"pwStepLine":51,"gherkinStepLine":20,"keywordType":"Action","textWithKeyword":"When I enter username \"standard_user\" and a password \"\"","stepMatchArguments":[{"group":{"start":17,"value":"\"standard_user\"","children":[{"start":18,"value":"standard_user","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"},{"group":{"start":48,"value":"\"\"","children":[{"start":49,"value":"","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":52,"gherkinStepLine":21,"keywordType":"Action","textWithKeyword":"And I click in Login button","stepMatchArguments":[]},{"pwStepLine":53,"gherkinStepLine":22,"keywordType":"Outcome","textWithKeyword":"Then The sign-in error \"Epic sadface: Password is required\" is displayed","stepMatchArguments":[{"group":{"start":18,"value":"\"Epic sadface: Password is required\"","children":[{"start":19,"value":"Epic sadface: Password is required","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":56,"pickleLine":31,"tags":["@login","@negative","@outline"],"steps":[{"pwStepLine":57,"gherkinStepLine":19,"keywordType":"Context","textWithKeyword":"Given I am on the login page","stepMatchArguments":[]},{"pwStepLine":58,"gherkinStepLine":20,"keywordType":"Action","textWithKeyword":"When I enter username \"\" and a password \"secret_sauce\"","stepMatchArguments":[{"group":{"start":17,"value":"\"\"","children":[{"start":18,"value":"","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"},{"group":{"start":35,"value":"\"secret_sauce\"","children":[{"start":36,"value":"secret_sauce","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":59,"gherkinStepLine":21,"keywordType":"Action","textWithKeyword":"And I click in Login button","stepMatchArguments":[]},{"pwStepLine":60,"gherkinStepLine":22,"keywordType":"Outcome","textWithKeyword":"Then The sign-in error \"Epic sadface: Username is required\" is displayed","stepMatchArguments":[{"group":{"start":18,"value":"\"Epic sadface: Username is required\"","children":[{"start":19,"value":"Epic sadface: Username is required","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":65,"pickleLine":34,"tags":["@login","@ui"],"steps":[{"pwStepLine":66,"gherkinStepLine":35,"keywordType":"Context","textWithKeyword":"Given I am on the login page","stepMatchArguments":[]},{"pwStepLine":67,"gherkinStepLine":36,"keywordType":"Outcome","textWithKeyword":"Then The logo \"Swag Labs\" should be visible","stepMatchArguments":[{"group":{"start":9,"value":"\"Swag Labs\"","children":[{"start":10,"value":"Swag Labs","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":70,"pickleLine":39,"tags":["@login","@ui","@list"],"steps":[{"pwStepLine":71,"gherkinStepLine":40,"keywordType":"Context","textWithKeyword":"Given I am on the login page","stepMatchArguments":[]},{"pwStepLine":72,"gherkinStepLine":41,"keywordType":"Outcome","textWithKeyword":"Then List of accepted username should be visible","stepMatchArguments":[]},{"pwStepLine":73,"gherkinStepLine":42,"keywordType":"Outcome","textWithKeyword":"And List of accepted username should have a correct title","stepMatchArguments":[]},{"pwStepLine":74,"gherkinStepLine":43,"keywordType":"Outcome","textWithKeyword":"And List of accepted password should be visible","stepMatchArguments":[]},{"pwStepLine":75,"gherkinStepLine":44,"keywordType":"Outcome","textWithKeyword":"And List of accepted password should have a correct title","stepMatchArguments":[]}]},
]; // bdd-data-end