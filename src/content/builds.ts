import type { GameBuild } from "./types";
import { macosBuildUrl } from "@/lib/site";
import { experimentalRelease } from "./release";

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
    id: "v0.4.0",
    version: "v0.4.0",
    platform: "macOS",
    date: "2026-12-02",
    validated: false,
    publicDownload: true,
    summary:
      "Pré-release experimental E4 R1, commit 9cb71c8, para Mac com Apple Silicon. Traz os primeiros feitiços e o boneco de treino. O arquivo está na Release pública v0.4.0. Ainda não é a versão final e a validação no Mac segue em aberto.",
    changes: [
      "Raio Arcano, Impacto Arcano e Escudo Arcano.",
      "Boneco de treinamento à direita do início dos arredores.",
      "HUD com vida, feitiços e recargas.",
      "Câmera de mira por cima do ombro.",
      "Varinha que pode ser sacada ou guardada.",
    ],
    requirements: [
      "Mac com Apple Silicon.",
      "Teclado e mouse.",
      "Build experimental, ainda sem validação registrada no MacBook Air M5.",
    ],
    install: gatekeeperSteps,
    controls: [
      "X: sacar ou guardar a varinha.",
      "1, 2 e 3: selecionar o feitiço.",
      "Botão esquerdo: conjurar.",
      "Botão direito: ativar ou desativar o escudo.",
      "T: ataque do boneco de treino.",
      "Esc: menu.",
      "No menu, abra Cena: Arredores da academia. O treino fica à direita do ponto inicial.",
    ],
  },
  {
    id: "prototipo-e3-r4",
    version: "prototipo-e3-r4",
    platform: "macOS",
    date: "2026-12-02",
    validated: true,
    publicDownload: false,
    summary:
      "Build da Entrega 3, com os arredores da academia. Foi testada pessoalmente no MacBook Air M5 e aprovada, com o perfil gráfico recomendado para essa máquina. Não há GitHub Release nem arquivo público para download.",
    changes: [
      "Academia, terreno, vegetação, ponte, riacho, lago, escadaria, pátio e fonte.",
      "Iluminação de fim de tarde e pontos para explorar a pé.",
      "Perfil gráfico recomendado para o MacBook Air M5.",
      "Painel F6 corrigido e mantido para ajustes gráficos temporários.",
      "106 testes automatizados aprovados.",
    ],
    requirements: macRequirements,
    install: gatekeeperSteps,
    controls: [
      "Os controles de movimento seguem os da Entrega 1.",
      "F6: ajustes gráficos. R, com o painel aberto, volta ao perfil padrão.",
      "F2 indica se o perfil padrão está ativo ou se houve ajuste no F6.",
      "No MacBook, as teclas F podem exigir fn.",
    ],
  },
  {
    id: "prototipo-e1-r1",
    version: "prototipo-e1-r1",
    platform: "macOS",
    date: "2026-12-02",
    validated: true,
    publicDownload: false,
    summary:
      "Build da Entrega 1, validada no MacBook Air M5 no campo de testes. Não há arquivo público. A build jogável validada mais recente é a prototipo-e3-r4.",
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
  if (build.version === experimentalRelease.version) return experimentalRelease.publicUrl;
  if (!build.publicDownload) return null;
  return macosBuildUrl();
}
