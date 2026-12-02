"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { GalleryMedia } from "@/content/types";
import { formatDate } from "@/lib/format";

type GalleryLightboxProps = {
  items: GalleryMedia[];
  index: number;
  onClose: () => void;
  onIndex: (index: number) => void;
};

export function GalleryLightbox({ items, index, onClose, onIndex }: GalleryLightboxProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const item = items[index];

  useEffect(() => {
    const previouslyFocused = document.activeElement;
    dialogRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") onIndex((index + 1) % items.length);
      if (event.key === "ArrowLeft") onIndex((index - 1 + items.length) % items.length);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus();
    };
  }, [index, items.length, onClose, onIndex]);

  if (!item) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/92 p-4 sm:p-8">
      <button type="button" className="absolute inset-0 cursor-default" aria-label="Fechar" onClick={onClose} />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="lightbox-caption"
        tabIndex={-1}
        className="relative z-10 flex max-h-full w-full max-w-5xl flex-col outline-none"
      >
        <div className="mb-3 flex items-center justify-between gap-3">
          <p className="text-xs tracking-[0.16em] text-gold uppercase">
            {index + 1} / {items.length}
          </p>
          <button type="button" className="btn btn-ghost px-4 py-2" onClick={onClose}>
            <X aria-hidden="true" size={16} />
            Fechar
          </button>
        </div>
        <div className="relative flex min-h-0 flex-1 items-center justify-center bg-black">
          {item.kind === "image" ? (
            <div className="relative h-[72vh] w-full">
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>
          ) : (
            <video
              key={item.src}
              controls
              poster={item.poster}
              preload="metadata"
              aria-label={item.alt}
              className="max-h-[72vh] w-full"
            >
              <source src={item.src} type="video/mp4" />
            </video>
          )}
          {items.length > 1 ? (
            <>
              <button
                type="button"
                className="absolute top-1/2 left-3 -translate-y-1/2 rounded-full border border-gold/40 bg-ink/80 p-3 text-parchment"
                aria-label="Anterior"
                onClick={() => onIndex((index - 1 + items.length) % items.length)}
              >
                <ChevronLeft aria-hidden="true" size={18} />
              </button>
              <button
                type="button"
                className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full border border-gold/40 bg-ink/80 p-3 text-parchment"
                aria-label="Próxima"
                onClick={() => onIndex((index + 1) % items.length)}
              >
                <ChevronRight aria-hidden="true" size={18} />
              </button>
            </>
          ) : null}
        </div>
        <div className="bg-arcane/80 px-4 py-4">
          <p id="lightbox-caption" className="text-sm leading-relaxed text-parchment">
            {item.caption}
          </p>
          <p className="mt-2 text-xs tracking-wide text-parchment/60 uppercase">{formatDate(item.date)}</p>
        </div>
      </div>
    </div>
  );
}
