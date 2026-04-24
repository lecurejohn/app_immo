// app/recherche/page.tsx
import { Suspense } from 'react';
import RechercheClient from '@/components/annonces/RechercheClient';

export default function Page() {
  return (
    <Suspense fallback={<div className="p-4">Chargement...</div>}>
      <RechercheClient />
    </Suspense>
  );
}