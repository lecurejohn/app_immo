// app/recherche/RechercheClient.tsx
'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { AnnonceService, AnnonceFilters } from '@/services/annonce.service';
import { Annonce } from '@/types/annonces';
// import Link from 'next/link';
import AnnonceCard from '@/components/annonces/AnnonceCard';

export default function RechercheClient() {
  const searchParams = useSearchParams();
  const [annonces, setAnnonces] = useState<Annonce[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchResults = async () => {
      setLoading(true);
      setError(null);

      const filters: AnnonceFilters = {};

      const villeId = searchParams.get('ville_id');
      const quartierId = searchParams.get('quartier_id');
      const typeId = searchParams.get('type_id');
      const categorieId = searchParams.get('categorie_id');
      const prixMin = searchParams.get('prix_min');
      const prixMax = searchParams.get('prix_max');

      if (villeId) filters.ville_id = parseInt(villeId);
      if (quartierId) filters.quartier_id = parseInt(quartierId);
      if (typeId) filters.type_id = parseInt(typeId);
      if (categorieId) filters.categorie_id = parseInt(categorieId);
      if (prixMin) filters.prix_min = parseInt(prixMin);
      if (prixMax) filters.prix_max = parseInt(prixMax);

      try {
        const response = await AnnonceService.getPublicList(filters);
        setAnnonces(response.data);
      } catch (err) {
        setError('Erreur lors du chargement des annonces');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchResults();
  }, [searchParams]);

  if (loading) return <div>Chargement...</div>;
  if (error) return <div>{error}</div>;

  return (
    <div className="container mx-auto px-3 sm:px-4 py-6 sm:py-8">
      <div className="mb-4 sm:mb-6">
        <p className="text-sm sm:text-base text-gray-500">
          {annonces.length} annonce(s) trouvée(s)
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
        {annonces.map((annonce) => (
          <AnnonceCard key={annonce.id} annonce={annonce} />
        ))}
      </div>
    </div>
  );
}