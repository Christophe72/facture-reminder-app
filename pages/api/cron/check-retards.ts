import { NextRequest, NextResponse } from "next/server";
import { checkFacturesEnRetard } from "../../../lib/reminders";

export async function GET(request: NextRequest) {
  try {
    // Vérifier que la requête provient d'un cron job Vercel
    const authHeader = request.headers.get("authorization");
    if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
      return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
    }

    console.log("Début de la vérification des factures en retard...");

    const result = await checkFacturesEnRetard();

    if (result.success) {
      console.log(
        `Vérification terminée. ${result.processed} factures traitées.`
      );
      return NextResponse.json({
        success: true,
        message: `${result.processed} factures en retard traitées`,
        timestamp: new Date().toISOString(),
      });
    } else {
      console.error("Erreur lors de la vérification:", result.error);
      return NextResponse.json(
        {
          success: false,
          error: result.error,
          timestamp: new Date().toISOString(),
        },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error("Erreur dans le cron job:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Erreur interne du serveur",
        timestamp: new Date().toISOString(),
      },
      { status: 500 }
    );
  }
}

// Permettre également les requêtes POST pour les tests
export async function POST(request: NextRequest) {
  return GET(request);
}
