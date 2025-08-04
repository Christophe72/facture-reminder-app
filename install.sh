#!/bin/bash

echo "🚀 Installation de l'application de rappel de factures"
echo "=================================================="

# Vérifier si Node.js est installé
if ! command -v node &> /dev/null; then
    echo "❌ Node.js n'est pas installé. Veuillez l'installer d'abord."
    exit 1
fi

# Vérifier si npm est installé
if ! command -v npm &> /dev/null; then
    echo "❌ npm n'est pas installé. Veuillez l'installer d'abord."
    exit 1
fi

echo "✅ Node.js et npm sont installés"

# Installer les dépendances
echo "📦 Installation des dépendances..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ Erreur lors de l'installation des dépendances"
    exit 1
fi

echo "✅ Dépendances installées"

# Copier le fichier d'environnement
if [ ! -f .env.local ]; then
    echo "📝 Création du fichier .env.local..."
    cp .env.example .env.local
    echo "⚠️  IMPORTANT: Éditez le fichier .env.local avec vos vraies valeurs"
else
    echo "✅ Le fichier .env.local existe déjà"
fi

# Générer le client Prisma
echo "🔧 Génération du client Prisma..."
npx prisma generate

if [ $? -ne 0 ]; then
    echo "❌ Erreur lors de la génération du client Prisma"
    exit 1
fi

echo "✅ Client Prisma généré"

echo ""
echo "🎉 Installation terminée avec succès!"
echo ""
echo "📋 Prochaines étapes:"
echo "1. Éditez .env.local avec vos vraies valeurs (base de données, SMTP, etc.)"
echo "2. Configurez votre base de données PostgreSQL"
echo "3. Exécutez: npm run db:migrate"
echo "4. (Optionnel) Ajoutez des données de test: npm run db:seed"
echo "5. Lancez l'application: npm run dev"
echo ""
echo "📖 Documentation complète dans README.md"
