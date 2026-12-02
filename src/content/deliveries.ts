import type { Delivery } from "./types";

export const deliveries: Delivery[] = [
  {
    id: "entrega-0",
    number: 0,
    name: "Fundação técnica",
    status: "concluida",
    date: "2026-12-02",
    summary: "Godot 4.7.2, repositório e o caminho de build e testes.",
    description:
      "A fundação técnica fixou a Godot 4.7.2, a estrutura do projeto e o pipeline de build e testes. A build prototipo-e0-r1 foi executada no MacBook Air M5 em 2 de dezembro de 2026. A cena desta entrega é um campo de prova do pipeline, não um lugar da história.",
    highlights: [
      "Projeto em Godot 4.7.2.",
      "Repositório e estrutura técnica.",
      "Pipeline de build e testes.",
      "Primeira build macOS executada no Mac.",
    ],
  },
  {
    id: "entrega-1",
    number: 1,
    name: "Movimentação e personagem",
    status: "concluida",
    date: "2026-12-02",
    summary: "Personagem em terceira pessoa, validado no Mac com cerca de 75 quadros por segundo.",
    description:
      "A Entrega 1 colocou um personagem em terceira pessoa. É possível caminhar, correr, pular e esquivar, com câmera que acompanha o movimento e não atravessa as paredes. As animações básicas cobrem o parado, a caminhada, a corrida, o pulo e a esquiva. No MacBook Air M5, a build prototipo-e1-r1 foi validada com movimentação muito suave e cerca de 75 quadros por segundo. Ainda não havia combate nem magia.",
    highlights: [
      "Personagem em terceira pessoa.",
      "Caminhar e correr.",
      "Pular e esquivar.",
      "Câmera com controle e colisão.",
      "Animações básicas.",
    ],
  },
  {
    id: "entrega-2",
    number: 2,
    name: "Aprendiz e identidade do personagem",
    status: "concluida",
    date: "2026-12-02",
    summary: "Aprendiz masculino e feminino, com roupas de fantasia e varinha.",
    description:
      "A Entrega 2 trocou o manequim por um aprendiz provisório, em versão masculina e feminina. As roupas de fantasia, a varinha na mão direita e as animações passaram a dar identidade ao personagem. Os modelos vieram de assets gratuitos, integrados ao projeto. O manequim da Entrega 1 continua disponível para comparação. Personagem e roupas seguem provisórios.",
    highlights: [
      "Modelos masculino e feminino.",
      "Roupas de fantasia.",
      "Varinha.",
      "Animações e ajustes de personagem.",
      "Integração dos assets gratuitos.",
    ],
  },
  {
    id: "entrega-3",
    number: 3,
    name: "Arredores da academia",
    status: "concluida",
    date: "2026-12-02",
    summary:
      "Primeira área explorável, validada no MacBook Air M5 e integrada à linha principal.",
    description:
      "A Entrega 3 abriu os arredores da academia. O terreno, a vegetação, a ponte, o riacho, o lago, a escadaria, o pátio e a fonte formam um espaço para caminhar, distinto do campo de testes. A iluminação é de fim de tarde. A build prototipo-e3-r4 foi testada pessoalmente no MacBook Air M5 e aprovada, com o perfil gráfico recomendado para essa máquina. Algumas reduções de detalhe foram aceitas para priorizar o desempenho nesta fase. O painel F6 foi corrigido e continua disponível para ajustes gráficos, sem gravar essas mudanças. 106 testes automatizados passaram. A entrega entrou na branch main pelo pull request 5, no commit 1a393f0.",
    highlights: [
      "Blockout jogável, com a academia e sua arquitetura.",
      "Terreno, árvores e vegetação.",
      "Ponte, riacho e lago.",
      "Escadaria, pátio, fonte, bancos, lanternas e árvore antiga.",
      "Iluminação de fim de tarde.",
      "Otimização e validação no MacBook Air M5, com merge na main.",
    ],
  },
  {
    id: "entrega-4",
    number: 4,
    name: "Magia e primeiro combate",
    status: "planejada",
    date: null,
    summary: "Próxima etapa. Os feitiços abaixo ainda não estão no jogo.",
    description:
      "Não há pull request nem implementação da Entrega 4 no repositório. Ela está em preparação. O objetivo é o primeiro conjunto de feitiços e um combate inicial, em estrutura modular para receber novos feitiços depois. Nada desta lista está jogável hoje.",
    highlights: [
      "Raio Arcano, planejado.",
      "Impacto Arcano, planejado.",
      "Escudo Arcano, planejado.",
      "Boneco de treinamento, planejado.",
      "Sistema inicial de cooldown, planejado.",
      "Estrutura modular para novos feitiços, planejada.",
    ],
  },
];

export function getDelivery(id: string) {
  return deliveries.find((delivery) => delivery.id === id);
}
