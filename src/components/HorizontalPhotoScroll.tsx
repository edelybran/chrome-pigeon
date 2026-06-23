"use client";

import { useRef } from "react";
import Image from "next/image";

type Photo = {
  src: string;
  alt: string;
};

export default function HorizontalPhotoScroll({ photos }: { photos: Photo[] }) {
  const containerRef = useRef<HTMLDivElement>(null);

  function handleWheel(e: React.WheelEvent<HTMLDivElement>) {
    const gallery = containerRef.current;
    if (!gallery) return;

    if (window.innerWidth < 768) return;
    
    e.preventDefault();
    gallery.scrollLeft += e.deltaY;
  }

  return (
    <div
      ref={containerRef}
      onWheel={handleWheel}
      className="flex flex-col gap-4 md:flex-row md:overflow-x-auto md:overflow-y-hidden md:overscroll-x-contain md:pb-4"
    >
      {photos.map((p) => (
        <div
          key={p.src}
          className="overflow-hidden bg-black/5 md:h-[70vh] md:flex-shrink-0"
        >
          <Image
            src={p.src}
            alt={p.alt}
            width={1600}
            height={1200}
            className="h-auto w-full md:h-full md:w-auto md:object-cover"
          />
        </div>
      ))}
    </div>
  );
}
