import { useEffect, useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  title?: string;
  itemProp?: string;
  className?: string;
  label?: string;
  loading?: 'eager' | 'lazy';
}

export function ResilientImage({
  src,
  alt,
  title,
  itemProp,
  className = '',
  label = 'ASTRAEON',
  loading = 'eager',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#07080A] border border-white/10 ${className}`}
        role="img"
        aria-label={alt}
      >
        <span className="font-display text-sm tracking-[0.2em] uppercase text-[#9BA1AC]">
          {label}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      title={title ?? alt}
      itemProp={itemProp}
      loading={loading}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
