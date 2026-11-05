# Bruxo Lira

Site de Gabriel Ribeiro, o Bruxo Lira: trabalhos espirituais, loja de oráculos, magias e farmácia espiritual, apostila digital, relatos e manifesto.

Feito com Next.js 16 (App Router), React 19, Tailwind CSS 4 e Framer Motion.

## Rodando

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # build de produção
npm run lint
```

Defina a URL pública do site para o sitemap e as imagens de compartilhamento:

```bash
cp .env.example .env.local
```

## Estrutura

```
app/
  page.tsx                         Home
  produtos/page.tsx                Todos os trabalhos
  produtos/[categoria]/page.tsx    Oráculos, Magias, Farmácia
  produtos/[categoria]/[slug]/     Página de cada produto
  apostila/  relatos/  manifesto/  Páginas institucionais
  sitemap.ts  robots.ts  not-found.tsx
components/
  home/        Seções da home
  ui.tsx       Botão, títulos, ornamentos
data/
  produtos.ts  Categorias e produtos (preço, descrição, imagem)
  conteudo.ts  Relatos, FAQ, passos do atendimento, linhagem
lib/
  site.ts      Nome, WhatsApp, menu e gerador de links do WhatsApp
```

## Editando o conteúdo

- **Produtos e preços:** `data/produtos.ts`. Marque `destaque: true` para aparecer em "Mais procurados" na home. As imagens ficam em `public/produtos/`.
- **WhatsApp:** `lib/site.ts` (`whatsapp`, só números com DDI).
- **Relatos, perguntas frequentes e passos do atendimento:** `data/conteudo.ts`.
- **Prints de conversas:** `public/prints/print-N.jpg`. Ajuste a quantidade em `data/conteudo.ts`.
