
'use client';

import { useState } from 'react';

interface ProjectImageProps {
  src: string;
  alt: string;
}

export function ProjectImage({ src, alt }: ProjectImageProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Thumbnail */}
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="block w-full overflow-hidden rounded border border-outline cursor-zoom-in focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
        aria-label={`Enlarge image: ${alt}`}
      >
        <img
          src={src}
          alt={alt}
          className="block w-full aspect-video object-cover transition-transform duration-200 hover:scale-105"
          loading="lazy"
        />
      </button>

      {/* Lightbox */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-6"
          onClick={() => setIsOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={alt}
        >
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="absolute right-6 top-6 text-white text-3xl hover:opacity-70"
            aria-label="Close image preview"
          >
            ×
          </button>

          <img
            src={src}
            alt={alt}
            className="max-h-[85vh] max-w-[90vw] rounded object-contain shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      )}
    </>
  );
}
