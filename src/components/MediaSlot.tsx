import { useEffect, useState } from 'react';
import { ImagePlus, Store } from 'lucide-react';

interface PhotoSlotProps {
  src: string;
  alt: string;
  label: string;
  hint: string;
  aspectClass?: string;
}

export function PhotoSlot({
  src,
  alt,
  label,
  hint,
  aspectClass = 'aspect-[4/3]',
}: PhotoSlotProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  const showImage = Boolean(src.trim()) && !failed;

  return (
    <figure className="flex flex-col">
      <div
        className={`relative w-full ${aspectClass} rounded-2xl overflow-hidden ${
          showImage
            ? 'bg-[#EAF6FE] border border-[#CCE6F6]'
            : 'bg-[#EAF6FE]/70 border-2 border-dashed border-[#9BD4F5]'
        }`}
      >
        {showImage ? (
          <img
            src={src}
            alt={alt}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-5 text-center">
            <div className="w-11 h-11 rounded-2xl bg-[#FFFFFF] border border-[#CCE6F6] text-[#0369A1] flex items-center justify-center mb-3">
              <ImagePlus className="w-5 h-5" aria-hidden="true" />
            </div>
            <p className="font-display text-base font-bold text-[#0F172A] leading-snug">
              {label}
            </p>
            <p className="mt-1 text-xs text-[#475569] leading-relaxed max-w-[200px]">
              {hint}
            </p>
          </div>
        )}
      </div>

      {showImage && (
        <figcaption className="mt-2 text-xs font-medium text-[#475569]">
          {label}
        </figcaption>
      )}
    </figure>
  );
}

interface LogoSlotProps {
  src: string;
  alt: string;
  className?: string;
}

export function LogoSlot({
  src,
  alt,
  className = 'h-10 w-auto',
}: LogoSlotProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  const showImage = Boolean(src.trim()) && !failed;

  if (showImage) {
    return (
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`${className} object-contain shrink-0`}
      />
    );
  }

  return (
    <span
      className="w-9 h-9 rounded-xl bg-[#EAF6FE] border border-[#CCE6F6] text-[#0369A1] flex items-center justify-center shrink-0"
      aria-hidden="true"
    >
      <Store className="w-4 h-4" />
    </span>
  );
}
