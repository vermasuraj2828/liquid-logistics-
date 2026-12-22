import { useState } from 'react';
import { Truck } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  loading?: 'eager' | 'lazy';
  className?: string;
  fallbackLabel?: string;
}

export function ResilientImage({
  src,
  alt,
  width = 800,
  height = 600,
  loading = 'lazy',
  className = '',
  fallbackLabel = 'SSV Logistics Fleet',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-navy via-[#162a4a] to-[#0a1529] text-tile/85 p-6 text-center ${className}`}
      >
        <Truck className="w-8 h-8 text-crimson-soft" aria-hidden="true" />
        <span className="font-display font-semibold text-sm tracking-tight">{fallbackLabel}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={loading}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
