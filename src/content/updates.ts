import type { JournalUpdate } from "./types";

export const updates: JournalUpdate[] = [
  {
    id: "entrega-2",
    date: "2026-12-02",
    title: "Aprendiz provisório, roupas e varinha",
    text: "A Entrega 2 foi integrada com o aprendiz masculino e feminino, roupas provisórias, varinha e animações. A build prototipo-e2-r1 existe, mas a validação formal no Mac ainda não foi registrada e o arquivo não está em uma release pública.",
    href: "/desenvolvimento#entrega-2",
  },
  {
    id: "entrega-1",
    date: "2026-12-02",
    title: "Movimentação validada no Mac",
    text: "A build prototipo-e1-r1 foi aprovada no MacBook Air M5. Caminhar, correr, pular, esquivar e a câmera funcionaram, com cerca de 75 quadros por segundo no campo de testes.",
    href: "/desenvolvimento#entrega-1",
  },
  {
    id: "entrega-0",
    date: "2026-12-02",
    title: "A primeira build macOS executou no Mac",
    text: "A fundação técnica fechou o caminho da Godot até uma build local. A cena ainda é um campo de prova do pipeline, não o mundo do jogo.",
    href: "/desenvolvimento#entrega-0",
  },
];
