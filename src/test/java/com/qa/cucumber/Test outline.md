BDD (Behavior Driven Development) means we describe how the software should behave in plain English.
Business people, developers and testers all understand it.

Cucumber is a free tool that runs tests written in Gherkin language.
A feature file (plain text) is linked to Java code with Step Definitions.
Works with Selenium, REST Assured, Appium and more. Languages: Java, JS, Ruby.
(Feature File ----> Step Definitions ----> Selenium/API Code ----> Result Report)

It's a Behavior Development test tool (BDD).
Cucumber is a software tool used by computer programmers used for testing the developed software's.
It runs automated acceptance test written in BDD.

Feature File: exp, login.feature
The Feature can be defined as a standalone unit or functionality of a project.
This file, which Cucumber tests are written in Gherkin syntax.
It's favorable that should be a separate feature file, for each feature under test.
One can create as many feature files as needed. To have an organized structure, each
feature should have one feature file.
Example of few Gherkin keywords:
 Background
 But
 *
 Scenario Outline
 Examples

User Story Format:
As a (role), I want (goal), so that (benefit).
Example, As a User, I want to log in, so I can see my orders.
Story from Google.com:
Card Template:
As a _____________ T want to _____________ So that ______________.
Acceptance criteria:
- Verify that ...


StepDefinitions:
Cucumber execute each piece of code or function that explain the scenario defined in the feature file.
Steps definition file stores the mapping between each step of the scenario defined 
in the feature file with a code of function to be executed.
So, now when Cucumber executes a step of the scenario mentioned in the feature file, it
scans the step definition file and figures out which function is to be called.



Why teams use it:
Everyone understands the tests. They are living documentation.
Clear rules before code starting. Fewer misunderstandings.
Scenarios are reusable. One step can be used many times.
Test results are easy to read for non-technical people.

Limits:
Extra-Layer to maintain. Not needed for small unit tests.
Bad steps become long and messy. Good writing needs practice.

BDD is a process (talk before you code). Cucumber is just a tool that supports BDD. Do not say they are the same thing.


Popular BDD tools: Cucumber (Java,JS), SpecFlow (.NET), Behave (Python).
A feature file can also be a requirement document for the team.
------------------------------------------------------------------------------------------------------------------------
### Strengths:
- Scenarios in plain language that product owners can read and challenge, so acceptance criteria and tests stay the same artefact.
  سيناريوهات بلغة بسيطة يمكن لمالكي المنتجات قراءتها والطعن فيها، بحيث تظل معايير القبول والاختبارات كما هي.
- Cucumber expressions such as {int} and {string} turn step next into typed arguments without hand-written regular expressions.
- On the JVM it runs as JUnit Platform engine, so Maven, Gradle and IDEs discover scenarios natively.
- Tag expressions select suites at run time, for example @smoke and not @wip, without separate runner classes.
- Free under MIT, community owned since December 2024, with no paid tier holding features back.

### Weaknesses:
- Every scenario needs glue code, so automating tests nobody outside QA reads costs double for no benefit.
- Step libraries drift into ambiguity and hidden shared state unless someone actively curates them.
  تتجه مكتبات الخطوات نحو الغموض والحالة المشتركة المخفية ما لم يقم شخص ما بتنظيمها بشكل فعال
- Cucumber-JVM 8 requires Java 17 and deprecates the JUnit 4 and TestNG runners many tutorials still use.
  يتطلب Cucumber-JVM 8 الإصدار Java 17 ويتخلى عن JUnit 4 و TestNG runners التي لا تزال العديد من البرامج التعليمية تستخدمها.
- The built-in HTML report is a single page; living documentation and trends need Serenity BDD or a test management tool
  يتكون تقرير HTML المدمج من صفحة واحدة؛ أما التوثيق الحي والاتجاهات فتتطلب Serenity BDD أو أداة لإدارة الاختبارات.
------------------------------------------------------------------------------------------------------------------------
mvn test "-Dcucumber.filter.tags=@smoke"
mvn test "-Dcucumber.filter.tags=@negative"

mvn test -Dcucumber.filter.tags="@swagLabsLogin"

# run these 3 scenarios in the same cmd ligne
mvn clean test "-Dcucumber.filter.tags=@smoke or @negative or @inventory"
