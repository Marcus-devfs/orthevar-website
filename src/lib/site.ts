export const site = {
  name: "ORTHÉVAR",
  game: "A Profecia dos Guardiões",
  tagline: "Um universo. Muitas histórias. Um destino.",
  description:
    "Site oficial de ORTHÉVAR, universo original de fantasia em desenvolvimento. O primeiro jogo, A Profecia dos Guardiões, já tem os arredores da academia exploráveis. A magia e o combate vêm a seguir.",
  nameNote:
    "ORTHÉVAR é um nome provisório aprovado para o desenvolvimento visual. Este site não apresenta a marca como registro jurídico.",
} as const;

export const nav = [
  { href: "/", label: "Início" },
  { href: "/universo", label: "O universo" },
  { href: "/desenvolvimento", label: "Desenvolvimento" },
  { href: "/galeria", label: "Galeria" },
  { href: "/testadores", label: "Testadores" },
  { href: "/comunidade", label: "Comunidade" },
] as const;

export function siteUrl() {
  const raw = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  try {
    return new URL(raw);
  } catch {
    return new URL("http://localhost:3000");
  }
}

export function discordUrl() {
  const url = process.env.NEXT_PUBLIC_DISCORD_URL?.trim();
  if (!url || !url.startsWith("https://")) return null;
  return url;
}

export function githubUrl() {
  const url = process.env.NEXT_PUBLIC_GITHUB_URL?.trim();
  if (url && url.startsWith("https://")) return url;
  return "https://github.com/Marcus-devfs/orthevar-website";
}

/** Public macOS build file. Empty until a real GitHub Release URL is set. */
export function macosBuildUrl() {
  const url = process.env.NEXT_PUBLIC_MACOS_BUILD_URL?.trim();
  if (!url || !url.startsWith("https://")) return null;
  return url;
}
