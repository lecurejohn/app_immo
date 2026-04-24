// app/page.tsx
import { AnnonceService } from "@/services/annonce.service";
import AnnonceGrid from "@/components/annonces/AnnonceGrid";
import Hero from "@/components/layout/Hero";
import RecentAnnonces from "@/components/home/RecentAnnonces";

export default async function HomePage() {
  // On lance les deux appels API en parallèle sur le serveur
  // 1. Les "Pépites" (Carrousel) : Triées par date de création, limité à 6
  // 2. La "Grille" : Les annonces générales, limité à 12 par exemple
  const [recentResponse, allResponse] = await Promise.all([
    AnnonceService.getPublicList({ 
        limit: 6, 
        sort_by: "createdAt", 
        sort_order: "DESC" 
    }),
    AnnonceService.getPublicList({ 
        limit: 12 
    })
  ]);

  return (
    <main className="bg-white min-h-screen">
      {/* 1. Hero : Toujours en haut */}
      <Hero />

      {/* 2. Carrousel des pépites : On lui passe les données directement */}
      <RecentAnnonces initialData={recentResponse.data} />

      {/* 3. Grille d'annonces principale */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="mb-10 px-4 md:px-12">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 tracking-tight">
            Découvrez nos <span className="text-yellow-500">biens</span>
          </h2>
          <div className="w-16 h-1 bg-yellow-400 mt-2 rounded-full" />
        </div>

        {/* On passe les données à la grille */}
        <AnnonceGrid initialData={allResponse.data} />
      </section>
    </main>
  );
}