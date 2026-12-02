import type { Delivery } from "./types";

export const deliveries: Delivery[] = [
  {
    id: "entrega-0",
    number: 0,
    name: "Fundação técnica",
    status: "concluida",
    date: "2026-12-02",
    summary:
      "Pipeline fechado em Godot 4.7.2 e primeira build macOS executada no Mac.",
    description:
      "A fundação técnica fixou a Godot 4.7.2, o projeto do jogo, uma cena provisória para validar o pipeline, testes automáticos e a exportação para macOS. A build prototipo-e0-r1 foi executada no MacBook Air M5 em 2 de dezembro de 2026, com o mesmo resultado da captura de referência. A cena desta entrega é um campo de prova, não um ambiente da história.",
    highlights: [
      "Godot 4.7.2, GDScript tipado e renderização Forward+.",
      "Build universal para macOS, com assinatura ad-hoc.",
      "Testes automáticos e scripts de build e captura.",
      "Critério de saída da fase técnica atendido no Mac.",
    ],
  },
  {
    id: "entrega-1",
    number: 1,
    name: "Personagem e movimentação",
    status: "concluida",
    date: "2026-12-02",
    summary:
      "Primeiro personagem controlável, validado no Mac com cerca de 75 quadros por segundo.",
    description:
      "A Entrega 1 colocou um personagem humanoide provisório em terceira pessoa. É possível caminhar, correr, pular e esquivar, com câmera que não atravessa as paredes. O campo de testes inclui rampas, degraus, vãos e uma torre. Não há combate nem magia. No MacBook Air M5, a build prototipo-e1-r1 foi validada com movimentação muito suave e cerca de 75 quadros por segundo.",
    highlights: [
      "Manequim provisório com animações de parado, caminhada, corrida, pulo, queda, aterrissagem e esquiva.",
      "Câmera em terceira pessoa, com zoom e colisão.",
      "Teclado e mouse. Controle de console fica para depois.",
      "Build prototipo-e1-r1 validada pelo responsável pelo projeto.",
    ],
  },
  {
    id: "entrega-2",
    number: 2,
    name: "Personagens, roupas, varinha e animações",
    status: "integrada",
    date: "2026-12-02",
    summary:
      "Aprendiz provisório com roupas, varinha e animações. A validação formal no Mac ainda não foi registrada.",
    description:
      "A Entrega 2 trocou o foco do manequim para um aprendiz provisório, em versão masculina e feminina, com roupas provisórias, varinha na mão direita e animações de movimento, incluindo uma esquiva própria. O manequim da Entrega 1 continua disponível para comparação. A build prototipo-e2-r1 foi gerada. A validação formal no Mac ainda não está registrada na documentação do projeto. Personagem, roupas e cenário seguem provisórios.",
    highlights: [
      "Aprendiz masculino e feminino, com uniforme provisório.",
      "Varinha na mão direita.",
      "Vitrine para comparar roupas, cabelos, animações e o manequim.",
      "Sem publicação pública do arquivo e sem registro formal de validação no Mac.",
    ],
  },
  {
    id: "entrega-3",
    number: 3,
    name: "Primeiro ambiente explorável",
    status: "em-desenvolvimento",
    date: null,
    summary:
      "Próximo marco: um espaço feito para explorar, distinto do campo de testes atual.",
    description:
      "A Entrega 3 é o primeiro ambiente explorável. Ela está em desenvolvimento e ainda não tem capturas, vídeo nem build publicados. O campo de testes das entregas anteriores não conta como esse ambiente: ele existe para provar movimento, não para representar a academia ou o mundo.",
    highlights: [
      "Nenhuma imagem desta entrega deve ser tratada como pronta.",
      "O espaço reservado na galeria fica identificado como conteúdo futuro.",
    ],
  },
];

export function getDelivery(id: string) {
  return deliveries.find((delivery) => delivery.id === id);
}
