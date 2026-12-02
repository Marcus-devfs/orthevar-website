# ORTHÉVAR — site oficial

Site do universo ORTHÉVAR e do primeiro jogo, **A Profecia dos Guardiões**. Projeto independente em desenvolvimento. O nome é provisório e não é apresentado como registro jurídico.

## Arquitetura

Next.js 16 (App Router), TypeScript, Tailwind CSS e Lucide. As páginas são estáticas. O que muda com o tempo — entregas, galeria e builds — fica em `src/content`, para uma entrega nova não exigir reconstruir o layout.

Não há autenticação nem banco de dados. O formulário de interesse não envia dados. Builds pesadas não são hospedadas aqui: o download de macOS só aparece se `NEXT_PUBLIC_MACOS_BUILD_URL` apontar para uma release real.

## Pastas

```
src/app                rotas, metadados, ícone, sitemap
src/components         Header, Footer, Hero, seções e cartões
src/content            entregas, galeria, builds, universo e atualizações
src/lib                endereço do site e links configuráveis
public/brand           arte de direção e símbolo
public/gallery         capturas reais do protótipo
```

## Rodar localmente

```bash
npm install
cp .env.example .env.local
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

## Conteúdo

- `src/content/deliveries.ts` — entregas da timeline.
- `src/content/gallery.ts` — imagens, vídeos e espaços futuros.
- `src/content/builds.ts` — builds, requisitos e instalação.
- `src/content/universe.ts` — textos do universo, só com o que a documentação narrativa já aprovou.
- `src/content/updates.ts` — notas da página inicial.

Uma imagem nova entra em `public/gallery` e ganha um item em `gallery.ts`. Um placeholder usa `kind: "placeholder"` e não abre lightbox.

## Links que dependem de configuração

| Variável | Efeito |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | URL canônica, Open Graph, sitemap |
| `NEXT_PUBLIC_DISCORD_URL` | Botão do Discord. Vazio oculta o link |
| `NEXT_PUBLIC_GITHUB_URL` | Repositório público. O padrão é este site |
| `NEXT_PUBLIC_MACOS_BUILD_URL` | Download só de uma build marcada com publicação pública. Hoje nenhuma tem arquivo publicado. |

Não preencha o download com um endereço inventado. O arquivo deve estar numa GitHub Release, não na Vercel.

## Publicar na Vercel

1. Envie este repositório ao GitHub (`Marcus-devfs/orthevar-website`).
2. Na Vercel, importe o repositório. O framework é Next.js e o comando de build é `npm run build`.
3. Em Settings → Environment Variables, defina `NEXT_PUBLIC_SITE_URL` com o endereço final, por exemplo `https://orthevar.vercel.app`.
4. Deixe Discord e a build vazios até existirem links reais.
5. Faça o deploy. Depois de um domínio próprio, atualize `NEXT_PUBLIC_SITE_URL` e publique de novo.

## Verificação

```bash
npm run lint
npx tsc --noEmit
npm run build
```
