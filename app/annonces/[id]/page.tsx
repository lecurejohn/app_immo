"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  MapPin,
  Bed,
  Bath,
  Maximize2,
  Sofa,
  MessageCircle,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Banknote,
  Tag,
  Eye,
  Hash,
  Home,
  Calendar,
  Share2,
} from "lucide-react";
import { useAnnonce } from "@/hooks/useAnnonceId";
import type { Annonce } from "@/types/annonces";

/* ─── Constants ─────────────────────────────────────────── */
const WHATSAPP_NUMBER = "22891424479";
const ASSET_URL = process.env.NEXT_PUBLIC_BASE_URL ?? "";

/* ─── Helpers ────────────────────────────────────────────── */
function resolveUrl(path: string): string {
  if (!path) return "";
  return path.startsWith("http") ? path : `${ASSET_URL}${path}`;
}

function getSortedImages(annonce: Annonce): string[] {
  if (!annonce.images || annonce.images.length === 0) return [];
  return [...annonce.images]
    .sort((a, b) => (a.isMain === b.isMain ? 0 : a.isMain ? -1 : 1))
    .map((img) => {
      const path = img.large || img.medium || img.small;
      return path ? resolveUrl(path) : "";
    })
    .filter(Boolean);
}

function buildWhatsAppUrl(annonce: Annonce): string {
  const msg =
    `Bonjour, je suis intéressé(e) par l'annonce suivante :\n\n` +
    ` *${annonce.titre}*\n` +
    ` ${annonce.ville} • ${annonce.quartier}\n` +
    ` ${annonce.prix.toLocaleString("fr-FR")} FCFA / mois\n` +
    ` ${annonce.nombreChambres ?? "-"} chambre(s) • 🚿 ${annonce.nombreSallesBain ?? "-"} salle(s) de bain\n` +
    ` ${annonce.surface ?? "-"} m²\n` +
    ` Réf : ${annonce.reference}\n\n` +
    `Pouvez-vous me donner plus d'informations ?`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
}

function placeholder(label: string) {
  return `https://placehold.co/800x500/f1f5f9/94a3b8?text=${encodeURIComponent(label)}`;
}

/* ─── Sub-components ─────────────────────────────────────── */
function Badge({
  children,
  variant = "primary",
}: {
  children: React.ReactNode;
  variant?: "primary" | "gray" | "amber";
}) {
  const cls = {
    primary: "bg-app-primary text-white",
    gray: "bg-gray-100 text-gray-700",
    amber: "bg-amber-50 text-amber-700 border border-amber-200",
  }[variant];
  return (
    <span
      className={`px-2.5 py-0.5 text-[10px] font-bold rounded-full uppercase tracking-wide ${cls}`}
    >
      {children}
    </span>
  );
}

function InfoRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string | number | null | undefined;
}) {
  if (value == null) return null;
  return (
    <div className="flex items-center justify-between py-2.5 border-b border-gray-100 last:border-0">
      <div className="flex items-center gap-2 text-gray-400 text-sm">
        <span className="text-gray-300">{icon}</span>
        {label}
      </div>
      <span className="text-gray-900 text-sm font-semibold">{value}</span>
    </div>
  );
}

function StatPill({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div className="flex items-center gap-1.5 px-3 py-2 bg-gray-50 rounded-xl text-xs text-gray-600 font-medium">
      <span className="text-gray-400">{icon}</span>
      {label}
    </div>
  );
}

/* ─── Skeleton ────────────────────────────────────────────── */
function Skeleton() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-10 animate-pulse">
      <div className="h-4 w-36 bg-gray-200 rounded mb-6" />
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-10">
        <div className="lg:col-span-3 flex flex-col gap-5">
          <div className="aspect-video bg-gray-200 rounded-2xl" />
          <div className="flex gap-2">
            {[1, 2, 3].map((i) => (
              <div key={i} className="w-16 h-16 bg-gray-200 rounded-xl" />
            ))}
          </div>
          <div className="bg-gray-100 rounded-2xl p-5 space-y-2">
            <div className="h-3 bg-gray-200 rounded w-full" />
            <div className="h-3 bg-gray-200 rounded w-5/6" />
            <div className="h-3 bg-gray-200 rounded w-4/6" />
          </div>
        </div>
        <div className="lg:col-span-2 flex flex-col gap-4">
          <div className="h-64 bg-gray-200 rounded-2xl" />
          <div className="h-40 bg-gray-200 rounded-2xl" />
          <div className="h-12 bg-gray-200 rounded-xl" />
          <div className="h-12 bg-gray-200 rounded-xl" />
        </div>
      </div>
    </div>
  );
}

