// components/ui/ClientImage.tsx
'use client';

import Image from 'next/image';
import { useState } from 'react';

interface ClientImageProps {
  src: string;
  alt: string;
  fill?: boolean;
  className?: string;
  priority?: boolean;
  sizes?: string;
}

export default function ClientImage({ 
  src, 
  alt, 
  fill = false, 
  className = '', 
  priority = false,
  sizes
}: ClientImageProps) {
  const [error, setError] = useState(false);

  if (error || !src) {
    return (
      <div className={`w-full h-full flex items-center justify-center bg-gray-200 ${className}`}>
        <span className="text-4xl text-gray-400">🏠</span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill={fill}
      className={className}
      priority={priority}
      sizes={sizes}
      onError={() => setError(true)}
    />
  );
}