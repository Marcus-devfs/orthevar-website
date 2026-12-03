import type { UniverseSection } from "./types";

export const universeIntro = {
  eyebrow: "Documentação aprovada",
  title: "O que já está estabelecido",
  text: "Os textos desta página seguem a documentação narrativa do projeto. Onde um nome ou um detalhe ainda é provisório, isso está dito. A campanha revela a profecia aos poucos, então o site não antecipa o desfecho nem publica o texto integral.",
};

export const universeSections: UniverseSection[] = [
  {
    id: "mundo",
    eyebrow: "O mundo",
    title: "Um mundo denso, anterior à chegada do protagonista",
    paragraphs: [
      "ORTHÉVAR é um universo original de fantasia, magia, exploração, mistério e escolhas. O primeiro jogo é um RPG de ação em terceira pessoa. O jogador controla um jovem que descobre seus poderes e ingressa em uma antiga academia de magia.",
      "O mundo previsto é médio, denso e expansível. A academia é o coração da história, mas o caminho segue por florestas, vilarejos, montanhas, ruínas, cavernas e fortalezas. As regiões em estudo são a academia e seus arredores, um vilarejo, uma grande floresta encantada, montanhas geladas e um território antigo das trevas. Essa lista ainda não é definitiva.",
      "A exploração deve revelar história, não apenas itens. O mundo inclui criaturas hostis, neutras e corrompidas por magia proibida. Dragões são raros. Nada disso está construído no protótipo atual.",
    ],
  },
  {
    id: "magia",
    eyebrow: "A magia",
    title: "Parte da vida, com origem ainda em aberto",
    paragraphs: [
      "A origem profunda da magia ainda não foi definida. A documentação registra que regras como origem, limites, custo e a relação entre magia comum e magia proibida precisam de um documento próprio. Esta página não inventa um mito de criação.",
      "O que já está decidido é o lugar da magia no mundo. Ela não é só uma ferramenta de combate. Aparece em aulas, tarefas, arquitetura, objetos, proteção, investigação e tradições.",
      "As categorias previstas são ataque, defesa, controle, mobilidade, cura, investigação, invocação e magia proibida. O aprendizado acontece com professores, prática, livros, exploração, artefatos e missões. A casa escolhida na academia não bloqueia uma categoria de magia.",
    ],
    note: "A build experimental v0.4.0 já testa Raio Arcano, Impacto Arcano e Escudo Arcano no campo de treino. Não é a versão final. O arquivo para macOS está na Release pública.",
  },
  {
    id: "academia",
    eyebrow: "A antiga academia",
    title: "O centro narrativo, ainda sem nome oficial",
    paragraphs: [
      "A academia é o centro da história e um lugar para viver, não apenas um quadro de missões. Ela precisa parecer habitada: aulas, treinos, rivalidades, amizades, jardins, salões e áreas antigas. O nome oficial da instituição ainda não foi aprovado.",
      "Haverá quatro casas. A escolha afeta dormitório, uniforme, relações, diálogos e eventos, e oferece uma pequena afinidade inicial. Não determina moralidade e não impede o aprendizado de magia. Cores e nomes abaixo são provisórios.",
      "A direção visual em estudo pede pedra, torres, pátios e interiores com arcos, madeira e luz quente. A imagem de abertura deste site é arte de direção dessa academia entre as montanhas. Não é uma captura do jogo.",
    ],
    table: {
      caption: "Casas previstas. Identidades e cores provisórias.",
      headers: ["Casa", "Identidade", "Cores provisórias"],
      rows: [
        ["Coragem", "Coragem, liderança, lealdade, proteção e iniciativa", "Vermelho profundo e dourado"],
        ["Sabedoria", "Conhecimento, curiosidade, estratégia, investigação e criatividade", "Azul e prata"],
        ["Ambição", "Determinação, independência, poder, inteligência e planejamento", "Verde escuro e bronze"],
        ["Harmonia", "Equilíbrio, empatia, disciplina, perseverança e cooperação", "Amarelo, ocre e cobre"],
      ],
    },
  },
  {
    id: "guerra",
    eyebrow: "A Grande Guerra Mágica",
    title: "Um fato histórico, não uma lenda inventada para a profecia",
    paragraphs: [
      "Gerações antes da campanha, uma Grande Guerra Mágica enfrentou um poderoso bruxo das trevas. Antepassados do protagonista lutaram nesse conflito ao lado de outros guardiões e do diretor da academia, um bruxo antigo que conhece o período por experiência própria.",
      "O bruxo foi derrotado, mas não completamente destruído. Sua existência foi dividida em quatro fragmentos, que preservam aspectos diferentes de sua vida e poder. A vitória teve custos. Com o tempo, registros se perderam, sobreviventes morreram e a sociedade mágica deixou de levar a ameaça a sério.",
      "Batalhas, lugares e o modo exato da separação dos fragmentos ainda não foram definidos. A história do jogo deve ser reconstruída por diários, ruínas, objetos e relatos, não entregue de uma vez.",
    ],
  },
  {
    id: "profecia",
    eyebrow: "Profecia e fragmentos",
    title: "Quatro fragmentos e uma profecia quase esquecida",
    paragraphs: [
      "Uma profecia antiga previa o retorno do bruxo e anunciava que um descendente da linhagem dos antigos guardiões o enfrentaria. Ela foi interpretada de forma equivocada e caiu no esquecimento. O texto segue provisório. Na campanha, ele aparece em partes e não deve revelar cedo quem é o escolhido. Por isso não é reproduzido aqui.",
      "Cada fragmento é protegido por um chefe. Derrotá-lo permite encontrar e destruir o fragmento, o que enfraquece o bruxo. A ordem pode ser parcialmente flexível. Nomes de guardiões e regiões são provisórios.",
    ],
    table: {
      caption: "Os quatro fragmentos. Guardiões e regiões provisórios.",
      headers: ["Fragmento", "O que preserva", "Guardião provisório", "Região provisória"],
      rows: [
        ["Essência", "Força vital e continuidade da existência", "Guardião Esquecido", "Ruínas antigas"],
        ["Memória", "Identidade, lembranças e conhecimento", "Arquivista das Sombras", "Biblioteca subterrânea proibida"],
        ["Poder", "Capacidade mágica e força de combate", "Dragão Corrompido", "Montanhas geladas"],
        ["Vontade", "Consciência, ambição e determinação", "Arauto do Retorno", "Fortaleza escondida"],
      ],
    },
    note: "O primeiro jogo se chama A Profecia dos Guardiões. Vários nomes próprios da campanha, inclusive estes, continuam em revisão.",
  },
];
