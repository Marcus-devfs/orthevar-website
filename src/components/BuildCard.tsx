import { Download } from "lucide-react";
import type { GameBuild } from "@/content/types";
import { formatDate } from "@/lib/format";

type BuildCardProps = {
  build: GameBuild;
  downloadUrl: string | null;
};

export function BuildCard({ build, downloadUrl }: BuildCardProps) {
  return (
    <article className="border border-gold/20 bg-arcane/30 p-6 sm:p-8">
      <div className="flex flex-wrap items-center gap-3">
        <h3 className="font-display text-2xl text-parchment">{build.version}</h3>
        <span className={`status ${build.validated ? "status-concluida" : "status-integrada"}`}>
          {build.validated ? "Validada no Mac" : "Sem validação formal"}
        </span>
      </div>
      <p className="mt-3 text-sm tracking-wide text-parchment/60 uppercase">
        {build.platform}
        <span aria-hidden="true"> · </span>
        <time dateTime={build.date}>{formatDate(build.date)}</time>
      </p>
      <p className="mt-4 leading-relaxed text-parchment/80">{build.summary}</p>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Section title="Mudanças" items={build.changes} />
        <Section title="Requisitos" items={build.requirements} />
        <Section title="Instalação" items={build.install} ordered />
        <Section title="Controles" items={build.controls} />
      </div>

      <div className="mt-8 border-t border-gold/15 pt-6">
        {downloadUrl ? (
          <a href={downloadUrl} className="btn btn-solid">
            <Download aria-hidden="true" size={16} />
            Baixar para macOS
          </a>
        ) : (
          <p className="max-w-2xl text-sm leading-relaxed text-parchment/70">
            Não há link público de download. Os arquivos pesados ficam previstos para GitHub Releases e não são
            hospedados neste site. Quando um endereço real for configurado, o botão aparece apenas na build
            macOS validada.
          </p>
        )}
      </div>
    </article>
  );
}

function Section({
  title,
  items,
  ordered = false,
}: {
  title: string;
  items: string[];
  ordered?: boolean;
}) {
  const List = ordered ? "ol" : "ul";
  return (
    <div>
      <h4 className="text-[0.72rem] tracking-[0.2em] text-gold uppercase">{title}</h4>
      <List className={`mt-3 space-y-2 text-sm leading-relaxed text-parchment/78 ${ordered ? "list-decimal pl-5" : ""}`}>
        {items.map((item) => (
          <li key={item} className={ordered ? "" : "flex gap-3"}>
            {ordered ? (
              item
            ) : (
              <>
                <span aria-hidden="true" className="mt-2 size-1 shrink-0 rounded-full bg-gold" />
                <span>{item}</span>
              </>
            )}
          </li>
        ))}
      </List>
    </div>
  );
}
