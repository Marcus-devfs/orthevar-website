import type { Metadata } from "next";
import { CommunitySection } from "@/components/CommunitySection";
import { SectionHeading } from "@/components/SectionHeading";
import { discordUrl, githubUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Comunidade",
  description:
    "Como acompanhar ORTHÉVAR e registrar interesse em testar, sem conta e sem banco de dados nesta versão.",
};

export default function CommunityPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
      <SectionHeading as="h1" eyebrow="Comunidade" title="Perto do desenvolvimento, sem pressa">
        Quem quiser acompanhar o universo encontra aqui o que já está aberto. Testes fechados e o
        Discord entram quando houver um endereço real.
      </SectionHeading>
      <div className="mt-14">
        <CommunitySection discordUrl={discordUrl()} githubUrl={githubUrl()} />
      </div>
    </div>
  );
}
