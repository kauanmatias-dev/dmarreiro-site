# Template Personal Trainer (Astro)

Site de uma página para personal trainers, feito em Astro + GSAP.
O primeiro cliente é o **DMARREIRO** (tema `vermelho-escuro`).

## Comandos

| Comando           | O que faz                                              |
| ----------------- | ------------------------------------------------------ |
| `npm install`     | instala as dependências (só na primeira vez)           |
| `npm run dev`     | abre o site em `http://localhost:4321` e recarrega sozinho |
| `npm run build`   | gera o site final na pasta `dist/` (é esta que se publica) |
| `npm run preview` | mostra a versão final (`dist/`) antes de publicar       |

## Onde mudar o quê

```
src/
├─ config/
│  ├─ cliente.ts      ← TUDO o que muda por cliente: tema, secções, textos, fotos, preços, contactos
│  └─ tipos.ts        ← formato da configuração (o VS Code avisa se faltar algum campo)
├─ styles/
│  ├─ base.css        ← estilos de todas as secções (iguais para todos os clientes)
│  └─ temas/          ← um ficheiro por tema (cores da marca)
├─ components/
│  ├─ ui/             ← peças pequenas: Botao, Logo, Cabecalho, Icones
│  ├─ layout/         ← Header (com menu do telemóvel) e Rodape
│  └─ secoes/         ← o "kit" de secções: HeroPalco, Sobre, ProgramasCarrossel, ...
├─ scripts/
│  ├─ main.ts         ← liga todas as animações
│  └─ secoes/         ← animação de cada secção (GSAP)
├─ layouts/Base.astro ← <head>, fontes e scripts
└─ pages/index.astro  ← junta as secções pela ordem de cliente.secoes
```

## Novo cliente

1. Copiar este projeto (no GitHub: "Use this template").
2. Em `src/config/cliente.ts`: mudar textos, fotos, preços, contactos e a lista `secoes`.
3. Escolher um tema em `tema:` ou criar um novo em `src/styles/temas/` (copiar `vermelho-escuro.css` e mudar as cores).
4. `npm run build` e publicar a pasta `dist/` (Netlify, Vercel ou Cloudflare Pages).

## Nova secção ou variante

1. Criar o componente em `src/components/secoes/` (ex.: `HeroDividido.astro`).
2. Se tiver animação, criar o módulo em `src/scripts/secoes/` e chamá-lo em `main.ts`.
3. Juntar o nome ao `kit` em `src/pages/index.astro` e a `NomeSecao` em `src/config/tipos.ts`.
4. Usar o nome em `secoes` no `cliente.ts`.
