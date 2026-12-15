import { useState } from 'react';
import { Flame } from 'lucide-react';

interface ResilientImageProps {
  src?: string;
  alt: string;
  title?: string;
  className?: string;
  containerClassName?: string;
}

export function ResilientImage({
  src,
  alt,
  title,
  className = 'w-full h-full object-cover',
  containerClassName = 'relative overflow-hidden bg-[#EFEFED]',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`${containerClassName} flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#EFEFED] to-[#E4E4E0] text-[#52525B]`}
        role="img"
        aria-label={alt}
      >
        <Flame className="w-8 h-8 text-[#B91C1C] mb-3 opacity-80" strokeWidth={1.5} />
        <span className="font-serif text-base font-semibold text-[#18181B]">
          {title || alt}
        </span>
      </div>
    );
  }

  return (
    <div className={containerClassName}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setHasError(true)}
        className={className}
      />
    </div>
  );
}
