import Image from "next/image";
import Link from "next/link";
import { MapPin, Maximize2, MessageCircle, Eye } from "lucide-react";
import type { Annonce } from "@/types/annonces";

interface Props {
  annonce: Annonce;
}

const WHATSAPP_NUMBER = "22891424479";
const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? ""

function buildWhatsAppUrl(annonce: Annonce): string {
  const msg = `Bonjour, je suis intéressé(e) par l'annonce suivante :

 *${annonce.titre}*
 ${annonce.ville} • ${annonce.quartier}
 ${annonce.prix.toLocaleString("fr-FR")} FCFA / mois
 ${annonce.nombreChambres ?? "-"} chambre(s) • 🚿 ${annonce.nombreSallesBain ?? "-"} salle(s) de bain
 ${annonce.surface ?? "-"} m²
 Réf : ${annonce.reference}

Pouvez-vous me donner plus d'informations ?`;

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
}

// function getMainImage(annonce: Annonce): string | null {
//   if (!annonce.images || annonce.images.length === 0) return null;
//   const main = annonce.images.find((img) => img.isMain) ?? annonce.images[0];
//   // Priorité : medium > large > small — jamais original
//   const path = main.medium || main.large || main.small;
//   if (!path) return null;
//   return path.startsWith("http") ? path : `${BASE_URL}${path}`;
// }


function getMainImage(annonce: Annonce): string {
  if (!annonce.images || annonce.images.length === 0) {
    return `https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2075`;
  }
  const main = annonce.images.find((img) => img.isMain) ?? annonce.images[0];
  const path = main.medium || main.large || main.small;
  if (!path) {
    return `https://placehold.co/600x400/f1f5f9/94a3b8?text=${encodeURIComponent(annonce.categorie)}`;
  }
  return path.startsWith("http") ? path : `${BASE_URL}${path}`;
}


export default function AnnonceCard({ annonce }: Props) {
  const whatsappUrl = buildWhatsAppUrl(annonce);
  const imageSrc = getMainImage(annonce);

  return (
    <article className="mb-8 group flex flex-col bg-white rounded-xl overflow-hidden border border-gray-100 hover:border-gray-200 hover:shadow-md transition-all duration-300">

      {/* IMAGE */}
      <div className="relative h-44 w-full bg-gray-100 overflow-hidden">
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt={annonce.titre}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="flex flex-col items-center justify-center h-full gap-1.5 text-gray-300">
            <Maximize2 className="w-8 h-8" />
            <span className="text-xs">Pas d&apos;image</span>
          </div>
        )}

        {/* BADGES */}
        <div className="absolute top-2.5 left-2.5 flex gap-1.5">
          <span className="px-2 py-0.5 bg-app-primary text-white text-[10px] font-bold rounded-full uppercase tracking-wide">
            {annonce.type}
          </span>
          <span className="px-2 py-0.5 bg-white/90 backdrop-blur text-gray-700 text-[10px] font-bold rounded-full uppercase tracking-wide">
            {annonce.categorie}
          </span>
          {annonce.meuble && (
            <span className="px-2 py-0.5 bg-amber-50 text-amber-700 text-[10px] font-bold rounded-full border border-amber-200">
              Meublé
            </span>
          )}
        </div>
      </div>

      {/* CONTENT */}
      <div className="flex flex-col flex-1 p-3 gap-2.5">

        {/* Titre + localisation */}
        <div>
          <h2 className="font-semibold text-gray-900 text-sm line-clamp-1">
            {annonce.titre}
          </h2>
          <p className="text-gray-400 text-xs mt-0.5 flex items-center gap-1">
            <MapPin className="w-3 h-3 shrink-0" />
            {annonce.ville} • {annonce.quartier}
          </p>
        </div>

        {/* Prix */}
        <p className="text-app-primary font-bold text-base leading-none">
          {annonce.prix.toLocaleString("fr-FR")}
          <span className="text-[11px] font-medium text-gray-400 ml-1">FCFA/mois</span>
        </p>

        {/* Stats */}
        <div className="flex items-center gap-3 text-xs text-gray-500">
          {/* {annonce.nombreChambres != null && (
            <span className="flex items-center gap-1">
              <Bed className="w-3.5 h-3.5" />
              {annonce.nombreChambres}
            </span>
          )}
          {annonce.nombreSallesBain != null && (
            <span className="flex items-center gap-1">
              <Bath className="w-3.5 h-3.5" />
              {annonce.nombreSallesBain}
            </span>
          )}
          {annonce.surface != null && (
            <span className="flex items-center gap-1">
              <Maximize2 className="w-3.5 h-3.5" />
              {annonce.surface} m²
            </span>
          )} */}
        </div>

        {/* Séparateur */}
        <div className="border-t border-gray-100" />

        {/* Boutons */}
        <div className="grid grid-cols-2 gap-2">
          <Link
            href={`/annonces/${annonce.id}`}
            className="flex items-center justify-center gap-1.5 px-3 py-2 border border-app-primary text-app-primary rounded-lg text-xs font-semibold hover:bg-app-primary hover:text-white transition-colors duration-200"
          >
            <Eye className="w-3.5 h-3.5" />
            Détails
          </Link>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 px-3 py-2 bg-[#25D366] text-white rounded-lg text-xs font-semibold hover:bg-[#128C7E] transition-colors duration-200"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            WhatsApp
          </a>
        </div>
      </div>
    </article>
  );
}