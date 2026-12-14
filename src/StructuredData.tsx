import { useEffect } from 'react';

interface ArtworkJsonLdProps {
  title: string;
  period: string;
  dateCreated: string;
  medium: string;
  museum: string;
  imageUrl: string;
  licenseUrl: string;
}

export function ArtworkJsonLd({
  title,
  period,
  dateCreated,
  medium,
  museum,
  imageUrl,
  licenseUrl,
}: ArtworkJsonLdProps) {
  useEffect(() => {
    const scriptId = 'artwork-json-ld';
    let scriptEl = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = scriptId;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }

    const schema = {
      '@context': 'https://schema.org',
      '@type': 'VisualArtwork',
      name: title,
      artform: medium,
      temporalCoverage: period,
      dateCreated,
      image: imageUrl,
      license: licenseUrl,
      holdingInstitution: { '@type': 'Museum', name: museum },
    };

    scriptEl.textContent = JSON.stringify(schema);

    return () => {
      const existing = document.getElementById(scriptId);
      if (existing) existing.remove();
    };
  }, [title, period, dateCreated, medium, museum, imageUrl, licenseUrl]);

  return null;
}
