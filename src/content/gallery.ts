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
    kind: "image",
    id: "e3-academia",
    deliveryId: "entrega-3",
    src: "/gallery/entrega-3-academia.jpg",
    width: 640,
    height: 334,
    alt: "Aprendiz de costas caminhando por um caminho de terra em direção à academia de pedra, com torres, árvores e colinas ao fim da tarde.",
    caption: "Academia e arredores. Perfil gráfico recomendado para o MacBook Air M5.",
    date: "2026-12-02",
  },
  {
    kind: "image",
    id: "e3-caminho",
    deliveryId: "entrega-3",
    src: "/gallery/entrega-3-caminho.jpg",
    width: 640,
    height: 334,
    alt: "Aprendiz no caminho de terra, com lago à esquerda, gramado, árvores e a academia ao fundo.",
    caption: "Caminho, vegetação e o lago antes da ponte.",
    date: "2026-12-02",
  },
  {
    kind: "image",
    id: "e3-ponte",
    deliveryId: "entrega-3",
    src: "/gallery/entrega-3-ponte.jpg",
    width: 640,
    height: 334,
    alt: "Aprendiz correndo sobre uma ponte de pedra, com água à esquerda e a fachada da academia à frente.",
    caption: "Ponte de pedra sobre o riacho, na chegada à academia.",
    date: "2026-12-02",
  },
  {
    kind: "image",
    id: "e3-escadaria",
    deliveryId: "entrega-3",
    src: "/gallery/entrega-3-escadaria.jpg",
    width: 640,
    height: 334,
    alt: "Aprendiz diante da escadaria de pedra que sobe até os arcos da entrada da academia.",
    caption: "Escadaria de pedra e a entrada do pátio.",
    date: "2026-12-02",
  },
  {
    kind: "image",
    id: "e3-patio",
    deliveryId: "entrega-3",
    src: "/gallery/entrega-3-patio.jpg",
    width: 640,
    height: 334,
    alt: "Aprendiz no pátio de pedra, entre arcos, um banco de madeira, uma lanterna e árvores.",
    caption: "Pátio de pedra, com bancos, arcos e lanternas.",
    date: "2026-12-02",
  },
  {
    kind: "image",
    id: "e3-fonte",
    deliveryId: "entrega-3",
    src: "/gallery/entrega-3-fonte.jpg",
    width: 384,
    height: 464,
    alt: "Aprendiz diante de uma fonte de pedra no centro do pátio, com arcos e bancos ao redor.",
    caption: "Fonte no centro do pátio.",
    date: "2026-12-02",
  },
  {
    kind: "image",
    id: "e3-entrada",
    deliveryId: "entrega-3",
    src: "/gallery/entrega-3-entrada.jpg",
    width: 640,
    height: 334,
    alt: "Aprendiz diante da porta de madeira da academia, entre colunas de pedra clara.",
    caption: "Porta de madeira e colunas da entrada.",
    date: "2026-12-02",
  },
  {
    kind: "image",
    id: "e3-arvore",
    deliveryId: "entrega-3",
    src: "/gallery/entrega-3-arvore.jpg",
    width: 384,
    height: 464,
    alt: "Aprendiz junto a uma coluna de pedra, olhando uma árvore de copa avermelhada além do pórtico.",
    caption: "Árvore antiga além do pórtico, na luz de fim de tarde.",
    date: "2026-12-02",
  },
  {
    kind: "image",
    id: "e3-comparacao",
    deliveryId: "entrega-3",
    src: "/gallery/entrega-3-comparacao.jpg",
    width: 1280,
    height: 360,
    alt: "Comparação lado a lado da entrada de pedra: à esquerda com todos os detalhes ligados e à direita no perfil padrão do MacBook Air M5.",
    caption:
      "A mesma entrada em dois perfis. À esquerda, tudo ligado. À direita, o perfil padrão do MacBook Air M5, aprovado para esta fase.",
    date: "2026-12-02",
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
