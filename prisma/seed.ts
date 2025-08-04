import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Début du seeding...");

  // Créer des clients d'exemple
  const client1 = await prisma.client.create({
    data: {
      nom: "Entreprise ABC",
      email: "contact@entreprise-abc.fr",
      telephone: "01 23 45 67 89",
    },
  });

  const client2 = await prisma.client.create({
    data: {
      nom: "Société XYZ",
      email: "factures@societe-xyz.com",
      telephone: "01 98 76 54 32",
    },
  });

  const client3 = await prisma.client.create({
    data: {
      nom: "SARL Martin",
      email: "martin@sarl-martin.fr",
    },
  });

  console.log("✅ Clients créés");

  // Créer des factures d'exemple
  const factures = await Promise.all([
    // Facture payée
    prisma.facture.create({
      data: {
        numero: "FAC-2024-001",
        dateEmission: new Date("2024-01-15"),
        dateEcheance: new Date("2024-02-15"),
        montant: 1250.0,
        statut: "PAID",
        description: "Prestation de développement web",
        clientId: client1.id,
      },
    }),

    // Facture en attente (pas encore échue)
    prisma.facture.create({
      data: {
        numero: "FAC-2024-002",
        dateEmission: new Date("2024-07-01"),
        dateEcheance: new Date("2024-08-15"),
        montant: 850.0,
        statut: "PENDING",
        description: "Maintenance site web - Juillet 2024",
        clientId: client2.id,
      },
    }),

    // Facture en retard (7 jours)
    prisma.facture.create({
      data: {
        numero: "FAC-2024-003",
        dateEmission: new Date("2024-06-15"),
        dateEcheance: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // Il y a 7 jours
        montant: 2100.0,
        statut: "OVERDUE",
        description: "Création d'application mobile",
        clientId: client3.id,
      },
    }),

    // Facture en retard (15 jours)
    prisma.facture.create({
      data: {
        numero: "FAC-2024-004",
        dateEmission: new Date("2024-06-01"),
        dateEcheance: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000), // Il y a 15 jours
        montant: 750.0,
        statut: "OVERDUE",
        description: "Consulting IT - Mai 2024",
        clientId: client1.id,
      },
    }),

    // Facture très en retard (35 jours)
    prisma.facture.create({
      data: {
        numero: "FAC-2024-005",
        dateEmission: new Date("2024-05-15"),
        dateEcheance: new Date(Date.now() - 35 * 24 * 60 * 60 * 1000), // Il y a 35 jours
        montant: 1680.0,
        statut: "OVERDUE",
        description: "Formation équipe développement",
        clientId: client2.id,
      },
    }),
  ]);

  console.log("✅ Factures créées");

  // Créer quelques rappels d'exemple
  await Promise.all([
    // Premier rappel pour FAC-2024-003
    prisma.rappel.create({
      data: {
        factureId: factures[2].id, // FAC-2024-003
        type: "PREMIER",
        statut: "ENVOYE",
        dateEnvoi: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // Il y a 1 jour
        message: "Premier rappel automatique envoyé",
      },
    }),

    // Premier et deuxième rappel pour FAC-2024-004
    prisma.rappel.create({
      data: {
        factureId: factures[3].id, // FAC-2024-004
        type: "PREMIER",
        statut: "ENVOYE",
        dateEnvoi: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000), // Il y a 8 jours
        message: "Premier rappel automatique envoyé",
      },
    }),

    prisma.rappel.create({
      data: {
        factureId: factures[3].id, // FAC-2024-004
        type: "DEUXIEME",
        statut: "ENVOYE",
        dateEnvoi: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // Il y a 1 jour
        message: "Deuxième rappel automatique envoyé",
      },
    }),

    // Tous les rappels pour FAC-2024-005
    prisma.rappel.create({
      data: {
        factureId: factures[4].id, // FAC-2024-005
        type: "PREMIER",
        statut: "ENVOYE",
        dateEnvoi: new Date(Date.now() - 28 * 24 * 60 * 60 * 1000), // Il y a 28 jours
        message: "Premier rappel automatique envoyé",
      },
    }),

    prisma.rappel.create({
      data: {
        factureId: factures[4].id, // FAC-2024-005
        type: "DEUXIEME",
        statut: "ENVOYE",
        dateEnvoi: new Date(Date.now() - 21 * 24 * 60 * 60 * 1000), // Il y a 21 jours
        message: "Deuxième rappel automatique envoyé",
      },
    }),

    prisma.rappel.create({
      data: {
        factureId: factures[4].id, // FAC-2024-005
        type: "FINAL",
        statut: "ENVOYE",
        dateEnvoi: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), // Il y a 5 jours
        message: "Rappel final envoyé",
      },
    }),
  ]);

  console.log("✅ Rappels créés");

  console.log("🎉 Seeding terminé avec succès!");
  console.log(`
📊 Données créées :
- ${await prisma.client.count()} clients
- ${await prisma.facture.count()} factures
- ${await prisma.rappel.count()} rappels
  `);
}

main()
  .catch((e) => {
    console.error("❌ Erreur durant le seeding:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
