import { useState } from 'react';
import { ImageIcon } from 'lucide-react';

interface ClinicImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  priority?: boolean;
  caption?: string;
}

export function ClinicImage({
  src,
  alt,
  className = '',
  containerClassName = '',
  priority = false,
  caption,
}: ClinicImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className={`flex flex-col ${containerClassName}`}>
      <div className="relative flex-1 overflow-hidden bg-[#EFEAE1]">
        {hasError ? (
          <div className="flex h-full min-h-[260px] w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#F6F2EB] via-[#EAF2F0] to-[#EDE7DC] p-6 text-center text-[#55615F]">
            <ImageIcon className="h-8 w-8 text-[#7DA6A0]" strokeWidth={1.5} aria-hidden="true" />
            <p className="max-w-xs text-sm font-medium text-[#242B2A]">{alt}</p>
            <p className="text-xs text-[#55615F]">Espaço reservado para foto real da clínica</p>
          </div>
        ) : (
          <img
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding={priority ? 'sync' : 'async'}
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className={`h-full w-full object-cover ${className}`}
          />
        )}
      </div>
      {caption ? (
        <figcaption className="mt-2.5 text-xs leading-relaxed text-[#55615F]">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
