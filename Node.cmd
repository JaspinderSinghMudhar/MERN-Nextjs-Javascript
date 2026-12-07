@echo off
:: ============================================================================
:: Node.js & NPM (Node Package Manager) Overview
:: ============================================================================
::
:: Node.js:
::   - A JavaScript runtime built on Chrome's V8 JavaScript engine.
::   - Allows developers to run JavaScript on the server side to build
::     scalable, high-performance web applications.
::   - Features a rich ecosystem of libraries and modules via npm, which
::     simplifies the development process.
::
:: NPM (Node Package Manager):
::   - The default package manager for JavaScript, bundled with Node.js.
::   - Allows developers to easily install, share, and manage project
::     dependencies.

:: ----------------------------------------------------------------------------
:: Step 1: Install Node.js and NPM
:: ----------------------------------------------------------------------------
:: Download and install from the official website: https://nodejs.org/

:: Check the installed version of Node.js
node --version

:: Check the installed version of NPM
npm --version

:: ----------------------------------------------------------------------------
:: Step 2: Initialize a New Node.js Project
:: ----------------------------------------------------------------------------
:: Navigate to your project directory in the terminal and run:
npm init

:: Or quickly generate a package.json file with default settings:
npm init -y

:: ----------------------------------------------------------------------------
:: Step 3: Install Dependencies
:: ----------------------------------------------------------------------------
:: Syntax: npm install <package-name>
npm install express

:: [INFO] Key Dependency Notes:
::   1. Installed packages are saved in the "node_modules" directory, and
::      their metadata is recorded in "package.json".
::   2. Only ship "package.json" (not "node_modules") to production or Git.
::   3. Recreate "node_modules" anytime by running "npm install" in the
::      project directory.

:: ----------------------------------------------------------------------------
:: Step 4: Uninstall Dependencies
:: ----------------------------------------------------------------------------
:: Syntax: npm uninstall <package-name>
npm uninstall express