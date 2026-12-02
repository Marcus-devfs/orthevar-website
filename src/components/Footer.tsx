import Link from "next/link";
import { githubUrl, nav, site } from "@/lib/site";

export function Footer() {
  const github = githubUrl();

  return (
    <footer className="border-t border-gold/15 bg-ink">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-display text-lg tracking-[0.18em] text-parchment">{site.name}</p>
          <p className="mt-2 text-sm text-gold">{site.game}</p>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-parchment/70">{site.nameNote}</p>
        </div>
        <nav aria-label="Rodapé">
          <p className="text-[0.72rem] tracking-[0.22em] text-gold uppercase">Mapa</p>
          <ul className="mt-4 space-y-2">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-sm text-parchment/80 hover:text-parchment">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="text-[0.72rem] tracking-[0.22em] text-gold uppercase">Repositório</p>
          <a
            href={github}
            className="mt-4 inline-flex text-sm text-parchment underline decoration-gold/40 underline-offset-4 hover:decoration-gold"
          >
            Site no GitHub
          </a>
          <p className="mt-4 text-sm leading-relaxed text-parchment/65">
            O repositório do jogo ainda não é público. O link acima é o do site.
          </p>
        </div>
      </div>
      <div className="border-t border-gold/10 px-5 py-5 text-center text-xs tracking-[0.14em] text-parchment/50 uppercase">
        Projeto independente em desenvolvimento
      </div>
    </footer>
  );
}
