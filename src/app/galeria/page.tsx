import type { Metadata } from "next";
import { GalleryGrid } from "@/components/GalleryGrid";
import { SectionHeading } from "@/components/SectionHeading";
import { deliveries } from "@/content/deliveries";
import { itemsForDelivery } from "@/content/gallery";

export const metadata: Metadata = {
  title: "Galeria",
  description:
    "Capturas e o vídeo real do protótipo de ORTHÉVAR, organizados por entrega. O que ainda não existe aparece como espaço reservado.",
};

export default function GalleryPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
      <SectionHeading as="h1" eyebrow="Galeria" title="O que já foi capturado">
        As imagens e o vídeo são do protótipo em 2 de dezembro de 2026. Várias capturas foram
        renderizadas por software e não mostram as cores do Mac. Não há imagens inventadas do jogo
        final.
      </SectionHeading>
      <div className="mt-16 space-y-16">
        {deliveries.map((delivery) => (
          <section key={delivery.id} id={delivery.id} className="scroll-mt-28">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
              <h2 className="font-display text-3xl text-parchment">
                Entrega {delivery.number}
                <span className="mt-1 block text-lg text-gold">{delivery.name}</span>
              </h2>
            </div>
            <GalleryGrid items={itemsForDelivery(delivery.id)} />
          </section>
        ))}
      </div>
    </div>
  );
}
