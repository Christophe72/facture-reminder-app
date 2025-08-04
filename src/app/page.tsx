import Link from "next/link";
// import { getFactures, getFacturesEnRetard } from '../lib/db'
// import { getStatistiquesRappels } from '../lib/reminders'

export default async function Dashboard() {
  // TODO: Récupérer les données depuis la base de données
  // const factures = await getFactures()
  // const facturesEnRetard = await getFacturesEnRetard()
  // const statistiques = await getStatistiquesRappels()

  // Données mockées pour l'exemple
  const stats = {
    totalFactures: 0,
    facturesEnRetard: 0,
    montantTotal: 0,
    rappelsEnvoyes: 0,
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">
        Tableau de bord - Rappels de factures
      </h1>

      {/* Statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold text-gray-600">
            Total factures
          </h3>
          <p className="text-3xl font-bold text-blue-600">
            {stats.totalFactures}
          </p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold text-gray-600">En retard</h3>
          <p className="text-3xl font-bold text-red-600">
            {stats.facturesEnRetard}
          </p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold text-gray-600">Montant total</h3>
          <p className="text-3xl font-bold text-green-600">
            {stats.montantTotal.toFixed(2)}€
          </p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold text-gray-600">
            Rappels envoyés
          </h3>
          <p className="text-3xl font-bold text-purple-600">
            {stats.rappelsEnvoyes}
          </p>
        </div>
      </div>

      {/* Liste des factures */}
      <div className="bg-white rounded-lg shadow-md">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-2xl font-semibold">Factures récentes</h2>
        </div>

        <div className="p-6">
          <div className="text-center py-8 text-gray-500">
            <p>Aucune facture trouvée.</p>
            <p className="text-sm mt-2">
              Connectez votre base de données et ajoutez des factures pour
              commencer.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
