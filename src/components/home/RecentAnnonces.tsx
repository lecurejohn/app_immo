// src/components/home/RecentAnnonces.tsx
"use client";

import { useRef, useState, useEffect } from "react";
import { Annonce } from "@/types/annonces";
import AnnonceCard from "@/components/annonces/AnnonceCardNew";
import { Sparkles, ChevronLeft, ChevronRight } from "lucide-react";

interface RecentAnnoncesProps {
  initialData: Annonce[];
}

export default function RecentAnnonces({ initialData }: RecentAnnoncesProps) {
  // TOUS les Hooks doivent être déclarés avant tout return conditionnel
  const scrollRef = useRef<HTMLDivElement>(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);
  const [autoScroll, setAutoScroll] = useState(true);
  const autoScrollInterval = useRef<NodeJS.Timeout | null>(null);

  // Vérifier la position de défilement pour afficher/masquer les flèches
  const checkScrollPosition = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    setShowLeftArrow(scrollLeft > 0);
    setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 10);
  };

  // Défiler vers la gauche
  const scrollLeft = () => {
    setAutoScroll(false);
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -320, behavior: "smooth" });
    }
    setTimeout(() => setAutoScroll(true), 5000);
  };

  // Défiler vers la droite
  const scrollRight = () => {
    setAutoScroll(false);
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 320, behavior: "smooth" });
    }
    setTimeout(() => setAutoScroll(true), 5000);
  };

  // Auto-défilement
  useEffect(() => {
    if (autoScroll && scrollRef.current && initialData.length > 0) {
      autoScrollInterval.current = setInterval(() => {
        if (scrollRef.current) {
          const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
          if (scrollLeft + clientWidth >= scrollWidth - 10) {
            scrollRef.current.scrollTo({ left: 0, behavior: "smooth" });
          } else {
            scrollRef.current.scrollBy({ left: 320, behavior: "smooth" });
          }
        }
      }, 4000);
    }

    return () => {
      if (autoScrollInterval.current) {
        clearInterval(autoScrollInterval.current);
      }
    };
  }, [autoScroll, initialData.length]);

  // Si aucune donnée n'est reçue, on ne rend rien (après les Hooks)
  if (!initialData || initialData.length === 0) return null;

  // Réinitialiser l'auto-scroll quand l'utilisateur interagit
  const handleScrollInteraction = () => {
    setAutoScroll(false);
    setTimeout(() => setAutoScroll(true), 5000);
  };

  return (
    <section className="py-8 sm:py-12 bg-gray-50/50 overflow-hidden border-b border-gray-100">
      {/* En-tête */}
      <div className="container mx-auto px-4 sm:px-6 mb-6 sm:mb-8">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-app-primary" />
            <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-800 tracking-tight">
              Les dernières <span className="text-app-primary">pépites</span> arrivées
            </h2>
          </div>
          <p className="text-gray-400 text-xs sm:text-sm">
            {initialData.length} annonces récentes
          </p>
        </div>
      </div>

      {/* Carrousel horizontal avec flèches */}
      <div className="relative group">
        {/* Flèche gauche */}
        {showLeftArrow && (
          <button
            onClick={scrollLeft}
            className="absolute left-2 top-1/2 -translate-y-1/2 z-20 bg-white/90 hover:bg-white rounded-full p-2 shadow-lg transition-all duration-300 opacity-0 group-hover:opacity-100 focus:opacity-100"
            aria-label="Défiler à gauche"
          >
            <ChevronLeft className="w-5 h-5 text-gray-700" />
          </button>
        )}

        {/* Flèche droite */}
        {showRightArrow && (
          <button
            onClick={scrollRight}
            className="absolute right-2 top-1/2 -translate-y-1/2 z-20 bg-white/90 hover:bg-white rounded-full p-2 shadow-lg transition-all duration-300 opacity-0 group-hover:opacity-100 focus:opacity-100"
            aria-label="Défiler à droite"
          >
            <ChevronRight className="w-5 h-5 text-gray-700" />
          </button>
        )}

        {/* Gradient gauche */}
        <div className="absolute left-0 top-0 bottom-0 w-12 sm:w-20 bg-linear-to-r from-gray-50/50 to-transparent z-10 pointer-events-none" />
        
        {/* Gradient droit */}
        <div className="absolute right-0 top-0 bottom-0 w-12 sm:w-20 bg-linear-to-l from-gray-50/50 to-transparent z-10 pointer-events-none" />

        {/* Container scrollable horizontal */}
        <div
          ref={scrollRef}
          onScroll={checkScrollPosition}
          onMouseEnter={() => setAutoScroll(false)}
          onMouseLeave={() => setAutoScroll(true)}
          onTouchStart={handleScrollInteraction}
          className="overflow-x-auto scrollbar-hide px-4 sm:px-6 cursor-grab active:cursor-grabbing"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          <div className="flex gap-4 sm:gap-6 w-max pb-4">
            {/* Triple la liste pour un défilement continu */}
            {[...initialData, ...initialData, ...initialData].map((annonce, index) => (
              <div
                key={`${annonce.id}-${index}`}
                className="w-65 sm:w-70 md:w-75 shrink-0 transition-transform duration-300 hover:-translate-y-1"
              >
                <AnnonceCard annonce={annonce} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Indicateur de scroll (dots) */}
      <div className="flex justify-center gap-2 mt-4">
        <button
          onClick={() => {
            setAutoScroll(false);
            if (scrollRef.current) scrollRef.current.scrollTo({ left: 0, behavior: "smooth" });
            setTimeout(() => setAutoScroll(true), 5000);
          }}
          className="w-2 h-2 rounded-full bg-app-primary/50 hover:bg-app-primary transition"
          aria-label="Revenir au début"
        />
      </div>

      {/* Styles pour cacher la scrollbar */}
      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
}