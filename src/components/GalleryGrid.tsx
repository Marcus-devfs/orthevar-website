"use client";

import Image from "next/image";
import { useState } from "react";
import { Play } from "lucide-react";
import type { GalleryItem, GalleryMedia } from "@/content/types";
import { formatDate } from "@/lib/format";
import { isMedia } from "@/content/gallery";
import { GalleryLightbox } from "./GalleryLightbox";

type GalleryGridProps = {
  items: GalleryItem[];
};

export function GalleryGrid({ items }: GalleryGridProps) {
  const media = items.filter(isMedia);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  if (items.length === 0) {
    return (
      <p className="border border-dashed border-gold/30 px-6 py-10 text-sm text-parchment/70">
        Nenhuma captura publicada para esta entrega.
      </p>
    );
  }

  return (
    <>
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <li key={item.id}>
            {item.kind === "placeholder" ? (
              <Placeholder item={item} />
            ) : (
              <button
                type="button"
                className="group block w-full text-left"
                onClick={() => setOpenIndex(media.findIndex((entry) => entry.id === item.id))}
              >
                <span className="relative block aspect-[4/3] overflow-hidden border border-gold/20 bg-black">
                  <Image
                    src={item.kind === "image" ? item.src : item.poster}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  {item.kind === "video" ? (
                    <span className="absolute right-3 bottom-3 inline-flex items-center gap-2 bg-ink/85 px-3 py-1 text-[0.68rem] tracking-[0.16em] text-parchment uppercase">
                      <Play aria-hidden="true" size={12} />
                      Vídeo
                    </span>
                  ) : null}
                </span>
                <Caption item={item} />
              </button>
            )}
          </li>
        ))}
      </ul>
      {openIndex !== null ? (
        <GalleryLightbox
          items={media}
          index={openIndex}
          onClose={() => setOpenIndex(null)}
          onIndex={setOpenIndex}
        />
      ) : null}
    </>
  );
}

function Caption({ item }: { item: GalleryMedia }) {
  return (
    <span className="mt-3 block">
      {item.origin ? (
        <span className="mb-1 block text-[0.68rem] tracking-[0.16em] text-gold uppercase">
          {item.origin === "conceito" ? "Direção de arte" : "Captura do protótipo"}
        </span>
      ) : null}
      <span className="block text-sm leading-relaxed text-parchment/85">{item.caption}</span>
      <time className="mt-2 block text-xs tracking-wide text-parchment/50 uppercase" dateTime={item.date}>
        {formatDate(item.date)}
      </time>
    </span>
  );
}

function Placeholder({ item }: { item: Extract<GalleryItem, { kind: "placeholder" }> }) {
  return (
    <div className="flex h-full min-h-56 flex-col justify-between border border-dashed border-gold/35 bg-arcane/20 p-5">
      <p className="text-[0.68rem] tracking-[0.2em] text-gold uppercase">Conteúdo futuro</p>
      <div>
        <p className="font-display text-2xl text-parchment">{item.title}</p>
        <p className="mt-3 text-sm leading-relaxed text-parchment/70">{item.caption}</p>
      </div>
    </div>
  );
}
