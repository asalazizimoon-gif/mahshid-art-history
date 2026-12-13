import React, { useState } from 'react';

interface ArtworkImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  fallbackTitle?: string;
}

export function ArtworkImage({
  src,
  alt,
  fallbackTitle,
  className = '',
  ...rest
}: ArtworkImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-light-primary-container dark:bg-dark-primary-container text-light-primary dark:text-dark-primary p-6 text-center border border-light-outline dark:border-dark-outline ${className}`}
      >
        <span className="material-symbols-outlined text-[36px] mb-2" aria-hidden="true">
          museum
        </span>
        <span className="font-headline text-headline-sm text-light-on-primary-container dark:text-dark-on-primary-container">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      {...rest}
    />
  );
}