/* ─── Main Page ───────────────────────────────────────────── */
export default function AnnonceDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();

  const { annonce, loading, error } = useAnnonce(id);

  const [current, setCurrent] = useState(0);
  const [copied, setCopied] = useState(false);

  /* ── Loading ── */
  if (loading && !annonce) return <Skeleton />;

  /* ── Error ── */
  if (error || !annonce) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4 text-center px-4">
        <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center">
          <Home className="w-7 h-7 text-gray-300" />
        </div>
        <p className="text-gray-500 text-sm">
          {error ?? "Cette annonce est introuvable."}
        </p>
        <button
          onClick={() => router.back()}
          className="text-app-primary text-sm font-semibold hover:underline"
        >
          Retour aux annonces
        </button>
      </div>
    );
  }

  /* ── Data ── */
  const images = getSortedImages(annonce);
  const hasMultiple = images.length > 1;
  const src =
    images.length > 0 ? images[current] : placeholder(annonce.categorie);
  const whatsappUrl = buildWhatsAppUrl(annonce);

  const prev = () =>
    setCurrent((c) => (c - 1 + images.length) % images.length);
  const next = () => setCurrent((c) => (c + 1) % images.length);

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      await navigator.share({ title: annonce.titre, url });
    } else {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-10">

      {/* ── Breadcrumb / Back ── */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-1.5 text-gray-400 hover:text-gray-900 text-sm transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="hidden sm:inline">Retour aux annonces</span>
          <span className="sm:hidden">Retour</span>
        </button>

        <button
          onClick={handleShare}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 text-gray-500 hover:text-gray-900 hover:border-gray-300 text-xs font-medium transition-colors"
        >
          <Share2 className="w-3.5 h-3.5" />
          {copied ? "Lien copié !" : "Partager"}
        </button>
      </div>

      {/* ── Grid principal ── */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-10">

        {/* ════ COLONNE GAUCHE ════ */}
        <div className="lg:col-span-3 flex flex-col gap-5">

          {/* CARROUSEL */}
          <div className="relative rounded-2xl overflow-hidden bg-gray-100 aspect-video shadow-sm">
            <Image
              key={src}
              src={src}
              alt={`${annonce.titre} — photo ${current + 1}`}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 60vw"
              priority
            />

            {/* Gradient bas */}
            <div className="absolute inset-x-0 bottom-0 h-16 bg-linear-to-t from-black/40 to-transparent pointer-events-none" />

            {hasMultiple && (
              <>
                <button
                  onClick={prev}
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/40 hover:bg-black/60 text-white flex items-center justify-center backdrop-blur-sm transition-colors"
                  aria-label="Photo précédente"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={next}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/40 hover:bg-black/60 text-white flex items-center justify-center backdrop-blur-sm transition-colors"
                  aria-label="Photo suivante"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>

                {/* Compteur */}
                <span className="absolute bottom-3 right-3 px-2.5 py-1 bg-black/50 backdrop-blur-sm text-white text-xs rounded-full font-medium">
                  {current + 1} / {images.length}
                </span>

                {/* Dots */}
                <div className="absolute bottom-3.5 left-1/2 -translate-x-1/2 flex gap-1.5">
                  {images.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrent(i)}
                      className={`transition-all rounded-full ${
                        i === current
                          ? "w-4 h-1.5 bg-white"
                          : "w-1.5 h-1.5 bg-white/50"
                      }`}
                      aria-label={`Photo ${i + 1}`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Miniatures */}
          {hasMultiple && (
            <div className="flex gap-2 overflow-x-auto pb-1">
              {images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`relative shrink-0 w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden border-2 transition-all duration-200 ${
                    i === current
                      ? "border-app-primary scale-105 shadow-sm"
                      : "border-transparent opacity-60 hover:opacity-100"
                  }`}
                  aria-label={`Voir photo ${i + 1}`}
                >
                  <Image
                    src={img}
                    alt={`Miniature ${i + 1}`}
                    fill
                    className="object-cover"
                    sizes="80px"
                  />
                </button>
              ))}
            </div>
          )}

          {/* DESCRIPTION */}
          <div className="bg-white border border-gray-100 rounded-2xl p-4 sm:p-5 shadow-sm">
            <h2 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">
              Description
            </h2>
            <p className="text-gray-600 text-sm leading-relaxed">
              {annonce.description}
            </p>
          </div>

          {/* CARACTÉRISTIQUES */}
          {annonce.caracteristiques.length > 0 && (
            <div className="bg-white border border-gray-100 rounded-2xl p-4 sm:p-5 shadow-sm">
              <h2 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">
                Équipements & caractéristiques
              </h2>
              <div className="flex flex-wrap gap-2">
                {annonce.caracteristiques.map((c) => (
                  <span
                    key={c.id}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-50 border border-gray-100 rounded-xl text-xs text-gray-700 font-medium"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-app-primary shrink-0" />
                    {c.nom}
                    {c.valeur && (
                      <span className="text-gray-400 font-normal">
                        — {c.valeur}
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* ════ COLONNE DROITE ════ */}
        <div className="lg:col-span-2 flex flex-col gap-4">

          {/* CARTE INFO PRINCIPALE */}
          <div className="bg-white border border-gray-100 rounded-2xl p-4 sm:p-5 shadow-sm flex flex-col gap-4">

            {/* Badges */}
            <div className="flex flex-wrap gap-1.5">
              <Badge variant="primary">{annonce.type}</Badge>
              <Badge variant="gray">{annonce.categorie}</Badge>
              {annonce.meuble && <Badge variant="amber">Meublé</Badge>}
            </div>

            {/* Titre + localisation */}
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-gray-900 leading-snug">
                {annonce.titre}
              </h1>
              {(annonce.ville || annonce.quartier) && (
                <p className="flex items-center gap-1.5 text-gray-400 text-xs mt-1.5">
                  <MapPin className="w-3.5 h-3.5 shrink-0 text-app-primary" />
                  <span>
                    {[annonce.ville, annonce.quartier]
                      .filter(Boolean)
                      .join(" • ")}
                  </span>
                </p>
              )}
            </div>

            {/* Prix */}
            <div className="rounded-xl bg-gray-50 border border-gray-100 px-4 py-3">
              <p className="text-[11px] text-gray-400 font-medium uppercase tracking-wide mb-0.5">
                Loyer mensuel
              </p>
              <p className="text-app-primary font-extrabold text-2xl leading-none">
                {annonce.prix.toLocaleString("fr-FR")}
                <span className="text-xs font-medium text-gray-400 ml-1">
                  FCFA
                </span>
              </p>
            </div>

            {/* Stats rapides */}
            <div className="flex flex-wrap gap-2">
              {annonce.nombreChambres != null && (
                <StatPill
                  icon={<Bed className="w-3.5 h-3.5" />}
                  label={`${annonce.nombreChambres} chambre${annonce.nombreChambres > 1 ? "s" : ""}`}
                />
              )}
              {annonce.nombreSalons != null && (
                <StatPill
                  icon={<Sofa className="w-3.5 h-3.5" />}
                  label={`${annonce.nombreSalons} salon${annonce.nombreSalons > 1 ? "s" : ""}`}
                />
              )}
              {annonce.nombreSallesBain != null && (
                <StatPill
                  icon={<Bath className="w-3.5 h-3.5" />}
                  label={`${annonce.nombreSallesBain} sdb`}
                />
              )}
              {annonce.surface != null && (
                <StatPill
                  icon={<Maximize2 className="w-3.5 h-3.5" />}
                  label={`${annonce.surface} m²`}
                />
              )}
            </div>
          </div>

          {/* INFOS FINANCIÈRES */}
          <div className="bg-white border border-gray-100 rounded-2xl p-4 sm:p-5 shadow-sm">
            <h2 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">
              Détails financiers
            </h2>
            <InfoRow
              icon={<Banknote className="w-4 h-4" />}
              label="Avance"
              value={
                annonce.avanceMois != null
                  ? `${annonce.avanceMois} mois`
                  : null
              }
            />
            <InfoRow
              icon={<Banknote className="w-4 h-4" />}
              label="Caution"
              value={
                annonce.cautionMois != null
                  ? `${annonce.cautionMois} mois`
                  : null
              }
            />
            <InfoRow
              icon={<Tag className="w-4 h-4" />}
              label="Frais d'agence"
              value={
                annonce.fraisAgence != null
                  ? `${annonce.fraisAgence.toLocaleString("fr-FR")} FCFA`
                  : null
              }
            />
            <InfoRow
              icon={<Eye className="w-4 h-4" />}
              label="Frais de visite"
              value={
                annonce.prixVisite != null
                  ? `${annonce.prixVisite.toLocaleString("fr-FR")} FCFA`
                  : null
              }
            />
          </div>

          {/* INFOS ANNONCE */}
          <div className="bg-white border border-gray-100 rounded-2xl p-4 sm:p-5 shadow-sm">
            <h2 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">
              Informations
            </h2>
            <InfoRow
              icon={<Hash className="w-4 h-4" />}
              label="Référence"
              value={annonce.reference}
            />
            <InfoRow
              icon={<Home className="w-4 h-4" />}
              label="Publié par"
              value={annonce.userNom}
            />
            <InfoRow
              icon={<Calendar className="w-4 h-4" />}
              label="Publié le"
              value={new Date(annonce.createdAt).toLocaleDateString("fr-FR", {
                day: "2-digit",
                month: "long",
                year: "numeric",
              })}
            />
          </div>

          {/* CTA */}
          <div className="flex flex-col gap-2.5">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-3.5 bg-[#25D366] text-white rounded-xl text-sm font-bold hover:bg-[#128C7E] transition-colors duration-200 shadow-sm"
            >
              <MessageCircle className="w-4 h-4" />
              Contacter via WhatsApp
            </a>

            <Link
              href="/annonces"
              className="flex items-center justify-center gap-2 w-full py-3.5 border border-app-primary text-app-primary rounded-xl text-sm font-bold hover:bg-app-primary hover:text-white transition-colors duration-200"
            >
              Voir toutes les annonces
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}