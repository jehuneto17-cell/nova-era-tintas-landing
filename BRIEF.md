# BRIEF — Landing Page / cliente Nova Era Tintas

## Objetivo
Landing page institucional/vitrine para a Nova Era Tintas, comunicando
modernidade, qualidade dos produtos e tecnologia. NÃO é um checkout — a loja
já tem duas lojas virtuais prontas (uma versão web, outra mobile). A landing
detecta o dispositivo do visitante e redireciona automaticamente para a loja
correta (web → loja virtual web; celular → loja virtual mobile).

## Público
Não especificado pelo Jehu — a confirmar (ex: pessoa física reformando casa,
pintor profissional, construtora/arquiteto?). Assumindo por padrão consumidor
final + profissional de pintura até segunda ordem.

## Marca / tom
Moderno, minimalista, confiável, tecnológico. Tom institucional-editorial:
tipografia grande como elemento de destaque, muito espaço em branco/negativo,
fotografia de produto/ambiente em primeiro plano, poucas cores, sem poluição
visual.

**Logo oficial** (`fotos/logo-nova-era-tintas.png`): tipografia serifada
"NOVA ERA TINTAS" sobre fundo de bandeira americana (azul-marinho, vermelho,
branco/prata), slogan "colorindo a sua Vida" em itálico/leve. Isso define a
paleta real da marca — vermelho/azul/branco — que substitui as cores soltas
(turquesa/verde) vistas nos prints de referência genéricos. Sugestão: usar a
paleta da bandeira de forma sóbria (não literal/patriótica no site todo) —
vermelho e azul como acento sobre base branca/cinza-claro, mantendo o clima
minimalista das referências de layout.

## Plataforma
Web e mobile responsivo (um único site, responsivo para os dois).

## Features obrigatórias
- Landing page single-page institucional/vitrine (não tem checkout próprio)
- Destacar que a loja é **revendedora Suvinil** (marca de maior destaque)
- **Detecção de dispositivo + redirecionamento automático**: no PC, o CTA de
  compra leva para a loja virtual web; no celular, leva para a loja virtual
  mobile. Ver "Lógica de redirecionamento" abaixo.
- Seção hero com tipografia grande + imagem de produto/ambiente
- Vitrine/catálogo de produtos ou linhas de tinta em destaque
- Seção de diferenciais (qualidade, tecnologia, atendimento)
- Seção de contato/localização da loja física

## Lógica de redirecionamento (detecção de dispositivo)
Viável e simples — duas abordagens possíveis, a decidir com web-builder na
etapa de arquitetura:
1. **CSS/responsive puro**: dois botões no HTML, um visível só em telas
   `>= md` (web) e outro só em `< md` (mobile), cada um apontando pro link
   correto. Mais robusto, não depende de JS, não tem falso positivo.
2. **User-Agent sniffing (JS)**: detecta o user agent no carregamento e
   redireciona/ajusta o link automaticamente. Mais "mágico" mas menos
   confiável (tablets, navegadores atípicos).
Recomendação: opção 1 (CSS responsivo) — mesmo resultado prático, zero risco
de detecção errada, sem JS extra.

**URLs confirmadas:**
- Loja virtual web: https://nova-era-tintas-web.vercel.app/
- Loja virtual mobile: https://nova-era-tintas-mobile-lgyq.vercel.app/

## Referências (prints) — pasta `fotos/`
Das 25 imagens na pasta, ~9 são referências reais de layout de site; o
restante é conteúdo solto de Instagram (animais, natureza) sem relação com o
projeto e foi descartado da leitura de estilo.

- `Barn System.jpg` (Мой дизайн сайта...) — referência mais forte: tipografia
  editorial gigante, cards de produto com preço, seção institucional, form de
  contato. Modelo estrutural sugerido para a Nova Era Tintas.
- `download (3).jpg` (Hotle) — tipografia grande sobreposta à foto, layout
  editorial clean.
- `NESTORA.jpg`, `Real Estate Website Design - HAVEN.jpg`,
  `Real Estate Website Hero Section...jpg` (Bauvorhaben) — hero fullscreen com
  foto + wordmark grande, menu minimalista no topo, muito espaço negativo.
