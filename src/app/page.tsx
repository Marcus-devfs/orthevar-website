import Image from "next/image";
import Link from "next/link";
import { CinematicHero } from "@/components/CinematicHero";
import { GalleryGrid } from "@/components/GalleryGrid";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { deliveries, upcoming } from "@/content/deliveries";
import { conceptArt, galleryItems } from "@/content/gallery";
import { experimentalRelease } from "@/content/release";

const statusLabel = {
  concluida: "Concluída",
  integrada: "Integrada",
  "em-desenvolvimento": "Em desenvolvimento",
  planejada: "Em preparação",
  experimental: "Experimental",
} as const;

const pillars = [
  {
    id: "e3-academia",
    title: "A Academia",
    text: "Um centro de conhecimento, magia e tradição, onde começa a jornada. No protótipo, os arredores já podem ser percorridos.",
  },
  {
    id: "conceito-paisagem",
    title: "Exploração",
    text: "Florestas, ruínas, cavernas, vilarejos e regiões misteriosas estão previstas. A paisagem abaixo é direção de arte, não uma área jogável.",
  },
  {
    id: "e4-treino",
    title: "Magia e Combate",
    text: "A build experimental já deixa aprender os primeiros feitiços, mirar com a varinha, defender-se e atingir o boneco de treino.",
  },
  {
    id: "conceito-lobo",
    title: "Criaturas e Inimigos",
    text: "Criaturas mágicas, guardiões antigos e forças corrompidas fazem parte do mundo previsto. Ainda não há criatura implementada.",
  },
];

const featuredIds = ["e3-patio", "e3-fonte", "e4-treino", "conceito-paisagem", "conceito-espirito", "e3-ponte"];

function picture(id: string) {
  const item = [...galleryItems, ...conceptArt].find((entry) => entry.id === id);
  return item && item.kind === "image" ? item : null;
}

