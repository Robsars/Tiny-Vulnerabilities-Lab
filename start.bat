@echo off
echo ============================================
echo   Tiny Vulnerable Lab - Node.js Starter
echo ============================================
echo.

IF NOT EXIST node_modules (
    echo [*] Installing dependencies with npm install...
    npm install
) ELSE (
    echo [*] Dependencies already installed. Skipping npm install.
)

echo.
echo [*] Starting development server on http://localhost:3000
echo.

npm start
