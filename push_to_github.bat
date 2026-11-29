@echo off
cd /d "%~dp0"
echo ====================================================
echo   Pushing CalmSpace to Anuj's GitHub Repository
echo ====================================================
echo.

git remote remove origin 2>nul
git remote add origin https://github.com/Anuj-pratap-singh-bhadauriya/CalmSpace_Therapy_App.git

echo Adding files...
git add .

echo Committing changes...
git commit -m "feat: complete CalmSpace app with email auth, dark mode, breathing timer and team contributors"

echo Setting branch to main...
git branch -M main

echo Pushing to GitHub...
git push -u origin main

echo.
echo ====================================================
echo   All Done! Check your repo on GitHub:
echo   https://github.com/Anuj-pratap-singh-bhadauriya/CalmSpace_Therapy_App
echo ====================================================
pause
