# Application de Rappel de Factures

Une application Next.js pour gérer automatiquement les rappels de paiement des factures en retard.

## 🏗️ Structure du projet

```
├── src/app/
│   ├── page.tsx                  → Dashboard principal
│   ├── layout.tsx               → Layout global de l'application
│   ├── clients/page.tsx         → Gestion des clients
│   ├── factures/page.tsx        → Liste des factures
│   ├── rappels/page.tsx         → Historique des rappels
│   └── facture/
│       └── [id]/page.tsx        → Détail d'une facture
├── src/components/
│   └── Navbar.tsx               → Barre de navigation
├── lib/
│   ├── db.ts                    → Accès à la base de données avec Prisma
│   └── reminders.ts             → Logique de gestion des rappels
├── pages/api/
│   └── cron/check-retards.ts    → API pour le cron job de vérification
├── prisma/
│   ├── schema.prisma            → Modèle de base de données
│   ├── seed.ts                  → Script de données d'exemple
│   └── migrations/              → Migrations de la base de données
├── utils/
│   └── mail.ts                  → Utilitaires d'envoi d'emails
└── .vercel/crons.json           → Configuration des tâches planifiées
```

## 🚀 Fonctionnalités

- **Dashboard** : Vue d'ensemble des factures et statistiques
- **Gestion des factures** : Création, modification et suivi des factures
- **Rappels automatiques** : Système de rappels par email programmés
- **Historique** : Suivi des rappels envoyés pour chaque facture
- **Cron jobs** : Vérification automatique quotidienne des retards

## 📋 Types de rappels

1. **Premier rappel** : 7 jours après l'échéance
2. **Deuxième rappel** : 14 jours après l'échéance
3. **Rappel final** : 30 jours après l'échéance

## 🛠️ Installation

1. **Cloner le projet**

   ```bash
   git clone <votre-repo>
   cd facture-reminder-app
   ```

2. **Installer les dépendances**

   ```bash
   npm install
   # ou
   yarn install
   # ou
   pnpm install
   ```

3. **Configurer les variables d'environnement**

   ```bash
   cp .env.example .env.local
   ```

   Puis éditer `.env.local` avec vos vraies valeurs.

4. **Configurer la base de données**

   ```bash
   npm run db:migrate
   npm run db:generate
   # Optionnel: Ajouter des données d'exemple
   npm run db:seed
   ```

5. **Lancer l'application**

   ```bash
   npm run dev
   # L'application sera disponible sur http://localhost:3000
   ```

## 📧 Configuration Email

L'application utilise nodemailer pour l'envoi d'emails. Configurez les variables suivantes dans `.env.local` :

```env
# Configuration SMTP pour l'envoi d'emails
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-app-password

# Email d'expéditeur
FROM_EMAIL=noreply@votre-entreprise.com

# Secret pour les cron jobs Vercel
CRON_SECRET=your-secret-key-here
```

## ⏰ Cron Jobs

Le fichier `.vercel/crons.json` configure une tâche quotidienne à 9h00 :

```json
{
  "crons": [
    {
      "path": "/api/cron/check-retards",
      "schedule": "0 9 * * *"
    }
  ]
}
```

## 🗄️ Base de données

Le projet utilise **Prisma** avec **SQLite** pour le développement (facilité de mise en place) et peut être configuré avec **PostgreSQL** pour la production.

Le schéma Prisma définit trois modèles principaux :

- **Client** : Informations des clients (nom, email, téléphone)
- **Facture** : Détails des factures avec statuts (PENDING, PAID, OVERDUE, CANCELLED)
- **Rappel** : Historique des rappels envoyés (PREMIER, DEUXIEME, FINAL)

### Scripts disponibles

```bash
npm run db:migrate     # Exécuter les migrations
npm run db:generate    # Générer le client Prisma
npm run db:studio      # Ouvrir Prisma Studio
npm run db:seed        # Ajouter des données d'exemple
```

## 🔐 Sécurité

- Les cron jobs sont protégés par un token secret (`CRON_SECRET`)
- Validation des données d'entrée
- Gestion des erreurs pour éviter les fuites d'informations

## 📱 API Endpoints

- `GET/POST /api/cron/check-retards` : Vérification des factures en retard (protégé par CRON_SECRET)

## 🛠️ Technologies utilisées

- **Frontend** : Next.js 15.4.5, React 19, TypeScript, Tailwind CSS
- **Backend** : Next.js API Routes, Prisma ORM
- **Base de données** : SQLite (dev) / PostgreSQL (production)
- **Email** : Nodemailer
- **Déploiement** : Vercel avec cron jobs
- **Outils** : ESLint, TypeScript, date-fns

## 🚀 Déploiement

L'application est optimisée pour **Vercel** avec :

- Configuration des cron jobs automatique via `.vercel/crons.json`
- Variables d'environnement sécurisées
- Base de données PostgreSQL recommandée pour la production
- Build automatique avec Turbopack pour le développement

### Configuration pour la production

1. Créer un compte Vercel et connecter le repository
2. Configurer les variables d'environnement dans Vercel :
   - `DATABASE_URL` (PostgreSQL)
   - `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`
   - `FROM_EMAIL`
   - `CRON_SECRET`
3. Le fichier `.vercel/crons.json` configure automatiquement les tâches planifiées

## 🔧 Développement

Pour ajouter de nouvelles fonctionnalités :

1. **Modèles de données** : Modifier `prisma/schema.prisma` puis `npm run db:migrate`
2. **Logique métier** : Ajouter dans `lib/` (db.ts, reminders.ts)
3. **API Routes** : Créer dans `pages/api/`
4. **Interface** : Composants dans `src/app/` et `src/components/`
5. **Utilitaires** : Fonctions helper dans `utils/`

### Scripts de développement

```bash
npm run dev          # Lancer en mode développement avec Turbopack
npm run build        # Build de production
npm run start        # Lancer la version de production
npm run lint         # Linter le code
```

## 📝 TODO

- [ ] ✅ Interface d'administration pour gérer les factures (pages créées)
- [ ] Templates d'emails personnalisables
- [ ] Intégration avec des APIs de facturation externes
- [ ] Rapports et analytics avancés
- [ ] Notifications SMS (optionnel)
- [ ] Tests unitaires et e2e
- [ ] Documentation API avec Swagger
- [ ] Système d'authentification complet
- [ ] Export PDF des factures
- [ ] Tableau de bord avec graphiques

## 🤝 Contribution

1. Fork le projet
2. Créer une branche feature (`git checkout -b feature/AmazingFeature`)
3. Commit les changements (`git commit -m 'Add some AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request
# facture-reminder-app 
