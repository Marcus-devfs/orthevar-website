import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Página não encontrada",
};

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-3xl flex-col justify-center px-5 py-24 sm:px-8">
      <p className="text-[0.72rem] tracking-[0.28em] text-gold uppercase">404</p>
      <h1 className="font-display mt-4 text-5xl text-parchment">Este caminho não existe</h1>
      <p className="mt-5 max-w-xl leading-relaxed text-parchment/75">
        A página não faz parte do site de ORTHÉVAR. Volte ao início ou acompanhe o que já foi publicado.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link href="/" className="btn btn-solid">
          Início
        </Link>
        <Link href="/desenvolvimento" className="btn btn-ghost">
          Desenvolvimento
        </Link>
      </div>
    </div>
  );
}
