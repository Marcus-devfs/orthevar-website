import type { GalleryItem, GalleryMedia } from "./types";

export const galleryItems: GalleryItem[] = [
  {
    kind: "image",
    id: "e0-pipeline",
    deliveryId: "entrega-0",
    src: "/gallery/entrega-0-pipeline.jpg",
    width: 1280,
    height: 720,
    alt: "Cena provisória da Entrega 0: estrutura octogonal de pedra cinza, pilar central e cubos coloridos sobre um piso quadriculado.",
    caption:
      "Cena provisória de validação do pipeline. Build prototipo-e0-r1. Renderização por software, não as cores do Mac.",
    date: "2026-12-02",
  },
  {
    kind: "video",
    id: "e0-video",
    deliveryId: "entrega-0",
    src: "/gallery/entrega-0-pipeline.mp4",
    poster: "/gallery/entrega-0-pipeline.jpg",
    width: 1280,
    height: 720,
    alt: "Vídeo curto da cena provisória de validação do pipeline da Entrega 0.",
    caption:
      "Vídeo de cerca de dez segundos da mesma cena provisória, gerado no container em 2 de dezembro de 2026. Renderização por software.",
    date: "2026-12-02",
  },
  {
    kind: "image",
    id: "e1-manequim",
    deliveryId: "entrega-1",
    src: "/gallery/entrega-1-manequim.jpg",
    width: 1600,
    height: 905,
    alt: "Oito poses do manequim azul provisório: parado, caminhada, corrida, início do pulo, no ar, queda, aterrissagem e esquiva.",
    caption:
      "Folha de animações do manequim provisório da Entrega 1: parado, caminhada, corrida, pulo, queda, aterrissagem e esquiva.",
    date: "2026-12-02",
  },
  {
    kind: "image",
    id: "e1-campo",
    deliveryId: "entrega-1",
    src: "/gallery/entrega-1-campo.jpg",
    width: 1600,
    height: 907,
    alt: "Manequim azul visto de costas no campo de testes, com rampas, degraus e o painel de ajuste de movimento aberto à esquerda.",
    caption:
      "Campo de testes de movimento, com o painel de ajuste aberto. Personagem e cenário provisórios.",
    date: "2026-12-02",
  },
  {
    kind: "image",
    id: "e2-vitrine",
    deliveryId: "entrega-2",
    src: "/gallery/entrega-2-vitrine.jpg",
    width: 1280,
    height: 720,
    alt: "Vitrine provisória com um aprendiz de colete escuro, uma aprendiz de túnica clara e o manequim azul da Entrega 1.",
    caption:
      "Vitrine provisória da Entrega 2: aprendiz masculino com colete, aprendiz feminino com roupa Peasant e manequim da Entrega 1. A opção de varinha está ligada.",
    date: "2026-12-02",
  },
  {
    kind: "image",
    id: "e2-movimentos",
    deliveryId: "entrega-2",
    src: "/gallery/entrega-2-movimentos.jpg",
    width: 1024,
    height: 688,
    alt: "Folha de contato do aprendiz provisório caminhando, correndo, subindo degraus, esquivando e saltando no campo de testes.",
    caption:
      "Folha de contato do aprendiz no campo de testes: caminhada, corrida, degraus, esquiva e pulo.",
    date: "2026-12-02",
  },
  {
    kind: "image",
    id: "e2-roupas",
    deliveryId: "entrega-2",
    src: "/gallery/entrega-2-roupas.jpg",
    width: 1112,
    height: 1116,
    alt: "Grade de estudos das roupas provisórias Peasant e Ranger, em versões masculina e feminina, de frente, de lado e em movimento.",
    caption:
      "Estudo de desenvolvimento das roupas provisórias Peasant e Ranger, masculinas e femininas. Não é a aparência definitiva.",
    date: "2026-12-02",
  },
  {
    kind: "placeholder",
    id: "e3-ambiente",
    deliveryId: "entrega-3",
    title: "Primeiro ambiente explorável",
    caption:
      "Conteúdo futuro. Nenhuma imagem será colocada aqui até existir uma captura real desta entrega.",
  },
];

export function isMedia(item: GalleryItem): item is GalleryMedia {
  return item.kind === "image" || item.kind === "video";
}

export function itemsForDelivery(deliveryId: string) {
  return galleryItems.filter((item) => item.deliveryId === deliveryId);
}

export function mediaItems() {
  return galleryItems.filter(isMedia);
}
