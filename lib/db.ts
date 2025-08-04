import { PrismaClient } from "@prisma/client";

declare global {
  var prisma: PrismaClient | undefined;
}

export const db = globalThis.prisma || new PrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalThis.prisma = db;
}

// Fonctions utilitaires pour la base de données
export async function getFactures() {
  return await db.facture.findMany({
    include: {
      client: true,
      rappels: true,
    },
  });
}

export async function getFactureById(id: string) {
  return await db.facture.findUnique({
    where: { id },
    include: {
      client: true,
      rappels: true,
    },
  });
}

export async function getFacturesEnRetard() {
  const today = new Date();
  return await db.facture.findMany({
    where: {
      dateEcheance: {
        lt: today,
      },
      statut: {
        not: "PAID",
      },
    },
    include: {
      client: true,
      rappels: true,
    },
  });
}
