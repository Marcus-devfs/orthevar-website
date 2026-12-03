import type { Metadata } from "next";
import { CommunitySection } from "@/components/CommunitySection";
import { SectionHeading } from "@/components/SectionHeading";
import { discordUrl, githubUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Comunidade",
  description:
    "O que já existe em ORTHÉVAR, o que vem a seguir e como acompanhar o desenvolvimento sem canais inventados.",
};

const phases = [
  {
    title: "Já desenvolvido",
    text: "Fundação técnica, personagem em terceira pessoa, aprendiz com roupas e varinha, e os arredores exploráveis da academia. A Entrega 3 foi validada no MacBook Air M5.",
  },
  {
    title: "Em teste experimental",
    text: "A Entrega 4 já tem Raio Arcano, Impacto Arcano, Escudo Arcano e um boneco de treino. A pré-release v0.4.0 está pública para macOS e ainda aguarda validação no Mac.",
  },
  {
    title: "Próximas etapas",
    text: "Duelo, criaturas, progressão e novas regiões ainda não começaram. Os feitiços da v0.4.0 são o primeiro ensaio, não o sistema definitivo.",
  },
];

export default function CommunityPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
      <SectionHeading as="h1" eyebrow="Comunidade" title="Acompanhe a evolução">
        ORTHÉVAR está no começo. Esta página reúne o que já foi feito, o que vem agora e o único
        canal público já configurado.
      </SectionHeading>
      <ol className="mt-14 grid gap-6 lg:grid-cols-3">
        {phases.map((phase, index) => (
          <li key={phase.title} className="border border-gold/20 bg-arcane/25 p-6">
            <p className="text-[0.68rem] tracking-[0.18em] text-gold uppercase">0{index + 1}</p>
            <h2 className="font-display mt-3 text-2xl text-parchment">{phase.title}</h2>
            <p className="mt-4 text-sm leading-relaxed text-parchment/78">{phase.text}</p>
          </li>
        ))}
      </ol>
      <div className="mt-16">
        <CommunitySection discordUrl={discordUrl()} githubUrl={githubUrl()} />
      </div>
    </div>
  );
}
