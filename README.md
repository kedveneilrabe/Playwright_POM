-------------------
**Prerequisites**
-------------------
Before running the tests, make sure you have:

- Node.js (version >= 18) installed  
- npm (comes with Node.js)  
- A terminal/command prompt for running commands  
- IDE (recommended to use Visual Studio Code)
- Playwright installed

You can check versions with:

```command prompt
node -v
npm -v

-------------------------
If above mentioned is not installed
--------------------------

- Install Node.js
  https://nodejs.org/en/download

- Open new command prompt and check 
  node -v
  npm -v

- Install IDE
  https://code.visualstudio.com/


---------------------------
Run the test
---------------------------

- Clone the repository
or load the folder from the VS Code
- Open the terminal (Ctrl + j) in VS Code
  Note: directory should be the folder of the framework
- Run the command and enter
 npm init playwright@latest
- Select Typescript
- Run the test 
  npx playwright test --project=chromium --grep "@Smoke" --headed


  



