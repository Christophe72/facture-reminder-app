import { db, getFacturesEnRetard } from "./db";
import { sendReminderEmail } from "../utils/mail";

// Type pour facture avec relations (tel que retourné par getFacturesEnRetard)
type FactureAvecRelations = Awaited<ReturnType<typeof getFacturesEnRetard>>[0];

export async function checkFacturesEnRetard() {
  try {
    const facturesEnRetard = await getFacturesEnRetard();

    for (const facture of facturesEnRetard) {
      await processFactureRetard(facture);
    }

    return { success: true, processed: facturesEnRetard.length };
  } catch (error) {
    console.error(
      "Erreur lors de la vérification des factures en retard:",
      error
    );
    return {
      success: false,
      error: error instanceof Error ? error.message : "Erreur inconnue",
    };
  }
}

async function processFactureRetard(facture: FactureAvecRelations) {
  const joursRetard = Math.floor(
    (new Date().getTime() - facture.dateEcheance.getTime()) /
      (1000 * 60 * 60 * 24)
  );

  // Déterminer le type de rappel à envoyer
  const typeRappel = determineTypeRappel(joursRetard, facture.rappels);

  if (typeRappel && shouldSendReminder(facture, typeRappel)) {
    await envoyerRappel(facture, typeRappel);
  }
}

function determineTypeRappel(
  joursRetard: number,
  rappelsExistants: FactureAvecRelations["rappels"]
): "PREMIER" | "DEUXIEME" | "FINAL" | null {
  const rappelsEnvoyes = rappelsExistants.filter((r) => r.statut === "ENVOYE");

  // Premier rappel : 7 jours après échéance
  if (joursRetard >= 7 && !rappelsEnvoyes.some((r) => r.type === "PREMIER")) {
    return "PREMIER";
  }

  // Deuxième rappel : 14 jours après échéance
  if (joursRetard >= 14 && !rappelsEnvoyes.some((r) => r.type === "DEUXIEME")) {
    return "DEUXIEME";
  }

  // Rappel final : 30 jours après échéance
  if (joursRetard >= 30 && !rappelsEnvoyes.some((r) => r.type === "FINAL")) {
    return "FINAL";
  }

  return null;
}

function shouldSendReminder(
  facture: FactureAvecRelations,
  typeRappel: "PREMIER" | "DEUXIEME" | "FINAL"
): boolean {
  // Éviter d'envoyer plusieurs rappels du même type le même jour
  const today = new Date();
  const rappelsDuJour = facture.rappels.filter(
    (r) =>
      r.type === typeRappel &&
      r.dateEnvoi.toDateString() === today.toDateString()
  );

  return rappelsDuJour.length === 0;
}

async function envoyerRappel(
  facture: FactureAvecRelations,
  typeRappel: "PREMIER" | "DEUXIEME" | "FINAL"
) {
  try {
    // Envoyer l'email de rappel
    const emailEnvoye = await sendReminderEmail(facture, typeRappel);

    if (emailEnvoye) {
      // Enregistrer le rappel dans la base de données
      await db.rappel.create({
        data: {
          factureId: facture.id,
          type: typeRappel,
          statut: "ENVOYE",
          dateEnvoi: new Date(),
        },
      });

      console.log(
        `Rappel ${typeRappel} envoyé pour la facture ${facture.numero}`
      );
    } else {
      // Enregistrer l'échec
      await db.rappel.create({
        data: {
          factureId: facture.id,
          type: typeRappel,
          statut: "ECHEC",
          dateEnvoi: new Date(),
        },
      });
    }
  } catch (error) {
    console.error(
      `Erreur lors de l'envoi du rappel pour la facture ${facture.numero}:`,
      error
    );
  }
}

export async function getStatistiquesRappels() {
  const rappels = await db.rappel.findMany({
    include: {
      facture: {
        include: {
          client: true,
        },
      },
    },
  });

  return {
    total: rappels.length,
    envoyes: rappels.filter((r) => r.statut === "ENVOYE").length,
    echecs: rappels.filter((r) => r.statut === "ECHEC").length,
    parType: {
      PREMIER: rappels.filter((r) => r.type === "PREMIER").length,
      DEUXIEME: rappels.filter((r) => r.type === "DEUXIEME").length,
      FINAL: rappels.filter((r) => r.type === "FINAL").length,
    },
  };
}
