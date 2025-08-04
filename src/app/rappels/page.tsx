export default function RappelsPage() {
  // Données mockées pour l'exemple
  const rappels = [
    {
      id: "1",
      facture: { numero: "FAC-2024-001", client: { nom: "Entreprise ABC" } },
      type: "PREMIER",
      dateEnvoi: new Date("2024-08-01"),
      statut: "ENVOYE",
    },
    {
      id: "2",
      facture: { numero: "FAC-2024-002", client: { nom: "Société XYZ" } },
      type: "DEUXIEME",
      dateEnvoi: new Date("2024-07-28"),
      statut: "ENVOYE",
    },
    {
      id: "3",
      facture: { numero: "FAC-2024-003", client: { nom: "SARL Martin" } },
      type: "FINAL",
      dateEnvoi: new Date("2024-07-25"),
      statut: "ECHEC",
    },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold">Historique des Rappels</h1>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium">
          ⚡ Vérifier maintenant
        </button>
      </div>

      {/* Statistiques des rappels */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold text-gray-600">Total rappels</h3>
          <p className="text-3xl font-bold text-blue-600">{rappels.length}</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold text-gray-600">
            Premiers rappels
          </h3>
          <p className="text-3xl font-bold text-yellow-600">
            {rappels.filter((r) => r.type === "PREMIER").length}
          </p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold text-gray-600">
            Rappels finaux
          </h3>
          <p className="text-3xl font-bold text-red-600">
            {rappels.filter((r) => r.type === "FINAL").length}
          </p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold text-gray-600">Échecs</h3>
          <p className="text-3xl font-bold text-gray-600">
            {rappels.filter((r) => r.statut === "ECHEC").length}
          </p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-xl font-semibold">Rappels récents</h2>
        </div>

        {rappels.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <p>Aucun rappel envoyé.</p>
            <p className="text-sm mt-2">
              Les rappels apparaîtront ici une fois envoyés.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Facture
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Client
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Type de rappel
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date d&apos;envoi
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
                {rappels.map((rappel) => (
                  <tr key={rappel.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {rappel.facture.numero}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {rappel.facture.client.nom}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          rappel.type === "PREMIER"
                            ? "bg-yellow-100 text-yellow-800"
                            : rappel.type === "DEUXIEME"
                            ? "bg-orange-100 text-orange-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {rappel.type === "PREMIER"
                          ? "1er rappel"
                          : rappel.type === "DEUXIEME"
                          ? "2ème rappel"
                          : "Rappel final"}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {rappel.dateEnvoi.toLocaleDateString("fr-FR")}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          rappel.statut === "ENVOYE"
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {rappel.statut === "ENVOYE" ? "Envoyé" : "Échec"}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                      <button className="text-blue-600 hover:text-blue-900 bg-blue-50 hover:bg-blue-100 px-3 py-1 rounded">
                        Voir facture
                      </button>
                      {rappel.statut === "ECHEC" && (
                        <button className="text-orange-600 hover:text-orange-900 bg-orange-50 hover:bg-orange-100 px-3 py-1 rounded">
                          Renvoyer
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
