"use client";

import Image from "next/image";
import { useState } from "react";

type NewsImageGalleryProps = {
  images: string[];
  title: string;
};

export default function NewsImageGallery({
  images,
  title,
}: NewsImageGalleryProps) {
  const [activeImage, setActiveImage] = useState(images[0]);

  if (!images.length) return null;

  return (
    <div className="space-y-4">
      <div className="relative aspect-[16/9] overflow-hidden rounded-[2rem] border border-border bg-primary/5 shadow-sm">
        <Image
          src={activeImage}
          alt={title}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 900px"
          className="object-contain object-center p-2"
        />
      </div>

      {images.length > 1 && (
        <div className="flex gap-3 overflow-x-auto pb-2">
          {images.map((image, index) => {
            const isActive = activeImage === image;

            return (
              <button
                key={image}
                type="button"
                onClick={() => setActiveImage(image)}
                className={`relative h-20 w-28 shrink-0 overflow-hidden rounded-2xl border transition-all duration-200 ${
                  isActive
                    ? "border-primary ring-2 ring-primary/20"
                    : "border-border opacity-70 hover:opacity-100"
                }`}
                aria-label={`${title} ${index + 1}`}
              >
                <Image
                  src={image}
                  alt={`${title} ${index + 1}`}
                  fill
                  sizes="112px"
                  className="object-cover object-center"
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
