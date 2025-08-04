@echo off
echo Initialisation du repository Git pour facture-reminder-app
echo.

echo Ajout du titre au README.md...
echo # facture-reminder-app >> README.md

echo Initialisation du repository Git...
git init

echo Ajout des fichiers au staging...
git add .

echo Premier commit...
git commit -m "first commit"

echo Configuration de la branche principale...
git branch -M main

echo Ajout du remote origin...
git remote add origin https://github.com/Christophe72/facture-reminder-app.git

echo Push vers GitHub...
git push -u origin main

echo.
echo Repository Git initialisé avec succès !
echo Le projet est maintenant disponible sur : https://github.com/Christophe72/facture-reminder-app
pause
