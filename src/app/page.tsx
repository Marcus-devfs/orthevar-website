import Image from "next/image";
import Link from "next/link";
import { CommunitySection } from "@/components/CommunitySection";
import { DeliveryCard } from "@/components/DeliveryCard";
import { Hero } from "@/components/Hero";
import { SectionHeading } from "@/components/SectionHeading";
import { deliveries } from "@/content/deliveries";
import { isMedia, mediaItems } from "@/content/gallery";
import { updates } from "@/content/updates";
import { discordUrl, githubUrl } from "@/lib/site";
import { formatDate } from "@/lib/format";

export default function Home() {
  const preview = mediaItems().filter((item) => item.kind === "image").slice(0, 4);

  return (
    <>
      <Hero />

      <section className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
        <SectionHeading eyebrow="O universo" title="Fantasia, magia e uma academia antiga">
          ORTHÉVAR é um universo original em desenvolvimento. O primeiro jogo, A Profecia dos
          Guardiões, acompanha um jovem que descobre a magia e entra em uma antiga academia. O
          mundo previsto segue depois por florestas, vilarejos, montanhas, ruínas e fortalezas.
        </SectionHeading>
        <Link href="/universo" className="btn btn-ghost mt-8">
          Ler o que já está definido
        </Link>
      </section>

      <section className="border-y border-gold/15 bg-arcane/25">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <SectionHeading eyebrow="O primeiro jogo" title="A Profecia dos Guardiões" as="h2">
            A premissa aprovada é simples: uma família ligada a uma guerra mágica de gerações
            anteriores, quatro fragmentos de um bruxo que não foi destruído por completo, e uma
            profecia quase esquecida. Nomes e vários detalhes continuam provisórios. O site não
            antecipa o desfecho.
          </SectionHeading>
          <div className="border border-gold/20 p-8">
            <p className="text-[0.72rem] tracking-[0.22em] text-gold uppercase">Estado atual</p>
            <p className="font-display mt-4 text-3xl text-parchment">Protótipo jogável no Mac</p>
            <p className="mt-4 leading-relaxed text-parchment/75">
              Já existem movimentação validada e um aprendiz provisório com varinha. Ainda não há
              feitiço, campanha jogável nem o primeiro ambiente explorável. Esse ambiente é a
              Entrega 3, em desenvolvimento.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
        <SectionHeading eyebrow="Últimas atualizações" title="O que mudou em 2 de dezembro de 2026" />
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {updates.map((update) => (
            <article key={update.id} className="border border-gold/20 p-6">
              <time className="text-xs tracking-wide text-gold uppercase" dateTime={update.date}>
                {formatDate(update.date)}
              </time>
              <h3 className="font-display mt-4 text-2xl text-parchment">{update.title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-parchment/75">{update.text}</p>
              <Link href={update.href} className="mt-6 inline-flex text-sm text-gold underline underline-offset-4">
                Abrir a entrega
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-gold/15 bg-arcane/20">
        <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
          <SectionHeading eyebrow="Evolução" title="Quatro entregas, uma de cada vez">
            Cada marco novo entra pelos arquivos de conteúdo, sem reconstruir a página.
          </SectionHeading>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {deliveries.map((delivery) => (
              <DeliveryCard key={delivery.id} delivery={delivery} compact />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
        <SectionHeading eyebrow="Galeria" title="Capturas reais do protótipo">
          Só entram imagens e vídeos que já existem. O que ainda não foi capturado fica marcado
          como conteúdo futuro.
        </SectionHeading>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2">
          {preview.map((item) =>
            isMedia(item) && item.kind === "image" ? (
              <li key={item.id}>
                <Link href={`/galeria#${item.deliveryId}`} className="group block">
                  <span className="relative block aspect-[16/10] overflow-hidden border border-gold/20">
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      sizes="(min-width: 640px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </span>
                  <span className="mt-3 block text-sm text-parchment/75">{item.caption}</span>
                </Link>
              </li>
            ) : null,
          )}
        </ul>
        <Link href="/galeria" className="btn btn-ghost mt-8">
          Abrir a galeria
        </Link>
      </section>

      <section className="border-t border-gold/15">
        <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
          <SectionHeading eyebrow="Comunidade" title="Acompanhe e, quando houver vaga, teste">
            O canal ainda é simples de propósito. Discord só aparece com um convite real, e o
            formulário não guarda dados.
          </SectionHeading>
          <div className="mt-12">
            <CommunitySection discordUrl={discordUrl()} githubUrl={githubUrl()} />
          </div>
        </div>
      </section>
    </>
  );
}
