import type { Metadata } from "next";
import { BuildCard } from "@/components/BuildCard";
import { SectionHeading } from "@/components/SectionHeading";
import { builds, downloadFor } from "@/content/builds";

export const metadata: Metadata = {
  title: "Testadores",
  description:
    "Builds macOS de ORTHÉVAR. A Entrega 3 foi validada no MacBook Air M5, mas ainda não há download público.",
};

export default function TestersPage() {
  const published = builds.some((build) => downloadFor(build));

  return (
    <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
      <SectionHeading as="h1" eyebrow="Testadores" title="Builds para macOS">
        As builds pesadas não ficam neste site. O destino previsto é uma GitHub Release. Esta página
        só mostra um botão quando esse arquivo existir de verdade.
      </SectionHeading>
      {!published ? (
        <p className="mt-8 max-w-3xl border border-dashed border-gold/35 px-5 py-4 text-sm leading-relaxed text-parchment/75">
          Os downloads públicos ainda não estão disponíveis. Não há uma GitHub Release com arquivo
          de build. A build mais recente validada no MacBook Air M5 é a prototipo-e3-r4, dos
          arredores da academia. Os requisitos e a instalação abaixo ficam prontos para quando o
          arquivo for publicado.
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
