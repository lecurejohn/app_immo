// app/layout.tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google"; // Une police propre et moderne
import "./globals.css";
import { AnnonceProvider } from "@/context/AnnonceContext";
import { Toaster } from 'react-hot-toast';
import { Navbar } from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";


const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "IMMOSERVICES | Trouvez votre bien immobilier au Togo",
  description: "Plateforme de gestion et de recherche d'annonces immobilières",
  icons: {
    icon: "/assets/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className={inter.className}>
        {/* On enveloppe toute l'application avec le Provider */}
        <AnnonceProvider>
           <Navbar />
          {/* Tu pourras ajouter ta Navbar ici plus tard */}
          {children}          
          <Toaster position="top-right" />
          {/* Tu pourras ajouter ton Footer ici plus tard */}
          <Footer />
        </AnnonceProvider>
      </body>
    </html>
  );
}