export default function Home() {
  const featured = featuredIds.flatMap((id) => {
    const item = picture(id);
    return item ? [item] : [];
  });
  const creatures = conceptArt.filter((item) => item.id !== "conceito-hero" && item.id !== "conceito-paisagem");

  return (
    <>
      <CinematicHero />

      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <SectionHeading eyebrow="O mundo" title="O mundo de ORTHÉVAR">
            Quatro pilares do universo. O que já está no protótipo aparece como captura. O restante é
            direção de arte e ainda não é uma função do jogo.
          </SectionHeading>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {pillars.map((pillar) => {
            const image = picture(pillar.id);
            if (!image) return null;
            return (
              <Reveal key={pillar.id}>
                <article className="tilt group relative min-h-[26rem] overflow-hidden border border-gold/25">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/35 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                    <p className="text-[0.68rem] tracking-[0.2em] text-gold uppercase">
                      {image.origin === "conceito" ? "Direção de arte" : "Captura do protótipo"}
                    </p>
                    <h3 className="font-display mt-2 text-3xl text-parchment">{pillar.title}</h3>
                    <p className="mt-3 max-w-md text-sm leading-relaxed text-parchment/85">{pillar.text}</p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="border-y border-gold/15 bg-arcane/25">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] sm:py-28">
          <Reveal>
            <figure>
              <div className="relative aspect-[16/10] overflow-hidden border border-gold/25">
                <Image
                  src="/concept/paisagem-academia.jpg"
                  alt="Arte de direção da academia entre árvores de outono e um lago. Não é uma captura do jogo."
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3 text-xs tracking-[0.16em] text-parchment/60 uppercase">
                Direção de arte. Não é uma captura do jogo.
              </figcaption>
            </figure>
          </Reveal>
          <Reveal>
            <SectionHeading eyebrow="A história" title="Uma profecia volta a despertar">
              Uma antiga profecia volta a despertar. Como aprendiz da Academia de ORTHÉVAR, você
              descobrirá um legado esquecido, enfrentará forças sombrias e terá de desvendar o
              verdadeiro papel dos Guardiões.
            </SectionHeading>
            <Link href="/universo" className="btn btn-ghost mt-8">
              Descobrir a história
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <SectionHeading eyebrow="Conceitos de criaturas" title="O que poderá habitar este mundo">
            Estudos visuais, não inimigos do protótipo. Nenhuma destas figuras está implementada, e
            os nomes ainda não são canônicos.
          </SectionHeading>
        </Reveal>
        <ul className="mt-12 grid gap-6 sm:grid-cols-2">
          {creatures.map((creature) => (
            <li key={creature.id}>
              <Reveal>
                <article className="tilt overflow-hidden border border-gold/20 bg-ink">
                  <div className="relative aspect-[4/3]">
                    <Image
                      src={creature.src}
                      alt={creature.alt}
                      fill
                      sizes="(min-width: 640px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-5">
                    <p className="text-[0.68rem] tracking-[0.18em] text-gold uppercase">Conceito visual</p>
                    <p className="mt-3 text-sm leading-relaxed text-parchment/80">{creature.caption}</p>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t border-gold/15 bg-arcane/20">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
          <Reveal>
            <SectionHeading eyebrow="Galeria" title="Capturas e direção de arte">
              As capturas mostram o protótipo. As artes conceituais mostram uma ambição visual e
              estão identificadas. Uma não substitui a outra.
            </SectionHeading>
          </Reveal>
          <div className="mt-12">
            <GalleryGrid items={featured} />
          </div>
          <Link href="/galeria" className="btn btn-ghost mt-8">
            Abrir a galeria
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <SectionHeading eyebrow="Progresso" title="Onde o desenvolvimento está">
            As entregas 0 a 3 estão concluídas. A Entrega 4 é a versão experimental de magia e
            combate, ainda sem validação final no Mac.
          </SectionHeading>
        </Reveal>
        <ol className="mt-12 grid gap-4 sm:grid-cols-5">
          {deliveries.map((delivery) => (
            <li key={delivery.id} className="border border-gold/20 bg-arcane/20 px-4 py-5">
              <p className="font-display text-sm tracking-[0.16em] text-gold">E{delivery.number}</p>
              <p className="mt-3 text-sm leading-snug text-parchment">{delivery.name}</p>
              <p className={`status status-${delivery.status} mt-4`}>{statusLabel[delivery.status]}</p>
            </li>
          ))}
        </ol>
        <div className="mt-8 border border-dashed border-gold/30 px-5 py-4">
          <p className="text-[0.72rem] tracking-[0.18em] text-gold uppercase">Ainda não iniciadas</p>
          <p className="mt-3 text-sm leading-relaxed text-parchment/75">
            {upcoming.join(" · ")}. São temas do roadmap, sem data e sem entrega numerada aprovada.
          </p>
        </div>
        <Link href="/desenvolvimento" className="btn btn-ghost mt-8">
          Ler a linha do tempo
        </Link>
      </section>

      <section id="versao-de-teste" className="border-t border-gold/15">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-20 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center sm:py-28">
          <div>
            <p className="text-[0.72rem] tracking-[0.28em] text-gold uppercase">Versão de teste disponível</p>
            <h2 className="font-display mt-4 text-4xl text-parchment sm:text-5xl">
              ORTHÉVAR — {experimentalRelease.version}
            </h2>
            <p className="mt-2 text-gold">{experimentalRelease.codename}</p>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-parchment/80">
              Build experimental {experimentalRelease.build}, commit {experimentalRelease.commit}, para{" "}
              {experimentalRelease.platform}. O arquivo está na Release pública. Ainda não é a versão
              final.
            </p>
            <a href={experimentalRelease.publicUrl} className="btn btn-solid mt-8">
              Baixar para macOS
            </a>
          </div>
          <ul className="space-y-3 border border-gold/25 bg-arcane/30 p-6">
            {experimentalRelease.notes.map((note) => (
              <li key={note} className="flex gap-3 text-sm text-parchment/85">
                <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-gold" />
                <span>{note}</span>
              </li>
            ))}
            <li className="pt-3 text-xs tracking-wide text-parchment/60 uppercase">
              Não é uma versão final.
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}
