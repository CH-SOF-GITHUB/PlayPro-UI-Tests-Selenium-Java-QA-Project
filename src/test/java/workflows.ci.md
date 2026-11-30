### cypress-ci.yml:
#name: Cypress Tests with Artifacts
#
#on: [ push ]
#
#jobs:
#  Cypress-Test:
#    runs-on: ubuntu-latest
#    steps:
#      # Étape 1 : Récupérer le code source
#      - name: Checkout GitCode
#        uses: actions/checkout@v4
#
#      # Étape 3 : Exécuter les tests Cypress
#      - name: Run Cypress Tests
#        uses: cypress-io/github-action@v6
#        with:
#          # Spécifiez le chemin vers vos fichiers de test Cypress: npx cypress run --spec 'cypress/e2e/play/pro/v3/*.cy.js'
#          working-directory: src/test/java/Cypress
#          command: npx cypress run --spec 'cypress/e2e/play/pro/v3/booking/undatedTickets/booking1_test_spec.cy.js'
#          browser: chrome
#
#      # Étape 4 : Télécharger les captures d'écran en cas d'échec
#      - name: Upload Cypress screenshots
#        uses: actions/upload-artifact@v4
#        if: failure()
#        with:
#          name: cypress-screenshots
#          path: src/test/java/Cypress/cypress/screenshots
#
#      # Étape 5 : Télécharger les vidéos des tests
#      - name: Upload Cypress Videos
#        uses: actions/upload-artifact@v4
#        if: always()
#        with:
#          name: cypress-videos
#          path: src/test/java/Cypress/cypress/videos


### main.yml:
#name: Java Selenium TestNG + Cucumber - Xray
#
#on:
#  workflow_dispatch:
#    inputs:
#      testExecKey:
#        description: 'Test Execution key from Xray'
#        required: true
#        type: string
#
#      projectKey:
#        description: 'Jira/Xray project key'
#        required: true
#        type: string
#
#jobs:
#  build:
#    runs-on: ubuntu-latest
#
#    steps:
#
#      # 1. Checkout repository
#      - name: Checkout repository
#        uses: actions/checkout@v4
#
#      # 2. Setup Java 17
#      - name: Setup Java 17
#        uses: actions/setup-java@v5
#        with:
#          distribution: temurin
#          java-version: '17'
#          cache: maven
#
#      # 3. Run All Tests (TestNG + Cucumber)
#      - name: Run Tests
#        continue-on-error: true
#        run: |
#          mvn clean test \
#            -Dsurefire.suiteXmlFiles=src/test/resources/xml/testng.xml
#
#      # 4. Check Xray secrets
#      - name: Check Xray secrets
#        if: always()
#        run: |
#          if [ -z "${{ secrets.XRAY_CLIENT_ID }}" ]; then
#            echo "ERROR: XRAY_CLIENT_ID is missing"
#            exit 1
#          fi
#          if [ -z "${{ secrets.XRAY_CLIENT_SECRET }}" ]; then
#            echo "ERROR: XRAY_CLIENT_SECRET is missing"
#            exit 1
#          fi
#
#      # 5. Import ONLY Classic TestNG Results to Xray
#      - name: Import TestNG results to Xray
#        if: always()
#        uses: mikepenz/xray-action@v4
#        with:
#          username: ${{ secrets.XRAY_CLIENT_ID }}
#          password: ${{ secrets.XRAY_CLIENT_SECRET }}
#          testFormat: "testng"
#          testPaths: "**/target/surefire-reports/testng-results.xml"
#          testExecKey: ${{ inputs.testExecKey }}
#          projectKey: ${{ inputs.projectKey }}
#
#      # 6. Import Cucumber BDD Results to Xray (Lié via @XQDP-76)
#      - name: Import Cucumber results to Xray
#        if: always()
#        uses: mikepenz/xray-action@v4
#        with:
#          username: ${{ secrets.XRAY_CLIENT_ID }}
#          password: ${{ secrets.XRAY_CLIENT_SECRET }}
#          testFormat: "cucumber"
#          testPaths: "**/target/cucumber-report.json"
#          testExecKey: ${{ inputs.testExecKey }}
#          projectKey: ${{ inputs.projectKey }}
#
#      # 7. Upload Artifacts
#      - name: Upload Reports
#        if: always()
#        uses: actions/upload-artifact@v4
#        with:
#          name: all-test-reports
#          path: |
#            target/surefire-reports/
#            target/cucumber-report.json
#            target/cucumber-report.html


### qodana_code_quality.yml:
##-------------------------------------------------------------------------------#
##            Discover all capabilities of Qodana in our documentation           #
##             https://www.jetbrains.com/help/qodana/about-qodana.html           #
##-------------------------------------------------------------------------------#
#
#name: Qodana
#on:
#  workflow_dispatch:
#  pull_request:
#  push:
#    branches:
#      - main
#
#jobs:
#  qodana:
#    runs-on: ubuntu-latest
#    permissions:
#      contents: write
#      pull-requests: write
#      checks: write
#    steps:
#      - uses: actions/checkout@v4
#        with:
#          ref: ${{ github.event.pull_request.head.sha }}
#          fetch-depth: 0
#      - name: 'Qodana Scan'
#        uses: JetBrains/qodana-action@v2026.2
#        env:
#          QODANA_TOKEN: ${{ secrets.QODANA_TOKEN }}
#        with:
#          # When pr-mode is set to true, Qodana analyzes only the files that have been changed
#          pr-mode: false
#          use-caches: true
#          post-pr-comment: true
#          use-annotations: true
#          # Upload Qodana results (SARIF, other artifacts, logs) as an artifact to the job
#          upload-result: false
#          # quick-fixes available in Ultimate and Ultimate Plus plans
#          push-fixes: 'none'
