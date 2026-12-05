@echo off
title Deploy Shivam & Purnima Wedding Website to GitHub Pages
echo ========================================================
echo   SHIVAM & PURNIMA WEDDING INVITATION CARD - DEPLOYMENT
echo   Repository: https://github.com/rahul2003-debug-code/shivam
echo ========================================================
echo.

echo [1/4] Checking Git Status...
git status
echo.

echo [2/4] Adding and committing changes...
git add .
git commit -m "Royal wedding invitation web card for Shivam & Purnima (11 Dec 2026)"
echo.

echo [3/4] Pushing to GitHub (main branch)...
git push -u origin main
echo.

echo [4/4] Building and deploying to GitHub Pages (gh-pages)...
call npm run deploy
echo.

echo ========================================================
echo   DEPLOYMENT FINISHED!
echo   Website URL: https://rahul2003-debug-code.github.io/shivam/
echo ========================================================
pause
