export type DeliveryStatus =
  | "concluida"
  | "integrada"
  | "em-desenvolvimento"
  | "planejada"
  | "experimental";

export type Delivery = {
  id: string;
  number: number;
  name: string;
  status: DeliveryStatus;
  date: string | null;
  summary: string;
  description: string;
  highlights: string[];
};

export type GalleryImage = {
  kind: "image";
  id: string;
  deliveryId: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  date: string;
  origin?: "captura" | "conceito";
};

export type GalleryVideo = {
  kind: "video";
  id: string;
  deliveryId: string;
  src: string;
  poster: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  date: string;
  origin?: "captura" | "conceito";
};

export type GalleryPlaceholder = {
  kind: "placeholder";
  id: string;
  deliveryId: string;
  title: string;
  caption: string;
};

export type GalleryItem = GalleryImage | GalleryVideo | GalleryPlaceholder;

export type GalleryMedia = GalleryImage | GalleryVideo;

export type GameBuild = {
  id: string;
  version: string;
  platform: "macOS";
  date: string;
  validated: boolean;
  /** When true, NEXT_PUBLIC_MACOS_BUILD_URL may be shown as the download. */
  publicDownload: boolean;
  summary: string;
  changes: string[];
  requirements: string[];
  install: string[];
  controls: string[];
};

export type UniverseSection = {
  id: string;
  eyebrow: string;
  title: string;
  paragraphs: string[];
  table?: {
    caption: string;
    headers: string[];
    rows: string[][];
  };
  note?: string;
};

export type JournalUpdate = {
  id: string;
  date: string;
  title: string;
  text: string;
  href: string;
};
