// src/components/layout/Footer.tsx
"use client";

import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Youtube,
  ChevronRight,
  Heart,
} from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

//   const quickLinks = [
//     { label: "Accueil", href: "/" },
//     { label: "Location", href: "/location" },
//     { label: "Vente", href: "/vente" },
//     { label: "Villas", href: "/villa" },
//     { label: "Appartements", href: "/appartement" },
//     { label: "Terrains", href: "/terrain" },
//     { label: "Contact", href: "/contact" },
//   ];

//   const services = [
//     { label: "Estimation gratuite", href: "/estimation" },
//     { label: "Conseil immobilier", href: "/conseil" },
//     { label: "Gestion locative", href: "/gestion-locative" },
//     { label: "Diagnostic technique", href: "/diagnostic" },
//   ];

//   const contactInfo = [
//     { icon: MapPin, text: "Lomé, Togo", href: null },
//     { icon: Phone, text: "+228 90 00 00 00", href: "tel:+22890000000" },
//     { icon: Mail, text: "contact@immoservices.tg", href: "mailto:contact@immoservices.tg" },
//   ];

  const socialLinks = [
    { icon: Facebook, label: "Facebook", href: "https://facebook.com", color: "hover:bg-[#1877F2]" },
    { icon: Twitter, label: "Twitter", href: "https://twitter.com", color: "hover:bg-[#1DA1F2]" },
    { icon: Instagram, label: "Instagram", href: "https://instagram.com", color: "hover:bg-[#E4405F]" },
    { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com", color: "hover:bg-[#0A66C2]" },
    { icon: Youtube, label: "YouTube", href: "https://youtube.com", color: "hover:bg-[#FF0000]" },
  ];

  return (
    <footer className="bg-gray-900 text-gray-300 mt-auto">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12 md:py-16">
        {/* <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          
          
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-app-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">IS</span>
              </div>
              <span className="font-bold text-xl text-white">
                Immo<span className="text-app-primary">Services</span>
              </span>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed">
              Votre partenaire de confiance pour la location et la vente de biens immobiliers au Togo. 
              Une équipe dédiée à la réalisation de vos projets immobiliers.
            </p>
           
            <div className="pt-4">
              <h4 className="text-sm font-semibold text-white mb-3">Newsletter</h4>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="email"
                  placeholder="Votre email"
                  className="flex-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-sm text-white placeholder-gray-400 focus:outline-none focus:border-app-primary transition"
                />
                <button className="px-4 py-2 bg-app-primary text-white rounded-lg text-sm font-semibold hover:bg-app-primary-dark transition whitespace-nowrap">
                 {" S'inscrire"}
                </button>
              </div>
            </div>
          </div>

         
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Liens rapides</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="flex items-center gap-1 text-gray-400 hover:text-app-primary transition-colors text-sm group"
                  >
                    <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Nos services</h3>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service.href}>
                  <Link
                    href={service.href}
                    className="flex items-center gap-1 text-gray-400 hover:text-app-primary transition-colors text-sm group"
                  >
                    <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Contact</h3>
            <ul className="space-y-3">
              {contactInfo.map((item, index) => (
                <li key={index}>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="flex items-center gap-3 text-gray-400 hover:text-app-primary transition-colors text-sm group"
                    >
                      <item.icon className="w-4 h-4 group-hover:scale-110 transition-transform" />
                      <span>{item.text}</span>
                    </a>
                  ) : (
                    <div className="flex items-center gap-3 text-gray-400 text-sm">
                      <item.icon className="w-4 h-4" />
                      <span>{item.text}</span>
                    </div>
                  )}
                </li>
              ))}
            </ul>

            
            <div className="pt-4">
              <h4 className="text-sm font-semibold text-white mb-2">{"Horaires d'ouverture"}</h4>
              <p className="text-sm text-gray-400">Lundi - Vendredi: 8h - 18h</p>
              <p className="text-sm text-gray-400">Samedi: 9h - 13h</p>
            </div>
          </div>
        </div> */}

        
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mt-10 pt-8 border-t border-gray-800">
          <div className="flex gap-3">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`w-9 h-9 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:text-white transition-all duration-300 ${social.color}`}
                aria-label={social.label}
              >
                <social.icon className="w-4 h-4" />
              </a>
            ))}
          </div>
          <div className="text-sm text-gray-500 text-center">
            <p>
              &copy; {currentYear} ImmoServices Togo. Tous droits réservés.
            </p>
          </div>
          <div className="flex gap-6 text-xs text-gray-500">
            <Link href="/mentions-legales" className="hover:text-app-primary transition">
              Mentions légales
            </Link>
            <Link href="/confidentialite" className="hover:text-app-primary transition">
              Confidentialité
            </Link>
            {/* <Link href="/cookies" className="hover:text-app-primary transition">
              Cookies
            </Link> */}
          </div>
        </div>
      </div>


<div className="flex flex-col md:flex-row justify-between items-center gap-4 mt-10 pt-8 border-t border-gray-800">
          <div className="flex gap-3">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`w-9 h-9 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:text-white transition-all duration-300 ${social.color}`}
                aria-label={social.label}
              >
                <social.icon className="w-4 h-4" />
              </a>
            ))}
          </div>
          <div className="text-sm text-gray-500 text-center">
            <p>
              &copy; {currentYear} ImmoServices Togo. Tous droits réservés.
            </p>
          </div>
          <div className="flex gap-6 text-xs text-gray-500">
            <Link href="/mentions-legales" className="hover:text-app-primary transition">
              Mentions légales
            </Link>
            <Link href="/confidentialite" className="hover:text-app-primary transition">
              Confidentialité
            </Link>
            <Link href="/cookies" className="hover:text-app-primary transition">
              Cookies
            </Link>
          </div>
        </div>
      {/* Made with love */}
      <div className="bg-gray-950/50 py-3">
        <div className="container mx-auto px-4">
          <p className="text-center text-xs text-gray-600 flex items-center justify-center gap-1">
            Fait avec
            <Heart className="w-3 h-3 text-red-500 fill-red-500" />
            {"par l'équipe ImmoServices - Votre immobilier de confiance"}
          </p>
        </div>
      </div>
    </footer>
  );
}