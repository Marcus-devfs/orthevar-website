import Image from "next/image";
import Link from "next/link";
import { Hero } from "@/components/Hero";
import { SectionHeading } from "@/components/SectionHeading";
import { deliveries } from "@/content/deliveries";
import { galleryItems } from "@/content/gallery";
import { githubUrl } from "@/lib/site";

const featuredIds = ["e3-ponte", "e3-patio", "e3-escadaria", "e3-fonte"];

const statusLabel = {
  concluida: "Concluída",
  integrada: "Integrada",
  "em-desenvolvimento": "Em desenvolvimento",
  planejada: "Em preparação",
} as const;

export default function Home() {
  const featured = featuredIds.flatMap((id) => {
    const item = galleryItems.find((entry) => entry.id === id);
    return item && item.kind === "image" ? [item] : [];
  });

  return (
    <>
      <Hero />

      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <SectionHeading eyebrow="A primeira área" title="A academia já pode ser explorada">
          O aprendiz caminha pelos arredores: ponte, caminhos, escadaria e pátio. É uma captura do
          protótipo, não uma ilustração.
        </SectionHeading>
        <ul className="mt-12 grid gap-6 sm:grid-cols-2">
          {featured.map((item) => (
            <li key={item.id}>
              <Link href="/galeria#entrega-3" className="group block">
                <span className="relative block aspect-[16/10] overflow-hidden border border-gold/20">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </span>
                <span className="mt-3 block text-sm leading-relaxed text-parchment/80">{item.caption}</span>
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/galeria" className="btn btn-ghost mt-8">
          Ver a galeria
        </Link>
      </section>

      <section className="border-y border-gold/15 bg-arcane/25">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
          <SectionHeading eyebrow="Progresso" title="Quatro entregas concluídas">
            A base, o movimento, o aprendiz e os arredores da academia já estão feitos. O próximo
            objetivo são os primeiros feitiços e o sistema de combate.
          </SectionHeading>
          <ol className="mt-12 grid gap-px bg-gold/20 sm:grid-cols-5">
            {deliveries.map((delivery) => (
              <li key={delivery.id} className="bg-ink px-4 py-5">
                <p className="text-[0.68rem] tracking-[0.18em] text-gold uppercase">
                  Entrega {delivery.number}
                </p>
                <p className="font-display mt-3 text-xl leading-tight text-parchment">{delivery.name}</p>
                <p className={`status status-${delivery.status} mt-4`}>{statusLabel[delivery.status]}</p>
              </li>
            ))}
          </ol>
          <Link href="/desenvolvimento" className="btn btn-ghost mt-8">
            Ler a linha do tempo
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <SectionHeading eyebrow="O universo" title="Um universo. Muitas histórias. Um destino.">
          ORTHÉVAR é um universo original em desenvolvimento. O primeiro jogo, A Profecia dos
          Guardiões, começa quando um jovem descobre a magia e entra em uma antiga academia.
        </SectionHeading>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/universo" className="btn btn-solid">
            O que já está definido
          </Link>
          <a href={githubUrl()} className="btn btn-ghost">
            Acompanhar no GitHub
          </a>
        </div>
      </section>
    </>
  );
}
