# MIO & PORTEL Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Entregar a página única MIO & PORTEL com identidade vetorial fiel, direção Recepção corporativa, SEO migrado para mioportel.com.br e comportamento responsivo e acessível.

**Architecture:** HTML semântico estático, um sistema CSS responsivo e JavaScript progressivo para navegação e estados. A marca é derivada do PNG fornecido em SVGs reais e rasters otimizados; fontes e demais ativos são locais. Não há framework, backend ou dependência de runtime.

**Tech Stack:** HTML5, CSS3, JavaScript vanilla, SVG, JSON-LD, ImageMagick, Potrace temporário, Python 3 stdlib para verificações e Chrome DevTools para validação.

**Spec:** `docs/superpowers/specs/2026-12-16-mioportel-redesign-design.md`

## Global Constraints

- Manter página única, GitHub Pages, português do Brasil e a política separada.
- Usar `#016087` como azul canônico da arte e da interface.
- Preservar telefone, WhatsApp, OABs e endereço; usar e-mails `@mioportel.com.br`.
- Preservar a assinatura vertical; não inventar um lockup horizontal.
- Não adicionar fatos, clientes, resultados, avaliações, FAQPage ou dependências de runtime.
- Todo o conteúdo permanece visível sem JavaScript e com movimento reduzido.
- Ferramentas temporárias ficam em `.impeccable/` e são removidas quando deixam de ser necessárias.
- Não criar suíte de testes ou scaffolding em um projeto que não os possui; usar verificações descartáveis e navegador.
- Não executar commits, pushes ou alterações de DNS sem solicitação explícita.

## Review Focus

- **Sem JavaScript:** todo texto e contato deve continuar visível e a navegação deve ter fallback; exercitar em Task 5.
- **320–390 px e e-mails longos:** não pode haver overflow, corte ou CTA sobre conteúdo; exercitar em Tasks 4 e 7.
- **Movimento reduzido e captura antes do scroll:** conteúdo não pode começar em `opacity: 0`; exercitar em Tasks 4 e 5.
- **Migração parcial de domínio:** URLs públicas usam `mioportel.com.br`, enquanto apenas e-mails e perfis sociais deliberadamente preservados mantêm a marca antiga; exercitar em Tasks 3 e 6.
- **Logo em tamanhos pequenos:** favicon e marca devem ter viewBox justo e permanecer reconhecíveis a 16–32 px; exercitar em Task 1.

---

### Task 1: Vetorização e derivados da marca

**Files:**
- Create: `assets/logo.svg`, `assets/logo-white.svg`, `assets/mark.svg`, `assets/mark-white.svg`, `assets/favicon.svg`
- Replace: `assets/logo.png`, `assets/logo.webp`, `assets/logo-white.png`, `assets/logo-white.webp`, `assets/mark.png`, `assets/mark.webp`, `assets/favicon-32.png`, `assets/favicon-64.png`, `assets/apple-touch-icon.png`, `assets/og-image.png`
- Remove after all references are migrated: `assets/mark-white.png` (substituído por `mark-white.svg`)
- Preserve: `Logotipo elegante MIO & PORTEL Advocacia.png`
- Temporary: `.impeccable/tools/`, `.impeccable/brand/`

**Interfaces:**
- Consumes: PNG original de 1254 × 1254 e azul `#016087`.
- Produces: assinatura vertical e monograma com paths vetoriais, viewBox justo e variantes clara/escura; os mesmos nomes serão referenciados por HTML e JSON-LD.

- [ ] **Step 1: Verificar a ausência dos novos vetores**

Run: `test ! -e assets/mark.svg && test ! -e assets/logo.svg`
Expected: PASS antes da criação; após a criação, o mesmo comando deve falhar, confirmando que os arquivos existem.

- [ ] **Step 2: Preparar regiões de trabalho**

Usar ImageMagick para recortar a assinatura completa e a região superior MP, remover fundo e margens e exportar máscaras de alta resolução em `.impeccable/brand/`. Conferir os recortes com `ReadMediaFile` antes de vetorizar.

- [ ] **Step 3: Traçar e limpar os vetores**

Instalar `potrace@2.1.8` somente sob `.impeccable/tools/` com `npm install --prefix .impeccable/tools potrace@2.1.8`. Executar a API `trace` do pacote sobre as máscaras com cor `#016087`, fundo transparente e tolerância óptica pequena. Remover metadados desnecessários, normalizar viewBox e gerar versões brancas por `fill="currentColor"` ou fill explícito equivalente. A assinatura mantém a disposição vertical original.

