// app/error.tsx
'use client';

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-100">
      <h2 className="text-xl font-semibold">Oups ! Impossible de charger les annonces.</h2>
      <button 
        onClick={() => reset()} 
        className="mt-4 px-4 py-2 bg-yellow-400 rounded-md"
      >
        Réessayer
      </button>
    </div>
  );
}