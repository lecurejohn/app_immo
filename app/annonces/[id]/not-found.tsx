// app/annonce/[id]/not-found.tsx
import Link from "next/link";

export default function AnnonceNotFound() {
  return (
    <div className="container mx-auto px-4 py-16 text-center">
      <div className="max-w-md mx-auto">
        <div className="text-8xl mb-6">🔍</div>
        <h1 className="text-3xl font-bold text-gray-800 mb-3">Annonce non trouvée</h1>
        <p className="text-gray-500 mb-6">
         {" L'annonce que vous recherchez n'existe pas ou a été supprimée."}
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-app-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-app-primary-dark transition"
        >
          {" Retour à l'accueil"}
        </Link>
      </div>
    </div>
  );
}