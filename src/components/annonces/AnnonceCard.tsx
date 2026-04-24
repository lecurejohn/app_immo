// src/components/annonces/AnnonceCard.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { Annonce } from "@/types/annonces";
import { useState } from "react";

export default function AnnonceCard({ annonce }: { annonce: Annonce }) {

    const [imgError, setImgError] = useState(false)
    
  // 1. On récupère l'hôte de l'API (ex: http://127.0.0.1:8000)
  // On nettoie la variable d'env pour enlever le chemin de l'API
  const API_HOST = process.env.NEXT_PUBLIC_API_URL?.split('/api/v1')[0];

  // 2. Sécurité pour l'image : on cherche la version 'thumbnailMedium' (corrigé)
  const firstImage = annonce.images && annonce.images.length > 0 
    ? annonce.images[0].medium 
    : null;
  
  const imageUrl = firstImage 
    ? `${API_HOST}${firstImage}` 
    : "/placeholder-house.jpg";

  // 3. Lien WhatsApp dynamique
  const whatsappUrl = `https://wa.me/${annonce.userTelephone?.replace(/\s/g, "") || "22800000000"}?text=${encodeURIComponent(
    `Bonjour, je suis intéressé par l'annonce "${annonce.titre}" (Réf: #${annonce.id}) sur IMMO SERVICES.`
  )}`;

  return (
    <div className="group bg-white rounded-xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 h-full flex flex-col">
      {/* Zone Image - hauteur augmentée */}
      <div className="relative h-48 w-full bg-gray-100 overflow-hidden shrink-0">
        {imageUrl && !imgError ? (
          <Image
            src={imageUrl}
            alt={annonce.titre}
            fill
            onError={() => setImgError(true)}
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gray-200 text-gray-500 text-sm font-medium">
            No Image
          </div>
        )}
        <div className="absolute top-3 left-3 flex gap-2">
          <span className="bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-sm">
            {annonce.categorie}
          </span>
          <span className="bg-app-primary px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-sm text-white">
            {annonce.type}
          </span>
        </div>
      </div>

      {/* Zone Contenu */}
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-2">
          <span className="text-xl font-extrabold text-gray-900">
            {annonce.prix.toLocaleString()} <span className="text-xs font-medium">FCFA</span>
          </span>
        </div>

        <h3 className="font-semibold text-lg text-gray-800 mb-1 truncate">
          {annonce.titre}
        </h3>
        
        <p className="text-sm text-gray-500 mb-4 flex items-center gap-1">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
          {annonce.quartier}, {annonce.ville}
        </p>

        {/* Specs - décommenté pour plus de contenu */}
        <div className="flex items-center gap-4 text-xs text-gray-600 mb-4 py-3 border-y border-gray-50">
          {/* {annonce.nombreChambres && (
            <span className="flex items-center gap-1 font-medium">
              <strong>{annonce.nombreChambres}</strong> Ch
            </span>
          )}
          {annonce.surface && (
            <span className="flex items-center gap-1 font-medium">
              <strong>{annonce.surface}</strong> m²
            </span>
          )}
          <span className="flex items-center gap-1 font-medium">
            {annonce.meuble ? 'Meublé' : 'Non meublé'}
          </span> */}
        </div>

        {/* Boutons Actions */}
        <div className="grid grid-cols-2 gap-3 mt-auto">
          <Link
            href={`/annonces/${annonce.id}`}
            className="flex items-center justify-center px-4 py-2.5 border border-app-primary text-app-primary rounded-lg text-sm font-semibold hover:bg-app-primary hover:text-white transition-colors"
          >
            Détails
          </Link>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 px-4 py-2.5 bg-[#25D366] text-white rounded-lg text-sm font-semibold hover:bg-[#128C7E] transition-all shadow-sm"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}