/* =========================================================
   CONFIGURAÇÃO DO CLIENTE
   Tudo o que muda de um cliente para outro está neste ficheiro:
   tema, secções (e a ordem), textos, fotos, preços e contactos.
   Para um cliente novo: copie este ficheiro e mude os valores.
   ========================================================= */

import type { Cliente } from "./tipos";

// fotos do Unsplash com o tamanho certo (trocar por fotos reais do cliente)
const unsplash = (id: string, largura = 900) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${largura}&q=75`;

export const cliente: Cliente = {
  tema: "vermelho-escuro",

  seo: {
    idioma: "pt-PT",
    titulo: "DMARREIRO | Personal Trainer",
    descricao:
      "Personal trainer presencial e online. Treino e acompanhamento à medida para ganhar força, perder gordura e manter resultados.",
    corDoBrowser: "#0b0b0b",
  },

  marca: {
    nome: "DMARREIRO",
    subtitulo: "Personal Trainer",
    nomeGigante: "MARREIRO",
  },

  contactos: {
    whatsapp: "351900000000",
    telefone: "+351 9XX XXX XXX",
    email: "email@dominio.pt",
    local: "Braga, Portugal",
    redes: [
      { nome: "Instagram", url: "#" },
      { nome: "TikTok", url: "#" },
      { nome: "YouTube", url: "#" },
    ],
  },

  navegacao: [
    { texto: "Sobre", href: "#sobre" },
    { texto: "Programas", href: "#programas" },
    { texto: "Resultados", href: "#resultados" },
    { texto: "Planos", href: "#planos" },
    { texto: "FAQ", href: "#faq" },
  ],

  // secções da página, pela ordem em que aparecem (tirar ou trocar à vontade)
  secoes: ["heroPalco", "sobre", "programas", "linhaTempo", "resultados", "planos", "faq", "cta"],

  hero: {
    eyebrow: "Personal trainer · presencial & online",
    titulo: "Transforme o seu corpo. Eleve a sua vida.",
    texto:
      "Planos de treino e acompanhamento feitos à sua medida, para ganhar força, perder gordura e manter resultados sem dietas impossíveis.",
    botoes: [
      { texto: "Agendar avaliação", href: "#contacto", tipo: "primario" },
      { texto: "Ver programas", href: "#programas", tipo: "secundario" },
    ],
    selo: { nota: "★★★★★ 4.9", texto: "+500 alunos acompanhados" },
    foto: {
      src: unsplash("photo-1704223523303-a5ed14561b1f", 1000),
      alt: "Personal trainer de regata preta com as mãos na cintura",
    },
    // fotos que aparecem por trás quando o hero encolhe (5 colunas x 3 fotos)
    grelha: [
      ["photo-1554284126-aa88f22d8b74", "photo-1534258936925-c58bed479fcb", "photo-1648542036561-e1d66a5ae2b1"],
      ["photo-1674834727206-4bc272bfd8da", "photo-1536922246289-88c42f957773", "photo-1758875569334-27579a49ed0b"],
      ["photo-1517838277536-f5f99be501cd", "photo-1526506118085-60ce8714f8c5", "photo-1571019614242-c5c5dee9f50b"],
      ["photo-1584466977773-e625c37cdd50", "photo-1616279969722-d81a5a3944ef", "photo-1539794830467-1f1755804d13"],
      ["photo-1758875568932-0eefd3e60090", "photo-1758875569399-99a7d80ace43", "photo-1704223523169-52feeed90365"],
    ].map((coluna) => coluna.map((id) => unsplash(id, 600))),
  },

  sobre: {
    etiqueta: "Sobre mim",
    lead: "Sou personal trainer certificado e ajudo pessoas ocupadas a transformar o corpo com treinos realistas e feitos à medida.",
    texto:
      "Texto de apresentação: percurso, formação, especialidades e a forma como trabalha com cada aluno. Duas a três frases curtas.",
    foto: {
      src: unsplash("photo-1758875569256-f37c438cac65", 1000),
      alt: "Trainer a acompanhar uma aluna no peso morto",
    },
    numeros: [
      { valor: 500, sufixo: "+", legenda: "Alunos acompanhados" },
      { valor: 8, sufixo: "", legenda: "Anos de experiência" },
      { valor: 95, sufixo: "%", legenda: "Atingem o objetivo" },
    ],
    certificacoes: ["Certificação CAP/TPTE", "Treino funcional", "Nutrição desportiva"],
  },

  programas: {
    etiqueta: "Programas",
    titulo: "Encontre o programa certo para o seu objetivo",
    itens: [
      {
        titulo: "Emagrecimento",
        etiqueta: "Presencial · Online",
        descricao: "Perder gordura de forma sustentável, com treino e hábitos que cabem na sua rotina.",
        foto: { src: unsplash("photo-1536922246289-88c42f957773"), alt: "Duas pessoas a fazer saltos para a caixa" },
      },
      {
        titulo: "Hipertrofia",
        etiqueta: "Presencial",
        descricao: "Ganhar massa muscular e força com um plano progressivo e técnica acompanhada.",
        foto: { src: unsplash("photo-1526506118085-60ce8714f8c5"), alt: "Homem a fazer elevações num ginásio escuro" },
      },
      {
        titulo: "Treino Online",
        etiqueta: "Online",
        descricao: "Plano no telemóvel, vídeos dos exercícios e acompanhamento semanal à distância.",
        foto: {
          src: unsplash("photo-1732917771633-fff965badabe"),
          alt: "Telemóvel com um exercício do plano de treino, pousado num disco",
        },
      },
      {
        titulo: "Nutrição",
        etiqueta: "Online",
        descricao: "Orientação alimentar simples para acelerar resultados sem dietas impossíveis.",
        foto: { src: unsplash("photo-1667499745120-f9bcef8f584e"), alt: "Refeições saudáveis preparadas em caixas" },
      },
    ],
  },

  passos: {
    etiqueta: "Como funciona",
    titulo: "Do primeiro contacto ao resultado em 3 passos",
    itens: [
      {
        titulo: "Avaliação",
        descricao: "Conversa inicial, avaliação física e definição do objetivo.",
        foto: { src: unsplash("photo-1758875569399-99a7d80ace43", 600), alt: "Trainer e aluna a conversar sobre o plano" },
      },
      {
        titulo: "Plano à medida",
        descricao: "Treino e orientação alimentar criados para a sua rotina e nível.",
        foto: { src: unsplash("photo-1692158962119-8103c7d78c86", 600), alt: "Caderno com um plano semanal escrito à mão" },
      },
      {
        titulo: "Acompanhamento e ajustes",
        descricao: "Check-ins semanais, correção de técnica e evolução medida.",
        foto: { src: unsplash("photo-1571019614242-c5c5dee9f50b", 600), alt: "Trainer a corrigir a técnica de um aluno" },
      },
    ],
  },

  resultados: {
    etiqueta: "Resultados",
    titulo: "Histórias reais de transformação",
    subtitulo: "Arraste para comparar o antes e o depois. Fotos usadas com autorização dos alunos.",
    // fotos de exemplo: trocar por antes/depois reais de um aluno
    antes: { src: unsplash("photo-1539794830467-1f1755804d13", 1200), alt: "Exemplo: antes" },
    depois: { src: unsplash("photo-1539794830467-1f1755804d13", 1200), alt: "Exemplo: depois" },
    testemunhos: [
      {
        texto:
          "Em 4 meses perdi 12 kg e ganhei uma confiança que não tinha há anos. O acompanhamento semanal fez toda a diferença.",
        tags: ["−12 kg", "4 meses", "+ força"],
        nome: "Nome do aluno",
        info: "★★★★★ · Aluno há 1 ano",
      },
      {
        texto:
          "Nunca tinha treinado a sério. Hoje treino 4 vezes por semana e faço exercícios que achava impossíveis.",
        tags: ["+6 kg músculo", "8 meses"],
        nome: "Nome da aluna",
        info: "★★★★★ · Aluna há 8 meses",
      },
      {
        texto:
          "O treino online encaixa perfeitamente na minha rotina. Tenho sempre o plano no telemóvel e feedback rápido.",
        tags: ["Online", "−7 kg"],
        nome: "Nome do aluno",
        info: "★★★★★ · Aluno há 6 meses",
      },
    ],
  },

  planos: {
    etiqueta: "Planos",
    titulo: "Planos flexíveis para cada objetivo",
    subtitulo: "Escolha o nível de acompanhamento. Sem fidelização.",
    botao: "Começar agora",
    itens: [
      {
        nome: "Online",
        descricao: "Treino no telemóvel, ao seu ritmo",
        preco: "49€",
        beneficios: ["Plano de treino mensal", "Vídeos dos exercícios", "Check-in quinzenal", "Suporte por WhatsApp", "Ajustes mensais"],
      },
      {
        nome: "Híbrido",
        descricao: "Presencial + online",
        preco: "119€",
        destaque: "Mais escolhido",
        beneficios: ["4 sessões presenciais/mês", "Plano de treino online", "Orientação alimentar", "Check-in semanal", "Avaliação física mensal"],
      },
      {
        nome: "Premium",
        descricao: "Acompanhamento total",
        preco: "249€",
        beneficios: ["8 sessões presenciais/mês", "Plano alimentar à medida", "Check-in semanal", "Suporte prioritário", "Relatório de evolução"],
      },
    ],
  },

  faq: {
    etiqueta: "FAQ",
    titulo: "Tem dúvidas? Nós respondemos.",
    texto: "Não encontrou a sua pergunta? Fale comigo pelo WhatsApp.",
    botao: "Enviar mensagem",
    perguntas: [
      {
        pergunta: "Preciso de experiência para começar?",
        resposta: "Não. O plano é criado para o seu nível atual, e a técnica é ensinada desde o primeiro treino.",
      },
      {
        pergunta: "Como funciona o treino online?",
        resposta:
          "Recebe o plano no telemóvel, com vídeos de cada exercício, e faz check-ins regulares para ajustarmos o treino.",
      },
      {
        pergunta: "Quantas vezes por semana tenho de treinar?",
        resposta: "Depende do objetivo e da sua rotina. A maioria dos alunos treina entre 3 e 4 vezes por semana.",
      },
      {
        pergunta: "Inclui plano alimentar?",
        resposta: "Os planos Híbrido e Premium incluem orientação alimentar. O Premium inclui um plano alimentar à medida.",
      },
      { pergunta: "Posso cancelar quando quiser?", resposta: "Sim. Não há fidelização: pode cancelar no fim de qualquer mês." },
      {
        pergunta: "Onde são as sessões presenciais?",
        resposta: "Indicar aqui o ginásio ou a zona onde decorrem as sessões presenciais.",
      },
    ],
  },

  cta: {
    titulo: "Pronto para começar a sua transformação?",
    texto: "Comece com uma avaliação para definirmos o seu objetivo.",
    botao: "Agendar avaliação",
    foto: { src: unsplash("photo-1704223523169-52feeed90365", 800), alt: "Personal trainer a sorrir" },
  },

  rodape: {
    descricao: "Personal trainer presencial e online. Treino à medida para resultados reais.",
  },
};

// link do WhatsApp montado a partir do número
export const linkWhatsapp = `https://wa.me/${cliente.contactos.whatsapp}`;
