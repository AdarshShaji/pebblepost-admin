@echo off
echo Starting ContentCraft AI Development Server...
echo.
echo Make sure you have installed dependencies:
echo npm install
echo.
echo Starting the development server...
cd /d "%~dp0"
npm run dev
pause