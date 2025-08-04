@echo off
echo 🚀 Installation de l'application de rappel de factures
echo ==================================================

REM Vérifier si Node.js est installé
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js n'est pas installé. Veuillez l'installer d'abord.
    pause
    exit /b 1
)

REM Vérifier si npm est installé  
npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ npm n'est pas installé. Veuillez l'installer d'abord.
    pause
    exit /b 1
)

echo ✅ Node.js et npm sont installés

REM Installer les dépendances
echo 📦 Installation des dépendances...
call npm install

if %errorlevel% neq 0 (
    echo ❌ Erreur lors de l'installation des dépendances
    pause
    exit /b 1
)

echo ✅ Dépendances installées

REM Copier le fichier d'environnement
if not exist .env.local (
    echo 📝 Création du fichier .env.local...
    copy .env.example .env.local
    echo ⚠️  IMPORTANT: Éditez le fichier .env.local avec vos vraies valeurs
) else (
    echo ✅ Le fichier .env.local existe déjà
)

REM Générer le client Prisma
echo 🔧 Génération du client Prisma...
call npx prisma generate

if %errorlevel% neq 0 (
    echo ❌ Erreur lors de la génération du client Prisma
    pause
    exit /b 1
)

echo ✅ Client Prisma généré

echo.
echo 🎉 Installation terminée avec succès!
echo.
echo 📋 Prochaines étapes:
echo 1. Éditez .env.local avec vos vraies valeurs (base de données, SMTP, etc.)
echo 2. Configurez votre base de données PostgreSQL
echo 3. Exécutez: npm run db:migrate
echo 4. (Optionnel) Ajoutez des données de test: npm run db:seed
echo 5. Lancez l'application: npm run dev
echo.
echo 📖 Documentation complète dans README.md

pause
