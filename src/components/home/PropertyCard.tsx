// src/components/home/PropertyCard.tsx
import Image from 'next/image';
import Link from 'next/link';
import { Annonce } from '@/types/moiannonce';

interface PropertyCardProps {
  annonce: Annonce;
}

export function PropertyCard({ annonce }: PropertyCardProps) {
  // Fonction pour obtenir une URL d'image valide
  const getImageUrl = (): string | null => {
    const mainImage = annonce.images?.find(img => img.isMain) || annonce.images?.[0];
    if (!mainImage) return null;
    const url = mainImage.thumbnailMedium || mainImage.url;
    return url && url.trim() !== '' ? url : null;
  };

  const imageUrl = getImageUrl();
  const isLocation = annonce.typeAnnonce?.libelle === 'LOCATION';
  
  const formatPrice = (price: number) => {
    if (!price && price !== 0) return '0 FCFA';
    return new Intl.NumberFormat('fr-FR').format(price) + ' FCFA';
  };

  return (
    <Link href={`/annonce/${annonce.id}`}>
      <div className="group cursor-pointer">
        <div className="relative overflow-hidden rounded-lg aspect-4/3 bg-gray-100">
          {imageUrl ? (
            <Image
              src={imageUrl}
              alt={annonce.titre || 'Image annonce'}
              fill
              className="object-cover group-hover:scale-105 transition duration-300"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.style.display = 'none';
              }}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gray-200">
              <span className="text-gray-400 text-2xl">📷</span>
            </div>
          )}
          
          {annonce.typeAnnonce && (
            <div className="absolute top-3 left-3">
              <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                isLocation ? 'bg-blue-500 text-white' : 'bg-green-500 text-white'
              }`}>
                {annonce.typeAnnonce.libelle || (isLocation ? 'LOCATION' : 'VENTE')}
              </span>
            </div>
          )}
          
          {annonce.meuble && (
            <div className="absolute top-3 right-3">
              <span className="px-2 py-1 text-xs font-medium rounded-full bg-amber-500 text-white">
                Meublé
              </span>
            </div>
          )}
        </div>
        
        <div className="mt-3 space-y-1">
          <p className="text-xl font-bold text-amber-500">
            {formatPrice(annonce.prix)}
            {isLocation && <span className="text-sm font-normal text-gray-500"> / mois</span>}
          </p>
          <h3 className="font-semibold text-gray-900 line-clamp-1">
            {annonce.titre || 'Sans titre'}
          </h3>
          
          <p className="text-sm text-gray-500 flex items-center gap-1">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            {annonce.quartier?.nom || '?'}, {annonce.quartier?.ville?.nom || '?'}
          </p>
          
          <div className="flex items-center gap-3 text-sm text-gray-600">
            {annonce.surface && (
              <span className="flex items-center gap-1">📐 {annonce.surface} m²</span>
            )}
            {annonce.nombreChambres && (
              <span className="flex items-center gap-1">🛏️ {annonce.nombreChambres}</span>
            )}
            {annonce.nombreSallesBain && (
              <span className="flex items-center gap-1">🚿 {annonce.nombreSallesBain}</span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}