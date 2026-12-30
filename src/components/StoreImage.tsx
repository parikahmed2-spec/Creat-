import { useState } from 'react';
import { Smartphone } from 'lucide-react';

interface StoreImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export function StoreImage({
  src,
  alt,
  className = '',
  containerClassName = '',
  fallbackTitle = 'Shree Tech Mobile Store',
  loading = 'lazy',
}: StoreImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-[#ECE9E2] ${containerClassName}`}>
      {hasError ? (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#F1EFEA] via-[#E8E3D9] to-[#DDD5C7] p-6 text-center text-[#5C5852]">
          <Smartphone className="h-7 w-7 text-[#9A6B2F]" strokeWidth={1.5} />
          <span className="text-sm font-medium text-[#161513]">{fallbackTitle}</span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={loading}
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={`h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${className}`}
        />
      )}
    </div>
  );
}
