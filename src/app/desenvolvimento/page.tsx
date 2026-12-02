import type { Metadata } from "next";
import { SectionHeading } from "@/components/SectionHeading";
import { Timeline } from "@/components/Timeline";
import { deliveries } from "@/content/deliveries";

export const metadata: Metadata = {
  title: "Desenvolvimento",
  description:
    "Linha do tempo das entregas de ORTHÉVAR: fundação técnica, movimentação, aprendiz provisório e o primeiro ambiente explorável.",
};

export default function DevelopmentPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
      <SectionHeading as="h1" eyebrow="Desenvolvimento" title="Entregas do protótipo">
        O jogo avança em marcos pequenos. As entregas 0 e 1 estão concluídas. A Entrega 2 está
        integrada, sem validação formal registrada. A Entrega 3, o primeiro ambiente explorável,
        está em desenvolvimento. Pull requests e a documentação do jogo continuam em repositório
        fechado, então esta página não publica links que não abrem.
      </SectionHeading>
      <div className="mt-16">
        <Timeline deliveries={deliveries} />
      </div>
    </div>
  );
}
