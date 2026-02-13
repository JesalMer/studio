"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface ImageGalleryProps {
  mainImage: { src: string; alt: string, hint: string };
  images: { src: string; alt: string, hint: string }[];
}

export function ImageGallery({ mainImage, images }: ImageGalleryProps) {
  const allImages = [mainImage, ...images];
  const [selectedImage, setSelectedImage] = useState(allImages[0]);

  return (
    <div className="flex flex-col gap-4">
      <div className="aspect-square overflow-hidden rounded-lg border">
        <Image
          src={selectedImage.src}
          alt={selectedImage.alt}
          width={800}
          height={800}
          className="h-full w-full object-cover"
          data-ai-hint={selectedImage.hint}
        />
      </div>
      <div className="grid grid-cols-4 gap-4">
        {allImages.map((image, index) => (
          <button
            key={index}
            onClick={() => setSelectedImage(image)}
            className={cn(
              "aspect-square overflow-hidden rounded-md border transition-all",
              selectedImage.src === image.src
                ? "ring-2 ring-primary ring-offset-2"
                : "hover:ring-2 hover:ring-primary/50"
            )}
          >
            <Image
              src={image.src}
              alt={image.alt}
              width={200}
              height={200}
              className="h-full w-full object-cover"
              data-ai-hint={image.hint}
            />
            <span className="sr-only">View image {index + 1}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
