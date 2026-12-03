"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { experimentalRelease } from "@/content/release";
import { site } from "@/lib/site";

const motes = [
  { left: "18%", top: "24%", delay: "0s", tone: "bg-sky-200/80" },
  { left: "72%", top: "18%", delay: "1.2s", tone: "bg-gold/80" },
  { left: "46%", top: "32%", delay: "2.1s", tone: "bg-sky-100/70" },
  { left: "84%", top: "42%", delay: "0.6s", tone: "bg-gold/70" },
  { left: "28%", top: "48%", delay: "2.8s", tone: "bg-sky-200/60" },
  { left: "61%", top: "58%", delay: "1.7s", tone: "bg-parchment/70" },
  { left: "12%", top: "62%", delay: "3.2s", tone: "bg-gold/60" },
  { left: "90%", top: "28%", delay: "2.4s", tone: "bg-sky-200/70" },
];

export function CinematicHero() {
  const frame = useRef<HTMLElement>(null);

  function onPointerMove(event: React.PointerEvent<HTMLElement>) {
    const node = frame.current;
    if (!node || event.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = node.getBoundingClientRect();
    node.style.setProperty("--mx", String((event.clientX - rect.left) / rect.width - 0.5));
    node.style.setProperty("--my", String((event.clientY - rect.top) / rect.height - 0.5));
  }

  function onPointerLeave() {
    frame.current?.style.setProperty("--mx", "0");
    frame.current?.style.setProperty("--my", "0");
  }

  return (
    <section
      ref={frame}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className="hero-frame relative isolate min-h-[92svh] overflow-hidden bg-ink"
    >
      <div className="hero-scene absolute inset-[-4%]">
        <Image
          src="/concept/hero.jpg"
          alt="Arte de direção: um aprendiz lança magia azul contra um boneco de madeira, diante da academia ao fim da tarde. Não é uma captura do jogo."
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_42%]"
        />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-ink/15" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink/75 via-ink/10 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-ink/70 to-transparent" />
      <div className="hero-dust pointer-events-none absolute inset-0" aria-hidden="true">
        {motes.map((mote) => (
          <span
            key={`${mote.left}-${mote.top}`}
            className={`mote absolute size-1.5 rounded-full blur-[0.5px] ${mote.tone}`}
            style={{ left: mote.left, top: mote.top, animationDelay: mote.delay }}
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto flex min-h-[92svh] max-w-6xl flex-col justify-end px-5 pt-28 pb-14 sm:px-8 sm:pb-20">
        <p className="text-[0.72rem] tracking-[0.32em] text-gold uppercase">
          Projeto independente em desenvolvimento
        </p>
        <h1 className="font-display mt-4 text-5xl leading-none text-parchment sm:text-7xl">{site.name}</h1>
        <p className="font-display mt-3 text-xl text-gold sm:text-3xl">{site.game}</p>
        <p className="mt-5 max-w-xl text-lg text-parchment sm:text-2xl">{site.tagline}</p>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-parchment/85 sm:text-base">
          Um RPG de fantasia em terceira pessoa. O protótipo experimental já deixa explorar os
          arredores da academia e testar os primeiros feitiços.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href={experimentalRelease.publicUrl} className="btn btn-solid">
            Baixar versão de teste
          </a>
          <Link href="/universo" className="btn btn-ghost">
            Conhecer o universo
          </Link>
        </div>
        <p className="mt-6 max-w-lg text-[0.68rem] tracking-[0.14em] text-parchment/70 uppercase">
          Arte de direção. A imagem não é uma captura do jogo.
        </p>
      </div>
    </section>
  );
}
