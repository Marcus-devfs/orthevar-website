import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeading } from "@/components/SectionHeading";
import { Timeline } from "@/components/Timeline";
import { deliveries } from "@/content/deliveries";
import { updates } from "@/content/updates";
import { formatDate } from "@/lib/format";

export const metadata: Metadata = {
  title: "Desenvolvimento",
  description:
    "Linha do tempo de ORTHÉVAR: fundação técnica, movimentação, aprendiz, arredores da academia e a preparação da magia.",
};

export default function DevelopmentPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
      <SectionHeading as="h1" eyebrow="Desenvolvimento" title="Entregas do protótipo">
        As entregas 0 a 3 estão concluídas. A Entrega 3, os arredores da academia, foi validada no
        MacBook Air M5 e integrada à linha principal. A Entrega 4, magia e combate, está em
        preparação: os feitiços listados ainda não existem no jogo. O repositório do jogo permanece
        fechado, então esta página não publica links que não abrem.
      </SectionHeading>
      <div className="mt-16">
        <Timeline deliveries={deliveries} />
      </div>
      <section className="mt-20 border-t border-gold/15 pt-12">
        <h2 className="font-display text-3xl text-parchment">Registro recente</h2>
        <ul className="mt-8 max-w-3xl divide-y divide-gold/15">
          {updates.map((update) => (
            <li key={update.id} className="py-5">
              <time className="text-xs tracking-wide text-gold uppercase" dateTime={update.date}>
                {formatDate(update.date)}
              </time>
              <h3 className="font-display mt-2 text-2xl text-parchment">{update.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-parchment/75">{update.text}</p>
              <Link href={update.href} className="mt-3 inline-flex text-sm text-gold underline underline-offset-4">
                Abrir na linha do tempo
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
