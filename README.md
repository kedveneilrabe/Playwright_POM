------------
Prerequisite
------------

1. Node.js
2. VS Code (IDE)
3. Playwright


In command prompt check if installed
node -v
npm -v

-----------------------------------
If above mentioned is not installed
-----------------------------------

- Install Node.js
  https://nodejs.org/en/download

- Open new command prompt and check 
  node -v
  npm -v
*Should now display a version

- Install IDE
  https://code.visualstudio.com/


  
--------------------------------------------
How to run using this Playwright framework?
--------------------------------------------
- Extract the file or clone from this link https://github.com/kedveneilrabe/Playwright_POM.git
- In VS Code, click File then Open Folder and locate the file
- In VS code, open terminal (Ctrl + j)
 Note: ensure that the directory is correct
- Run the command and enter
  npm init playwright@latest

Will be asked by the ff: 
-Do you want to use TypeScript or JavaScript? 
  Choose: TypeScript
- Where to put your end-to-end tests? 
  Type: tests
- Add a GitHub Actions workflow? (Y/n) 
  Type: true
- Install Playwright browsers (can be done manually via 'npx playwright install')? (Y/n)
  Type: true
- playwright.config.ts already exists. Override it? (y/N) ·
     Type: false
- playwright.yml already exists. Override it? (y/N) 
  Type: false


After installation run this command from the VS code terminal

npx playwright test --project=chromium --grep "@Smoke" --headed

To view report
npx playwright show-report



----------------------------------------------
Folder Structure
----------------------------------------------
├── pages/             # Page Object Model classes
├── fixtures/          # Fixtures for browser and page setup
├── utilities/         # Reusable utility functions (click, fill, assert)
├── testdata/          # Test data files (todos, arrays)
├── tests/             # Test scripts (TC01, TC02, TC03)
├── playwright.config.ts
├── package.json
└── README.md



**** For any concern ****
Please email me at kedveneilrabe@gmail.com
Thanks!
