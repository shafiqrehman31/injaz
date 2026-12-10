import React, { useEffect, useState } from 'react';
import { Building2 } from 'lucide-react';
import { getFallbackMediaUrl, resolveMediaUrl } from '../data/mediaAssets';

interface ResilientImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackTitle?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle,
  ...props
}) => {
  const resolvedSrc = resolveMediaUrl(src, '');
  const [activeSrc, setActiveSrc] = useState(resolvedSrc);
  const [usedFallback, setUsedFallback] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setActiveSrc(resolvedSrc);
    setUsedFallback(false);
    setFailed(false);
  }, [resolvedSrc]);

  const handleError = () => {
    if (!usedFallback) {
      const nextFallback = getFallbackMediaUrl(activeSrc);
      if (nextFallback && nextFallback !== activeSrc) {
        setUsedFallback(true);
        setActiveSrc(nextFallback);
        return;
      }
    }
    setFailed(true);
  };

  if (failed || !activeSrc) {
    const isClientLogo = resolvedSrc.includes('/images/clients/');
    if (isClientLogo) {
      return (
        <div
          className="flex items-center justify-center w-full h-full px-2 text-center"
          role="img"
          aria-label={alt || fallbackTitle || 'Client partner'}
        >
          <span className="text-xs font-bold text-[#0B323D] tracking-tight line-clamp-2">
            {fallbackTitle || alt || 'Partner'}
          </span>
        </div>
      );
    }

    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#0B323D] to-[#124857] text-white/80 p-6 text-center ${className}`}
        role="img"
        aria-label={alt || fallbackTitle || 'Injaz Builders visual'}
      >
        <Building2 className="w-8 h-8 text-[#7AB8E5] mb-2" aria-hidden="true" />
        <span className="text-xs font-medium tracking-wide text-white/90">
          {fallbackTitle || alt || 'Injaz Builders'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={activeSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={handleError}
      className={className}
      loading={props.loading ?? 'lazy'}
      {...props}
    />
  );
};