- [ ] **Step 4: Validar a estrutura vetorial**

Run: Python stdlib `xml.etree.ElementTree` sobre os cinco SVGs.
Expected: cada arquivo contém `<svg>` e pelo menos um `<path>`, possui viewBox, e não contém `<image>`, `data:image`, comentários de origem ou scripts.

- [ ] **Step 5: Exportar os rasters**

Usar `rsvg-convert` e ImageMagick para gerar PNG/WebP nítidos, favicons 32/64, apple touch 180 × 180 e OG 1200 × 630. A arte OG usa fundo petróleo, assinatura clara e o texto real `MIO & PORTEL Advocacia · Maringá`; não inventar claims.

- [ ] **Step 6: Inspecionar visualmente e limpar**

Abrir os SVGs renderizados e os PNGs em tamanho real com `ReadMediaFile`, incluindo 32 px. Corrigir serrilhado, paths quebrados, margens ou perda de traço antes de continuar. Remover `.impeccable/tools/` ao concluir.

### Task 2: Fontes locais e fundação visual

**Files:**
- Create: `assets/fonts/archivo-latin.woff2`, `assets/fonts/bodoni-moda-latin.woff2`
- Modify: `css/style.css`

**Interfaces:**
- Consumes: cores e tipografia do spec.
- Produces: `@font-face` para `Archivo` e `Bodoni Moda`, tokens de cor/tipo/espaço e regras base usados pela home e política.

- [ ] **Step 1: Consultar práticas modernas**

Pesquisar em `modern-web-guidance` por `self host web fonts` e `responsive navigation menu`; recuperar apenas guias relevantes e registrar quais regras afetam a implementação.

- [ ] **Step 2: Verificar o estado anterior**

Run: `python3` com assert de que `index.html` ainda contém `fonts.googleapis.com` e que os WOFF2 locais ainda não existem.
Expected: PASS como confirmação do ponto de partida; a verificação inversa será usada no fim.

- [ ] **Step 3: Baixar e declarar as fontes**

Obter os WOFF2 latin das famílias variáveis Archivo e Bodoni Moda a partir do CSS oficial do Google Fonts, salvar localmente e declarar pesos usados, estilo normal e `font-display: swap`. Não instalar biblioteca de fontes.

- [ ] **Step 4: Criar tokens e base acessível**

Em `css/style.css`, definir os seis valores de cor do spec, famílias, container, ritmo e easing; reset, foco visível, skip link, seleção, imagens e `prefers-reduced-motion`. Nenhuma regra de conteúdo pode usar opacidade zero como estado inicial.

- [ ] **Step 5: Validar arquivos e fontes**

Run: `file assets/fonts/*.woff2` e Python assert de `font-display: swap` no CSS.
Expected: arquivos reconhecidos como Web Open Font Format e regra presente.

### Task 3: Home semântica e metadados MIO & PORTEL

**Files:**
- Modify: `index.html`
- Consumes: `assets/logo.svg`, `assets/mark.svg`, fontes locais e conteúdo de `PRODUCT.md`.

**Interfaces:**
- Produces: IDs `conteudo`, `topo`, `quem-somos`, `atuacao`, `modalidades`, `essencia`, `equipe`, `contato`; botão `nav__toggle`; painel `menu-mobile`; grafo JSON-LD `mioportel.com.br`.

- [ ] **Step 1: Criar verificação semântica reprovável**

Executar script Python descartável que exige title exato `MIO & PORTEL | Advocacia Empresarial em Maringá`, canonical `https://mioportel.com.br/`, um H1, os sete IDs, seis áreas e duas pessoas.
Expected: FAIL no documento antigo, começando pelo title/canonical.

- [ ] **Step 2: Substituir head e JSON-LD**

Configurar descrição, canonical, OG/Twitter, theme-color `#016087`, favicons, fontes locais com preload somente do WOFF2 usado acima da dobra e CSS/JS locais. Criar grafo `WebSite`, `WebPage`, `LegalService`, `Person` com URLs e marca novas; preservar contatos, endereço, horários, geo, sameAs e OABs atuais.

- [ ] **Step 3: Reconstruir o corpo na ordem aprovada**

