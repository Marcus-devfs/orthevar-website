import type { Metadata } from "next";
import { BuildCard } from "@/components/BuildCard";
import { SectionHeading } from "@/components/SectionHeading";
import { builds, downloadFor } from "@/content/builds";

export const metadata: Metadata = {
  title: "Testadores",
  description:
    "Builds macOS do protótipo de ORTHÉVAR, com requisitos e instalação. O download só aparece quando houver um link público real.",
};

export default function TestersPage() {
  const published = builds.some((build) => downloadFor(build));

  return (
    <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
      <SectionHeading as="h1" eyebrow="Testadores" title="Builds para macOS">
        As builds pesadas não ficam neste site. O destino previsto é uma GitHub Release. Enquanto
        esse endereço não estiver configurado, a página descreve as builds conhecidas e não inventa
        um botão de download.
      </SectionHeading>
      {!published ? (
        <p className="mt-8 max-w-3xl border border-dashed border-gold/35 px-5 py-4 text-sm leading-relaxed text-parchment/75">
          Nenhuma build está publicada para download. A mais recente com validação formal no Mac é a
          prototipo-e1-r1. A prototipo-e0-r1 também foi executada no Mac. A prototipo-e2-r1 foi
          gerada, sem esse registro formal.
        </p>
      ) : null}
      <div className="mt-12 space-y-8">
        {builds.map((build) => (
          <BuildCard key={build.id} build={build} downloadUrl={downloadFor(build)} />
        ))}
      </div>
    </div>
  );
}
