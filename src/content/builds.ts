import type { GameBuild } from "./types";
import { macosBuildUrl } from "@/lib/site";

const macRequirements = [
  "macOS 11 ou mais recente.",
  "Mac com Apple Silicon ou processador Intel. A build é universal.",
  "Teclado e mouse.",
  "Cerca de 200 MB livres para o aplicativo descompactado, além do zip.",
];

const gatekeeperSteps = [
  "Descompacte o zip. O aplicativo se chama RPG-Magia.app.",
  "Na primeira abertura, o macOS avisa que não foi possível verificar o app, porque ele não é notarizado. A notarização exigiria uma conta paga de desenvolvedor, e o projeto não assume esse custo agora.",
  "Abra Ajustes do Sistema, Privacidade e Segurança. Na seção Segurança, use Abrir Mesmo Assim ao lado da mensagem sobre RPG-Magia e confirme.",
  "Na janela seguinte, escolha Abrir. Nas próximas vezes, um duplo clique basta.",
];

export const builds: GameBuild[] = [
  {
    id: "prototipo-e1-r1",
    version: "prototipo-e1-r1",
    platform: "macOS",
    date: "2026-12-02",
    validated: true,
    publicDownload: true,
    summary:
      "Build da Entrega 1, validada no MacBook Air M5. É a build de jogo com validação formal registrada. O arquivo só aparece para download quando o endereço público está configurado.",
    changes: [
      "Personagem provisório em terceira pessoa.",
      "Caminhar, correr, pular e esquivar, com animações.",
      "Câmera com colisão e campo de testes.",
      "Menu de pausa e painéis de ajuste e de desempenho.",
      "Cerca de 75 quadros por segundo medidos no MacBook Air M5, no campo de testes.",
    ],
    requirements: macRequirements,
    install: gatekeeperSteps,
    controls: [
      "W, A, S, D ou setas: mover, relativo à câmera.",
      "Shift: correr.",
      "Espaço: pular.",
      "Control ou Option: esquivar.",
      "Mouse: girar a câmera. Roda: aproximar ou afastar.",
      "Esc: pausa. F1: ajustes. F3: desempenho. F4: VSync.",
      "No MacBook, as teclas F podem exigir fn.",
    ],
  },
  {
    id: "prototipo-e0-r1",
    version: "prototipo-e0-r1",
    platform: "macOS",
    date: "2026-12-02",
    validated: true,
    publicDownload: false,
    summary:
      "Primeira build macOS, da fundação técnica. Foi executada no Mac e confirma o pipeline. Não é uma build de jogo: a cena só valida câmera, luz e exportação.",
    changes: [
      "Cena provisória com referência de altura, luz e cor.",
      "Câmera orbital.",
      "Exportação macOS a partir do pipeline de build.",
    ],
    requirements: macRequirements,
    install: gatekeeperSteps,
    controls: [
      "Botão direito e arrastar: girar a câmera.",
      "Roda do mouse: aproximar ou afastar.",
      "Esc: sair.",
    ],
  },
  {
    id: "prototipo-e2-r1",
    version: "prototipo-e2-r1",
    platform: "macOS",
    date: "2026-12-02",
    validated: false,
    publicDownload: false,
    summary:
      "Build da Entrega 2, com o aprendiz provisório, roupas e varinha. O arquivo foi gerado, mas a validação formal no Mac não está registrada e não há link público.",
    changes: [
      "Aprendiz masculino e feminino no lugar do manequim como padrão.",
      "Roupas provisórias e varinha na mão direita.",
      "O menu de pausa alterna os personagens e o estilo de esquiva.",
      "O manequim da Entrega 1 permanece para comparação.",
    ],
    requirements: macRequirements,
    install: gatekeeperSteps,
    controls: [
      "Os controles de movimento seguem os da Entrega 1.",
      "No menu de pausa, é possível trocar entre aprendiz masculino, aprendiz feminino e manequim.",
    ],
  },
];

export function downloadFor(build: GameBuild) {
  if (!build.publicDownload) return null;
  return macosBuildUrl();
}
