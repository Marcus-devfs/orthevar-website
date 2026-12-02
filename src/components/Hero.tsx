import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

export function Hero() {
  return (
    <section className="bg-ink">
      <div className="relative aspect-[1474/898] w-full sm:aspect-auto sm:h-[68svh] sm:max-h-[760px]">
        <Image
          src="/brand/key-art.jpg"
          alt="Arte de direção: academia de magia entre montanhas, cachoeiras e uma ponte de pedra, com o símbolo e o nome ORTHÉVAR."
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-ink to-transparent" />
      </div>

      <div className="mx-auto max-w-6xl px-5 pt-2 pb-16 sm:px-8 sm:pb-24">
        <p className="text-[0.72rem] tracking-[0.28em] text-gold uppercase">
          Projeto independente em desenvolvimento
        </p>
        <h1 className="font-display mt-4 text-4xl leading-none text-parchment sm:text-6xl">
          {site.name}
        </h1>
        <p className="font-display mt-4 text-xl text-gold sm:text-2xl">{site.game}</p>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-parchment/90 sm:text-xl">
          {site.tagline}
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/universo" className="btn btn-solid">
            Conheça o universo
          </Link>
          <Link href="/desenvolvimento" className="btn btn-ghost">
            Acompanhe o desenvolvimento
          </Link>
        </div>
        <p className="mt-8 max-w-md text-xs leading-relaxed tracking-wide text-parchment/60 uppercase">
          Arte de direção da academia entre as montanhas. Não é uma captura do jogo.
          Nome provisório, sem apresentação de registro jurídico.
        </p>
      </div>
    </section>
  );
}
