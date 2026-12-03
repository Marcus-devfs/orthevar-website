import type { Metadata } from "next";
import { BuildCard } from "@/components/BuildCard";
import { SectionHeading } from "@/components/SectionHeading";
import { builds, downloadFor } from "@/content/builds";

export const metadata: Metadata = {
  title: "Testadores",
  description:
    "A versão experimental v0.4.0 de ORTHÉVAR está na Release pública para macOS com Apple Silicon.",
};

export default function TestersPage() {
  const published = builds.some((build) => downloadFor(build));

  return (
    <div id="versao-de-teste" className="mx-auto max-w-6xl scroll-mt-28 px-5 py-20 sm:px-8 sm:py-28">
      <SectionHeading as="h1" eyebrow="Testadores" title="Builds para macOS">
        As builds pesadas não ficam neste site. O destino previsto é uma GitHub Release. Esta página
        só mostra um botão quando esse arquivo existir de verdade.
      </SectionHeading>
      {published ? (
        <p className="mt-8 max-w-3xl border border-gold/35 px-5 py-4 text-sm leading-relaxed text-parchment/75">
          A versão experimental v0.4.0 está na Release pública, para Mac com Apple Silicon. Ainda
          não é a versão final. As builds anteriores permanecem sem arquivo público.
        </p>
      ) : (
        <p className="mt-8 max-w-3xl border border-dashed border-gold/35 px-5 py-4 text-sm leading-relaxed text-parchment/75">
          Os downloads públicos ainda não estão disponíveis.
        </p>
      )}
      <div className="mt-12 space-y-8">
        {builds.map((build) => (
          <BuildCard key={build.id} build={build} downloadUrl={downloadFor(build)} />
        ))}
      </div>
    </div>
  );
}
