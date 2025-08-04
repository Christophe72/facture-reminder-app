import { notFound } from "next/navigation";
import Link from "next/link";

interface FactureDetailProps {
  params: Promise<{ id: string }>;
}

export default async function FactureDetail({ params }: FactureDetailProps) {
  const { id } = await params;

  // TODO: Récupérer les données de la facture depuis la base de données
  // const facture = await getFactureById(id)

  // if (!facture) {
  //   notFound()
  // }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumb et navigation */}
      <div className="flex items-center mb-6">
        <Link
          href="/factures"
          className="text-blue-600 hover:text-blue-800 flex items-center"
        >
          <svg
            className="w-4 h-4 mr-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Retour aux factures
        </Link>
        <span className="mx-2 text-gray-500">/</span>
        <span className="text-gray-700">Facture #{id}</span>
      </div>

      <h1 className="text-3xl font-bold mb-6">Détail de la facture #{id}</h1>

      <div className="bg-white shadow-md rounded-lg p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h2 className="text-xl font-semibold mb-4">
              Informations de la facture
            </h2>
            {/* TODO: Afficher les détails de la facture */}
            <p>Numéro: {id}</p>
            <p>Date d&apos;émission: --</p>
            <p>Date d&apos;échéance: --</p>
            <p>Montant: --</p>
            <p>Statut: --</p>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-4">Client</h2>
            {/* TODO: Afficher les informations du client */}
            <p>Nom: --</p>
            <p>Email: --</p>
            <p>Téléphone: --</p>
          </div>
        </div>

        <div className="mt-6">
          <h2 className="text-xl font-semibold mb-4">Historique des rappels</h2>
          {/* TODO: Afficher l'historique des rappels */}
          <p className="text-gray-500">Aucun rappel envoyé pour le moment</p>
        </div>
      </div>
    </div>
  );
}
