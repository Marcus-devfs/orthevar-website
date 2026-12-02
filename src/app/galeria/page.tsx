import type { Metadata } from "next";
import { GalleryGrid } from "@/components/GalleryGrid";
import { SectionHeading } from "@/components/SectionHeading";
import { deliveries } from "@/content/deliveries";
import { itemsForDelivery } from "@/content/gallery";

export const metadata: Metadata = {
  title: "Galeria",
  description:
    "Capturas reais do protótipo de ORTHÉVAR, da fundação técnica aos arredores da academia.",
};

export default function GalleryPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
      <SectionHeading as="h1" eyebrow="Galeria" title="Capturas do protótipo">
        As imagens da Entrega 3 mostram os arredores da academia na build validada no MacBook Air
        M5. As entregas anteriores incluem a cena de prova do pipeline e o campo de testes. Não há
        vídeo de exploração publicado e não há imagens inventadas do jogo final.
      </SectionHeading>
      <div className="mt-16 space-y-16">
        {deliveries
          .filter((delivery) => itemsForDelivery(delivery.id).length > 0)
          .map((delivery) => (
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
