import Link from "next/link";
import { getFactures } from "../../../lib/db";

export default async function FacturesPage() {
  // TODO: Décommenter quand la base de données sera configurée
  // const factures = await getFactures()

  // Données mockées pour l'exemple
  const factures = [
    {
      id: "1",
      numero: "FAC-2024-001",
      client: { nom: "Entreprise ABC" },
      montant: 1250.0,
      dateEcheance: new Date("2024-08-15"),
      statut: "PENDING",
    },
    {
      id: "2",
      numero: "FAC-2024-002",
      client: { nom: "Société XYZ" },
      montant: 850.0,
      dateEcheance: new Date("2024-07-20"),
      statut: "OVERDUE",
    },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold">Gestion des Factures</h1>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium">
          + Nouvelle Facture
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-xl font-semibold">Liste des factures</h2>
        </div>

        {factures.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <p>Aucune facture trouvée.</p>
            <p className="text-sm mt-2">
              Créez votre première facture pour commencer.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Numéro
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Client
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Montant
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Échéance
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Statut
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {factures.map((facture) => (
                  <tr key={facture.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {facture.numero}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {facture.client.nom}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium">
                      {facture.montant.toFixed(2)}€
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {facture.dateEcheance.toLocaleDateString("fr-FR")}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          facture.statut === "PAID"
                            ? "bg-green-100 text-green-800"
                            : facture.statut === "OVERDUE"
                            ? "bg-red-100 text-red-800"
                            : "bg-yellow-100 text-yellow-800"
                        }`}
                      >
                        {facture.statut === "PAID"
                          ? "Payée"
                          : facture.statut === "OVERDUE"
                          ? "En retard"
                          : "En attente"}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                      <Link
                        href={`/facture/${facture.id}`}
                        className="text-blue-600 hover:text-blue-900 bg-blue-50 hover:bg-blue-100 px-3 py-1 rounded"
                      >
                        Voir
                      </Link>
                      <button className="text-green-600 hover:text-green-900 bg-green-50 hover:bg-green-100 px-3 py-1 rounded">
                        Modifier
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Statistiques rapides */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold text-gray-600">
            Total factures
          </h3>
          <p className="text-3xl font-bold text-blue-600">{factures.length}</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold text-gray-600">En retard</h3>
          <p className="text-3xl font-bold text-red-600">
            {factures.filter((f) => f.statut === "OVERDUE").length}
          </p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold text-gray-600">Montant total</h3>
          <p className="text-3xl font-bold text-green-600">
            {factures.reduce((sum, f) => sum + f.montant, 0).toFixed(2)}€
          </p>
        </div>
      </div>
    </div>
  );
}
