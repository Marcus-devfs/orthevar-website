"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { nav, site } from "@/lib/site";

export function Header() {
  const pathname = usePathname();
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const open = menuPath === pathname;

  return (
    <header className="sticky top-0 z-40 border-b border-gold/15 bg-ink/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/brand/emblem.png"
            alt=""
            width={360}
            height={241}
            className="size-9 rounded-full object-cover ring-1 ring-gold/50"
          />
          <span className="font-display text-sm tracking-[0.22em] text-parchment">
            {site.name}
          </span>
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-7 lg:flex">
          {nav.map((item) => {
            const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`text-[0.78rem] tracking-[0.16em] uppercase transition-colors ${
                  active ? "text-gold" : "text-parchment/75 hover:text-parchment"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <Link href="/comunidade" className="btn btn-solid hidden lg:inline-flex">
          Acompanhar o projeto
        </Link>

        <button
          type="button"
          className="inline-flex size-11 items-center justify-center rounded-full border border-gold/30 text-parchment lg:hidden"
          aria-expanded={open}
          aria-controls="menu-mobile"
          onClick={() => setMenuPath(open ? null : pathname)}
        >
          <span className="sr-only">{open ? "Fechar menu" : "Abrir menu"}</span>
          {open ? <X aria-hidden="true" size={18} /> : <Menu aria-hidden="true" size={18} />}
        </button>
      </div>

      {open ? (
        <nav id="menu-mobile" aria-label="Mobile" className="border-t border-gold/15 px-5 py-4 lg:hidden">
          <ul className="flex flex-col">
            {nav.map((item) => {
              const current = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="block py-3 text-sm tracking-[0.14em] text-parchment uppercase"
                    onClick={() => {
                      if (current) setMenuPath(null);
                    }}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
