// src/components/layout/Hero.tsx
"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

const backgroundImages = [
  {
    url: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2071",
    title: "Villa de luxe",
  },
  {
    url: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=2070",
    title: "Appartement moderne",
  },
  {
    url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070",
    title: "Maison contemporaine",
  },
  {
    url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2070",
    title: "Intérieur luxueux",
  },
  {
    url: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2075",
    title: "Propriété exclusive",
  },
];

export default function Hero() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Défilement automatique des images toutes les 5 secondes
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % backgroundImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full min-h-[60vh] flex flex-col items-center justify-center px-6 py-8 overflow-hidden">
      {/* Background avec slideshow */}
      <div className="absolute inset-0 z-0">
        {backgroundImages.map((img, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === currentImageIndex ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image
              src={img.url}
              alt={img.title}
              fill
              className="object-cover"
              priority={index === 0}
            />
          </div>
        ))}
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-linear-to-b from-black/60 via-black/50 to-black/70" />
      </div>

      {/* Contenu */}
      <div className="relative z-10 max-w-5xl w-full text-left">
        <div className="animate-fade-in-up">
          {/* Badge */}
          <div className="inline-block mb-6">
            <span className="bg-app-primary/20 backdrop-blur-sm text-app-primary px-4 py-1.5 rounded-full text-sm font-semibold tracking-wide">
              ✨ IMMO SERVICES TOGO
            </span>
          </div>

          {/* Titre */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white mb-6 leading-[1.1] tracking-tight">
            Trouvez votre bien{" "}
            <span className="text-app-primary relative inline-block">
              immobilier idéal
              <svg
                className="absolute -bottom-2 left-0 w-full"
                viewBox="0 0 200 10"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M0 5 Q 50 10 100 5 Q 150 0 200 5"
                  stroke="#f5d060"
                  strokeWidth="2"
                  fill="none"
                />
              </svg>
            </span>
          </h1>

          {/* Description */}
          <p className=" text-gray-200 text-base md:text-lg lg:text-xl max-w-2xl font-light leading-relaxed mb-8">
            Découvrez une sélection exclusive de villas, appartements et terrains.
            Votre futur chez-vous est à portée de clic.
          </p>

          {/* Bouton CTA */}
          <Link
            href="/annonces"
            className="inline-flex items-center gap-2 bg-app-primary hover:bg-app-primary-dark text-white font-semibold px-8 py-3 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
          >
            <span>Explorer les annonces</span>
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </Link>

          {/* Statistiques */}
          <div className="flex flex-wrap justify-start gap-8 mt-6 pt-4 mb-4">
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-app-primary">500+</div>
              <div className="text-xs text-gray-300 uppercase tracking-wide">Annonces</div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-app-primary">50+</div>
              <div className="text-xs text-gray-300 uppercase tracking-wide">Villes</div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-app-primary">100%</div>
              <div className="text-xs text-gray-300 uppercase tracking-wide">Satisfaction</div>
            </div>
          </div>
        </div>
      </div>

      {/* Indicateurs de slide */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex gap-2">
        {backgroundImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentImageIndex(index)}
            className={`transition-all duration-300 rounded-full ${
              index === currentImageIndex
                ? "w-8 h-2 bg-app-primary"
                : "w-2 h-2 bg-white/50 hover:bg-white/80"
            }`}
            aria-label={`Voir image ${index + 1}`}
          />
        ))}
      </div>

      {/* Styles d'animation */}
      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.8s ease-out;
        }
      `}</style>
    </section>
  );
}