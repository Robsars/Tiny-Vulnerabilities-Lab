@echo off
echo ============================================
echo   Tiny Vulnerable Lab v2 - Starter
echo ============================================
echo.

IF NOT EXIST node_modules (
    echo [*] Installing Node dependencies with npm install...
    npm install
) ELSE (
    echo [*] Node dependencies already installed. Skipping npm install.
)

echo.
echo [*] Starting Node server on http://localhost:3000
echo.

npm start