- `Save Nature - website.jpg` / `(1).jpg` (Aeline) — paleta clara, cards com
  ícone + número (estatísticas/diferenciais), newsletter/CTA em destaque
  colorido.
- `Creación de páginas...jpg` (WANDER.ph) — grid de cards de produto/destino
  com preço, útil para vitrine de produtos.
- `download (13).jpg` (Tropical/Fish) — hero escuro com produto em destaque +
  preço + CTA "Book/Comprar".
- `COLOR TURQUESA.jpg` — paleta de cor como conceito (não como referência de
  layout de site).

**Paleta sugerida a validar com o Jehu:** base clara/neutra (off-white,
cinza-claro, preto para texto) com um acento de cor da marca (a definir — nas
referências aparece verde, turquesa, terracota; nenhuma é da Nova Era Tintas).

## Catálogo e diferenciais
A loja virtual web (https://nova-era-tintas-web.vercel.app/) foi checada e
ainda não tem produtos/preços cadastrados no catálogo — essa parte segue
como **placeholder** (ex: "Linha Premium", "Linha Econômica", genérico),
marcado para troca antes do lançamento.

**Marca confirmada pelo Jehu:** a Suvinil é a marca de maior destaque
revendida pela Nova Era Tintas — usar isso como diferencial real na landing
(ex: selo/menção "Revendedora Suvinil" na seção de diferenciais e/ou hero),
não como placeholder.

**Ação para builders:** todo texto de produto/preço genérico nesta landing
deve vir com comentário/marcação `<!-- PLACEHOLDER: trocar antes do
lançamento -->`. A menção à Suvinil como marca revendida NÃO é placeholder —
é conteúdo real e pode ir direto.

## Lista de telas (aguardando aprovação)
Como é uma landing page (single-page), a "lista de telas" vira lista de
**seções** dentro da página única:

1. **Hero** — RESOLVIDO. Imagem final gerada por IA já aprovada pelo Jehu:
   casa moderna ao entardecer com "NOVA ERA TINTAS" em tipografia grande
   atrás do telhado (efeito de camada tipo referência MODUS).

   **Arquitetura de implementação (importante):** título, subtítulo ("Cores
   que transformam, qualidade que dura.") e a barra de 4 diferenciais
   (Qualidade Garantida / As melhores marcas / Cores que inspiram / Entrega
   para toda região) já vêm DESENHADOS na própria imagem — não recriar em
   HTML. Só dois elementos viram HTML/CSS reais por cima da imagem, porque
   precisam ser interativos:
   - **Menu** (Início, Produtos, Cores, Marcas, Promoções, Contato +
     telefone + ícones Instagram/WhatsApp)
   - **Botão "Ver produtos →"** — link real, segue a lógica de
     redirecionamento por dispositivo (web → loja web, mobile → loja
     mobile)

   **Imagens de fundo (duas, trocadas via CSS por breakpoint):**
   - Desktop/tablet (`>= md`): `fotos/hero-nova-era-tintas.png` (16:9,
     1920x1080, título+subtítulo+diferenciais embutidos, SEM menu/botão)
   - Mobile (`< md`): `fotos/hero-nova-era-tintas-mobile.png` (4:5,
     1080x1350, mesmo conteúdo embutido reenquadrado em vertical, SEM
     menu/botão)
   - Referência de mockup completo (não usar como asset, só comparação
     visual do resultado esperado): `fotos/hero-mockup-referencia.png`
2. **Diferenciais** — qualidade, tecnologia, atendimento (cards com ícone)
3. **Vitrine de produtos/linhas** — grid de cards (foto + nome + destaque),
   cada card também leva pra loja certa
4. **Prova social** — depoimentos/clientes ou números (ex: "anos de
   mercado", "clientes atendidos") — a confirmar se existe conteúdo real
5. **Sobre a Nova Era Tintas** — quem são, por que confiar
6. **Contato/Localização** — endereço, WhatsApp, mapa, CTA final por
   dispositivo de novo

---

**Aprove ou corte telas (seções) antes de eu passar pro pipeline.** Cor da
marca e URLs de redirecionamento já resolvidas. Falta só: catálogo e
diferenciais reais (perguntas acima) — não bloqueiam começar, mas ajudam a
não inventar conteúdo.
