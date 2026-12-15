import React from "react";

export interface ArtworkImageProps {
  src?: string;
  alt?: string;
  className?: string;
}

export const ArtworkImage: React.FC<ArtworkImageProps> = ({
  src = "",
  alt = "",
  className = "",
}) => {
  if (!src) return null;
  return <img src={src} alt={alt} className={className} />;
};

export default ArtworkImage;
