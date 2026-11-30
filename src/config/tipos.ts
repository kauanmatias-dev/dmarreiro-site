/* Formato da configuração de um cliente.
   O VS Code usa isto para avisar quando falta um campo ou há um erro de escrita. */

export type Foto = { src: string; alt: string };

export type TipoBotao = "primario" | "secundario" | "branco";

export type Link = { texto: string; href: string };

// nomes das secções disponíveis no kit (ver src/pages/index.astro)
export type NomeSecao =
  | "heroPalco"
  | "sobre"
  | "programas"
  | "linhaTempo"
  | "resultados"
  | "planos"
  | "faq"
  | "cta";

export type Testemunho = { texto: string; tags: string[]; nome: string; info: string };

// temas que existem em src/styles/temas/ (ao criar um tema novo, juntar aqui o nome)
export type NomeTema = "vermelho-escuro";

// lista com pelo menos 1 item (o VS Code avisa se ficar vazia)
export type PeloMenosUm<T> = [T, ...T[]];

export interface Cliente {
  tema: NomeTema;
  seo: { idioma: string; titulo: string; descricao: string; corDoBrowser: string };
  marca: { nome: string; subtitulo: string; nomeGigante: string };
  contactos: {
    whatsapp: string;
    telefone: string;
    email: string;
    local: string;
    redes: { nome: string; url: string }[];
  };
  navegacao: Link[];
  secoes: NomeSecao[];
  hero: {
    eyebrow: string;
    titulo: string;
    texto: string;
    botoes: (Link & { tipo: TipoBotao })[];
    selo: { nota: string; texto: string };
    foto: Foto;
    grelha: string[][];
  };
  sobre: {
    etiqueta: string;
    lead: string;
    texto: string;
    foto: Foto;
    numeros: { valor: number; sufixo: string; legenda: string }[];
    certificacoes: string[];
  };
  programas: {
    etiqueta: string;
    titulo: string;
    itens: PeloMenosUm<{ titulo: string; etiqueta: string; descricao: string; foto: Foto }>;
  };
  passos: {
    etiqueta: string;
    titulo: string;
    itens: { titulo: string; descricao: string; foto: Foto }[];
  };
  resultados: {
    etiqueta: string;
    titulo: string;
    subtitulo: string;
    antes: Foto;
    depois: Foto;
    testemunhos: PeloMenosUm<Testemunho>;
  };
  planos: {
    etiqueta: string;
    titulo: string;
    subtitulo: string;
    botao: string;
    itens: { nome: string; descricao: string; preco: string; beneficios: string[]; destaque?: string }[];
  };
  faq: {
    etiqueta: string;
    titulo: string;
    texto: string;
    botao: string;
    perguntas: PeloMenosUm<{ pergunta: string; resposta: string }>;
  };
  cta: { titulo: string; texto: string; botao: string; foto: Foto };
  rodape: { descricao: string };
}
