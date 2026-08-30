# style-lock — Nova Era Tintas

Extraído de: `fotos/logo-nova-era-tintas.png`, `fotos/hero-nova-era-tintas.png`,
`fotos/hero-nova-era-tintas-mobile.png` e das referências de layout aprovadas
no BRIEF.md (Barn System, Nestora, Haven, Bauvorhaben, Aeline, MODUS). Isso
trava o estilo do cliente — todo builder e reviewer usa este arquivo, não
inventa cor/fonte fora daqui.

## Paleta (contraste WCAG conferido, não no olho)

| Token | Hex | Uso |
|---|---|---|
| `--navy-900` | `#0F1F3D` | Texto principal, título hero, menu, base escura |
| `--navy-800` | `#16294F` | Variação de superfícies escuras (footer, cards escuros) |
| `--blue-600` | `#1E4FD9` | Ação primária (botão "Ver produtos"), links, script "Tintas" |
| `--red-700` | `#B3122B` | Acento pontual (selo Suvinil, destaque de diferencial) — usar com moderação, nunca como cor dominante |
| `--white` | `#FFFFFF` | Base clara, texto sobre navy/blue |
| `--offwhite` | `#F5F7FA` | Fundo de seções alternadas (evita branco puro repetido) |

**Pares testados (WCAG 2.1, texto normal):**
- `navy-900` sobre `white`/`offwhite` → 16.36:1 / 15.24:1 — **AAA**
- `white` sobre `navy-900` → 16.36:1 — **AAA**
- `blue-600` sobre `white` → 6.61:1 — **AA** (ok para texto normal, não usar abaixo de 14px bold sem checar de novo)
- `red-700` sobre `white` → 6.91:1 — **AA**

**Regra:** vermelho é acento, não protagonista. A logo usa a bandeira como
fundo cheio, mas isso NÃO se repete no site — aqui vermelho aparece em
detalhes pontuais (selo, ícone, hover), navy/azul carregam a identidade no
dia a dia.

## Tipografia

- **Títulos grandes (hero, headings de seção):** sans-serif bold/black,
  geométrica, letras largas maiúsculas — como no hero já aprovado ("NOVA
  ERA"). Peso 700–800.
- **Palavra de assinatura/destaque** (ex.: "Tintas" no hero): script/cursiva
  informal, cor `--blue-600`, usada com moderação — só como acento de marca,
  nunca em blocos de texto corrido.
- **Corpo de texto:** sans-serif regular/medium, alta legibilidade (a mesma
  família dos títulos, peso menor), cor `--navy-900` sobre fundo claro.
- **Escala sugerida (rem, base 16px):** 
  - Hero title: 4.5–6rem (responsivo, clamp)
  - H2 (seção): 2.25–3rem
  - H3 (card): 1.25rem
  - Corpo: 1rem / 0.9375rem
  - Legenda/label (ex. "BEM-VINDO À"): 0.75rem, letter-spacing amplo, uppercase

## Espaçamento, raio, sombra

- **Espaçamento:** escala em múltiplos de 4px (4/8/12/16/24/32/48/64/96) —
  padrão do stack-lock, sem inventar valores soltos.
- **Raio:** cantos suaves em botões e cards (`rounded-full` no botão
  principal tipo "Ver produtos →", `rounded-xl`/`rounded-2xl` em cards) —
  nunca cantos vivos (0px), nunca excesso (>24px em cards grandes). Radius
  aninhado = outer sempre ≥ inner + padding.
- **Sombra:** suave e discreta, só para elevar cards/menu sobre fundo de
  foto (ex. pill do menu "Início" com leve sombra) — nunca sombra pesada tipo
  "material design antigo".

## Clima visual (o que as referências têm em comum)

- **Editorial/minimalista:** muito espaço negativo, tipografia como
  elemento de design (não só informação), poucas cores por tela.
- **Foto grande e real** ocupando a maior parte do hero, nunca ilustração
  genérica ou banco de imagem "corporativo raso".
- **Camadas/profundidade:** elemento do primeiro plano (produto, casa)
  sobrepondo parte do texto grande — efeito já aplicado no hero aprovado.
- **CTA único e claro por seção**, nunca múltiplos botões brigando por
  atenção.
- **Cards com número/ícone** para diferenciais e estatísticas (referência
  Aeline, Barn System) — ícone outline simples, não emoji, não ilustração
  colorida pesada.
- **Sem poluição:** nada de gradientes exagerados, nada de glassmorphism
  pesado, nada de mais de 3 cores competindo na mesma seção.

## Aplicação prática já validada
O hero (`fotos/hero-nova-era-tintas.png` / `-mobile.png`) É a referência
canônica deste style-lock — qualquer dúvida de "isso está no tom certo?"
compara com essa imagem antes de perguntar ao Jehu.