Implementar skip link, cabeçalho, hero Recepção corporativa, Quem somos, Atuação, Modalidades, Essência, Equipe, Contato e rodapé. Usar o texto institucional existente, CTAs reais de WhatsApp e retratos locais com dimensões e lazy loading. O hero usa `mark.svg` e inclui H1, localização e ação no primeiro viewport. Adicionar uma ação móvel de WhatsApp com área segura e espaço compensado no layout para nunca cobrir conteúdo.

- [ ] **Step 4: Garantir HTML acessível e progressivo**

Usar `nav` nomeados, listas para diretórios, headings hierárquicos, `address`, links descritivos, SVGs decorativos com `aria-hidden` e imagens de conteúdo com alt apropriado. O painel móvel deve estar acessível mesmo sem script; o script aprimora o comportamento em Task 5.

- [ ] **Step 5: Rodar as verificações**

Run: verificação do Step 1, parse do JSON-LD com `json.loads`, e assert de que nenhum recurso `http://` ou URL pública `https://muriloportel.com.br` permanece.
Expected: PASS; e-mails `mailto:` e perfis sociais antigos são as únicas referências legadas permitidas.

### Task 4: Sistema Recepção corporativa e responsividade

**Files:**
- Modify: `css/style.css`
- Consumes: estrutura e classes de `index.html`, tokens de Task 2.

**Interfaces:**
- Produces: layouts desktop/tablet/mobile, estados `is-scrolled`, `is-open`, `is-active` e componentes completos usados por JS.

- [ ] **Step 1: Capturar o ponto de partida**

Servir a raiz localmente e registrar a home atual em 1440 × 900 e 390 × 844. Verificar que a versão anterior depende de fade-in e não representa a composição aprovada.

- [ ] **Step 2: Implementar o primeiro viewport**

Construir cabeçalho fixo, grid assimétrico MP/promessa e diretório começando na dobra. Aplicar grandes campos `#062E3C` e `#016087`, linhas estruturais, tipografia Bodoni/Archivo e CTA claro. Não transformar o hero em cartões ou centralizá-lo no padrão antigo.

- [ ] **Step 3: Implementar todas as seções e estados**

Estilizar manifesto, diretório de seis áreas, três modalidades, essência, retratos, contato e rodapé com ritmo variado e todos os estados hover/focus/active. Manter texto estático e visível; animar apenas iluminação, cor e indicadores.

- [ ] **Step 4: Implementar breakpoints e proteção de conteúdo**

Em 900 px e 720 px, recompor os grids sem perder a ordem de leitura. Adicionar proteção específica para 320 px, e-mails longos, safe-area e alvos de toque de pelo menos 44 px. Não usar altura fixa que corte texto ou menu.

- [ ] **Step 5: Verificar em navegador real**

Inspecionar 1440 × 900, 768 × 1024, 390 × 844 e 320 × 740, sem scroll prévio e com página completa.
Expected: `document.documentElement.scrollWidth <= innerWidth`; nenhum texto cortado, conteúdo invisível ou CTA sobreposto; composição fiel a `.impeccable/mocks/decision/assigned.html`.

### Task 5: Navegação e estados progressivos

**Files:**
- Modify: `js/main.js`
- Modify apenas se necessário para fallback: `index.html`, `css/style.css`

**Interfaces:**
- Consumes: `.nav`, `.nav__toggle`, `#menu-mobile`, links de âncora, seções com IDs, `#ano`.
- Produces: menu acessível, fechamento por Escape/clique externo/link, devolução de foco, `aria-current`, estado de scroll e ano atual.

- [ ] **Step 1: Reproduzir os requisitos antes da implementação**

No navegador, verificar menu, foco e seção atual na versão anterior; com JavaScript desativado, confirmar quais controles deixam de funcionar e quais conteúdos desaparecem. Registrar o comportamento a corrigir.

- [ ] **Step 2: Implementar navegação móvel acessível**

Inicializar o botão somente quando JS estiver disponível, sincronizar `aria-expanded` e `hidden`, fechar por Escape, clique externo e seleção, devolver foco ao botão e atualizar o rótulo acessível. O fallback sem JS mantém links de navegação alcançáveis.

- [ ] **Step 3: Implementar estado atual e utilitários**

Observar as seções com `IntersectionObserver`, atualizar indicador e `aria-current="location"` sem esconder conteúdo, manter `is-scrolled`, fechar menu ao mudar para desktop e atualizar `#ano`.

- [ ] **Step 4: Exercitar interações e fallbacks**

