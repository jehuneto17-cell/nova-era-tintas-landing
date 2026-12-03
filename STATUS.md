# Status — Landing Nova Era Tintas

Leia isto primeiro se estiver retomando o trabalho numa sessão nova. Para
detalhes de decisão/conteúdo de cada seção, ver `BRIEF.md` nesta mesma pasta
e `style-lock.md` (paleta/tipografia travada do cliente).

## Onde está o projeto
`C:\Projetos\Apps\Loja Virtual\Nova era Tintas\nova-era-tintas-landing\`
— Next.js 16 + React 19 + TypeScript strict + Tailwind 4 + framer-motion.

Rodar local: `npm run dev` dentro dessa pasta, depois abrir
`http://localhost:3000`.

## O que já está pronto (7 de 7 seções da landing — todas implementadas)

1. **Hero** (`components/Hero.tsx`) — imagem "NOVA ERA TINTAS" com efeito de
   camada (casa cortando o texto), título/subtítulo/diferenciais embutidos
   na própria imagem. Menu + botão "Ver produtos" são HTML real por cima.
   Duas imagens de fundo (desktop 1672×941 / mobile 1122×1402), trocadas
   por CSS. Telefone, WhatsApp e Instagram reais no menu.

   **Atualizado nesta sessão:**
   - Nav do menu (Produtos/Cores/Marcas/Promoções/Contato) agora centraliza
     de verdade na barra (antes ficava puxado pro meio dos blocos laterais
     desiguais) — `nav` vira `absolute left-1/2 -translate-x-1/2`, só em `lg`.
   - Mobile (`< lg`): telefone, Instagram e WhatsApp saíram do header e
     entraram dentro do menu hambúrguer; no header só sobra "Início" +
     botão hambúrguer à direita.
   - Menu hambúrguer novo: `useState` + drawer animado com
     `AnimatePresence`/`motion` (fade + slide, 0.2s), overlay semi-transparente
     atrás que fecha ao clicar fora. Ainda usa `href="#"` para Cores,
     Promoções e Contato (sem seção própria ainda — ver pendências).
   - Link "Produtos" e "Marcas" agora apontam pra `#produtos` e `#marcas`
     (seções reais) em vez de `href="#"` solto.

