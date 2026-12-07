:: Node is a JavaScript runtime built on Chrome's V8 JavaScript engine. 
:: It allows developers to run JavaScript code on the server side, enabling the creation of scalable and high-performance web applications.
:: It has a rich ecosystem of libraries and modules available through npm (Node Package Manager), which simplifies the development process.


:: NPM
:: It is a package manager for JavaScript that comes bundled with Node.js. 
:: It allows developers to easily install, share, and manage dependencies for their projects.

:: Step 1: Install Node.js and NPM
:: Installation of Node.js and NPM can be done from the official Node.js website (https:::nodejs.org/).

:: Help to check the installed version of Node.js
node --version 
:: Help to check the installed version of NPM
npm --version  


:: Step 2: Initialize a new Node.js project

:: To create a new Node.js project, navigate to your project directory in the terminal and run the following command:
npm init
:: Quickly create a package.json file with default settings by using:
npm init -y

:: Step 3: Install dependencies
:: To install a dependency, use the following command:
:: npm install <package-name> 
npm install express

:: INFO: All packages installed using npm are saved in the node_modules directory, and their details are recorded in the package.json file.
:: INFO: We only Ship the package.json file to production, not the node_modules directory. 
:: INFO: The node_modules directory can be recreated by running npm install in the project directory.

Step 4: Uninstall dependencies
:: To uninstall a dependency, use the following command:
:: npm uninstall <package-name>
npm uninstall express
