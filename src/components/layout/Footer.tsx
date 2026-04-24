// src/components/layout/Footer.tsx
"use client";

import Link from "next/link";
import {
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaLinkedin,
  FaYoutube,
} from "react-icons/fa";

import { Heart } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: FaFacebook, label: "Facebook", href: "https://facebook.com", color: "hover:bg-[#1877F2]" },
    { icon: FaTwitter, label: "Twitter", href: "https://twitter.com", color: "hover:bg-[#1DA1F2]" },
    { icon: FaInstagram, label: "Instagram", href: "https://instagram.com", color: "hover:bg-[#E4405F]" },
    { icon: FaLinkedin, label: "LinkedIn", href: "https://linkedin.com", color: "hover:bg-[#0A66C2]" },
    { icon: FaYoutube, label: "YouTube", href: "https://youtube.com", color: "hover:bg-[#FF0000]" },
  ];
  return (
    <footer className="bg-gray-900 text-gray-300 mt-auto">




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