2. **Diferenciais** (`components/Diferenciais.tsx`) — 4 itens: Suvinil
   (destaque vermelho), Qualidade garantida, Tecnologia/máquina de
   tingimento, Entrega em Itaú de Minas e região. Conteúdo real, sem
   placeholder.

   **Atualizado nesta sessão:** redesenhado de cards brancos com sombra
   (centralizados) para layout aberto tipo referência Mobbin
   [Webflow — Why choose Webflow?](https://mobbin.com/sites/sections/37104c75-56bb-4ae8-98d4-21a40a944444) —
   título alinhado à esquerda, grid 2×2 sem card/fundo, ícone outline maior.

3. **Marcas** (`components/Marcas.tsx`) — **NOVA seção**, não existia antes
   desta sessão. Dois blocos lado a lado com divisória (referência Mobbin
   [FARFETCH — Partners](https://mobbin.com/sites/sections/1f68eb6b-9599-4420-b76c-b1cefafa81fa)
   adaptada): Suvinil e Coral, wordmark tipográfico + frase curta + foto de
   lata de tinta recortada (fundo transparente) ao lado do texto — imagens
   `public/images/lata-suvinil.png` e `lata-coral.png`, fornecidas pelo Jehu.
   `id="marcas"`, inserida entre Diferenciais e Vitrine, ligada no menu.

4. **Vitrine** (`components/Vitrine.tsx`) — grid de 6 categorias reais
   (Tintas, Impermeabilizantes, Texturas, Vernizes, Ferramentas,
   Solventes), fotos reais do cliente. Cada card + CTA final levam pra loja
   certa (web ou mobile, por dispositivo). `id="produtos"` adicionado nesta
   sessão para o link do menu funcionar.

5. **Prova Social** (`components/ProvaSocial.tsx`) — 6 depoimentos
   FICTÍCIOS com nome, cidade, nota, data, avatar de iniciais + rating
   agregado "4.8 de 5". Estrelas amarelas (única exceção à paleta, ver
   style-lock.md). **ATENÇÃO:** conteúdo inventado, publicado SEM aviso a
   pedido explícito do Jehu (risco legal/CDC sinalizado e aceito por ele —
   ver BRIEF.md seção 4 para o registro completo).

6. **Sobre** (`components/Sobre.tsx`) — seção full-width com carrossel de 3
   fotos (fade 6s) + texto institucional sobreposto. As 3 fotos têm versão
   desktop (1672×941) E mobile (1122×1402) dedicadas — completo.

7. **Contato/Localização** (`components/Contato.tsx`) — **NOVA seção,
   implementada nesta sessão.** Endereço real (R. Dom Inácio J. Dalmonte,
   Jardim Paineiras, Itaú de Minas - MG, 37975-000), telefone/WhatsApp
   (35) 98414-1300, Instagram e CTA "Chamar no WhatsApp" à esquerda; mapa do
   Google Maps embutido (iframe, sem API key) à direita — duas colunas em
   desktop, empilhado em mobile. `id="contato"`, link "Contato" do menu
   (Hero) agora aponta para `#contato` em vez de `href="#"`.
   Referência Mobbin: [Escape Cafe — contact section](https://mobbin.com/sites/sections/f0196944-b752-4262-aba6-fee2770b89ae).

**Também nesta sessão:** `scroll-behavior: smooth` adicionado em
`app/globals.css` (com fallback `auto` em `prefers-reduced-motion: reduce`)
para os links âncora do menu deslizarem suave em vez de saltar.

## Infraestrutura já resolvida
- Redirecionamento por dispositivo: `lib/stores.ts` centraliza as 2 URLs
  (loja web / loja mobile); `components/StoreCta.tsx` é o componente
  reutilizável que resolve o link certo via CSS (`hidden md:inline-flex` /
  `inline-flex md:hidden`) — usado no Hero e na Vitrine.
- Paleta/tokens em `app/globals.css` (`--navy-900`, `--blue-600`,
  `--red-700`, `--offwhite`) batendo com `style-lock.md`.
- `next.config.ts` com `images.qualities: [75, 90, 95]` configurado.
- Ícones de marca (Instagram/WhatsApp) são SVG próprios em
  `components/icons/` — a versão instalada do `lucide-react` (1.x) não tem
  ícones de logotipo de marca.
- Typecheck, lint e build rodando limpo (0 erros) a cada seção.

## O que falta (nesta ordem)

1. **Links do menu ainda sem destino** — "Cores" e "Promoções" continuam
   `href="#"` porque não existe seção própria de cores nem de promoções no
   site hoje. Decidir se merecem seção dedicada ou se saem do menu.

2. **Placeholders ainda pendentes de decisão do cliente** (não bloqueiam
   lançar tecnicamente, mas precisam de atenção antes de ir ao ar):
   - Prova Social com depoimentos fictícios publicados sem aviso — decisão
     consciente do Jehu, registrada no BRIEF.md, mas vale reconfirmar antes
     do lançamento se ele ainda quer assim.
   - Vitrine mostra 6 de 9 categorias possíveis (Acessórios, Complementos e
     Sprays ficaram de fora) — Jehu pode pedir pra incluir depois.

3. **Portão de QA da fábrica** (conforme `CLAUDE.md` da fábrica): rodar
   `code-reviewer` e `design-reviewer` (contra `style-lock.md` e
   `antipatterns.md`) e só então `retro-logger`. Ainda não foi rodado
   nenhum dos dois formalmente — as validações feitas até aqui foram
   typecheck + lint + build (limpos), não uma revisão completa de portão.

4. **Nunca testado em produção/deploy** — só rodado localmente
   (`npm run dev`). Deploy (provavelmente Vercel, mesmo provedor das 2
   lojas) ainda não foi discutido.

## Arquivos de referência (na pasta da fábrica, não do projeto)
`C:\Projetos\Apps\fabrica sites\`
- `BRIEF.md` — histórico completo de decisões, seção por seção
- `style-lock.md` — paleta, tipografia, espaçamento travados
- `prompts/*.md` — prompts usados para gerar cada imagem por IA