Testar mouse e teclado: Tab, Enter, Space, Escape, todos os links e CTAs; repetir com movimento reduzido e JS desativado.
Expected: foco sempre visível, nenhum foco preso, links funcionais, todo conteúdo legível e console sem erros.

### Task 6: Política, artefatos de SEO e migração

**Files:**
- Modify: `politica-de-privacidade.html`, `robots.txt`, `sitemap.xml`, `llms.txt`, `README.md`
- Verify: `CNAME`

**Interfaces:**
- Consumes: cabeçalho/rodapé e ativos da home, URLs `https://mioportel.com.br/` e `https://mioportel.com.br/politica-de-privacidade.html`.
- Produces: experiência consistente na política e instruções de publicação/migração sem presumir provedor de DNS.

- [ ] **Step 1: Verificar legado antes da alteração**

Run: busca por `Murilo Portel|https://muriloportel.com.br|2026-08-20` nos arquivos desta tarefa.
Expected: ocorrências encontradas, demonstrando o que precisa ser migrado.

- [ ] **Step 2: Atualizar a política**

Aplicar a mesma identidade, head social/canonical, navegação e rodapé, mantendo o conteúdo legal e sua data de atualização original. Remover estilos inline recorrentes em favor das classes compartilhadas.

- [ ] **Step 3: Atualizar indexação e documentação**

Atualizar robots e sitemap para o novo domínio com `lastmod` `2026-12-16`; reescrever `llms.txt` para MIO & PORTEL com contatos preservados. Atualizar README com estrutura, desenvolvimento e go-live. Explicar que GitHub Pages não emite 301 e oferecer encaminhamento do registrador ou regra Cloudflare/DNS para o domínio antigo, além de `curl -I` para validar os dois destinos.

- [ ] **Step 4: Validar artefatos**

Parsear sitemap com ElementTree e verificar duas URLs canônicas, data e correspondência com robots/llms/CNAME.
Expected: PASS; nenhuma URL pública antiga nos artefatos de indexação.

### Task 7: Verificação integrada, acabamento e revisão Impeccable

**Files:**
- Modify somente para correções: arquivos públicos alterados nas Tasks 1–6
- Create: `.impeccable/review/` e artefatos temporários de revisão
- Create at finish: `DESIGN.md`, `.impeccable/design.json` via documenter Impeccable

**Interfaces:**
- Consumes: site completo, spec e contrato visual.
- Produces: evidência desktop/mobile, interações verificadas, detector e revisão final, sistema visual documentado.

- [ ] **Step 1: Rodar varredura estática integrada**

Verificar HTML/JSON-LD/XML por parsers, caminhos de assets, IDs e hrefs internos, title/canonical, URLs antigas e presença de recursos externos desnecessários.
Expected: zero referência quebrada e nenhum erro de parsing.

- [ ] **Step 2: Executar a jornada completa em navegador**

Em home e política, testar todos os links reais sem abrir contato externo destrutivo, menu, âncoras, topo, JS desativado, movimento reduzido, 320/390/768/1440 px e zoom de texto.
Expected: conteúdo e ações funcionam; sem overflow, erros de console ou foco invisível.

- [ ] **Step 3: Auditar desempenho e SEO**

Usar Chrome DevTools/Lighthouse na home servida localmente, conferindo LCP, CLS, INP quando disponível, acessibilidade e SEO. Corrigir somente problemas materiais relacionados ao escopo e repetir a medição afetada.

- [ ] **Step 4: Executar captura e detector Impeccable**

Ler `reference/craft-floor.md` antes dos ajustes finais de UI. Usar `impeccable first-viewport` para desktop/mobile, abrir as capturas, validar seu conteúdo e rodar `impeccable detect --json` nos alvos alterados. Corrigir achados mecânicos pertinentes.

- [ ] **Step 5: Fazer revisão independente e veredito**

Enviar ao `impeccable-finish-reviewer` o pedido original, spec, contrato, capturas, sketch escolhido e achados restantes. Aplicar uma rodada de correções se o veredito for `fix`; recapturar e obter o veredito final. Reportar qualquer item não resolvido com precisão.

- [ ] **Step 6: Documentar e limpar**

Acionar `impeccable-documenter` para gerar DESIGN.md e `.impeccable/design.json` a partir do resultado construído. Incorporar proveniência dos rasters com a origem do PNG fornecido, remover ferramentas/capturas temporárias que não devam ser versionadas e verificar `git status --short` para listar exatamente os arquivos entregues.
