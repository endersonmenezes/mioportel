# MIO & PORTEL — redesign da página única e SEO

## Intenção

Transformar o atual site Murilo Portel Advocacia na nova presença pública **MIO & PORTEL Advocacia**, em `https://mioportel.com.br/`, sem perder os contatos, o conteúdo institucional ou a continuidade de busca. A página deve fazer uma empresa entender a atuação do escritório, conhecer Murilo e Jordana e iniciar uma conversa com pouco atrito.

A direção escolhida pelo usuário é **Recepção corporativa**: o site se comporta como a recepção e o diretório de um edifício empresarial modernista, com grandes painéis azul-petróleo, monograma MP em escala arquitetônica, navegação orientada por índices e retratos reais em posição de destaque.

## Objetivos

- Reformular toda a experiência visual e responsiva da página única.
- Vetorizar a nova marca com qualidade e criar variantes adequadas a cada uso.
- Preservar o conteúdo institucional, as âncoras e os canais de contato existentes.
- Atualizar SEO técnico, on-page, local, social e dados estruturados para a nova marca e domínio.
- Tornar todo o conteúdo legível sem depender de animações ou JavaScript.
- Manter HTML, CSS e JavaScript estáticos, acessíveis e leves, prontos para GitHub Pages.

## Não objetivos

- Criar páginas individuais das áreas jurídicas nesta etapa.
- Adicionar formulário, CMS, backend, blog ou integrações novas.
- Alterar os e-mails para o novo domínio antes que existam e sejam confirmados.
- Alterar fatos jurídicos, registros profissionais ou a política de privacidade além da atualização de marca e metadados.
- Configurar DNS ou redirecionamentos externos diretamente, pois dependem do provedor do domínio.

## Antiobjetivos

O resultado falha se parecer um modelo genérico de advocacia com balança, martelo, dourado ou banco de imagens; se o movimento atrapalhar a leitura; se os painéis virarem uma grade de cartões comum; se a logo perder proporção ou nitidez; se o contato ficar escondido; ou se a mudança de domínio deixar URLs antigas nos artefatos públicos.

## Abordagens consideradas

### 1. Página única completa — escolhida

Reformula toda a home, a política e os ativos de marca, concentra a autoridade em uma única URL e corrige integralmente o SEO da migração. É a opção aprovada pelo usuário para começar.

### 2. Institucional com páginas por área

Adicionaria seis páginas de serviço e maior potencial de busca orgânica, mas exigiria mais conteúdo e revisão jurídica. Fica para uma etapa futura.

### 3. Somente rebrand visual

Trocaria logo, cores e metadados sem reestruturar a experiência. Foi descartada porque não resolve a hierarquia, a dependência das animações nem a ambição da nova apresentação.

Na rodada visual, **Recepção corporativa** foi escolhida entre a direção principal, Relatório modernista, Painéis de vidro, Panorama tipográfico e o padrão convencional da categoria. A composição de referência é `.impeccable/mocks/decision/assigned.html`; o contrato completo está em `.impeccable/surfaces/index-html.md`.

## Público e ação

O público principal é formado por empresas e decisores que avaliam suporte jurídico empresarial preventivo, consultivo ou contencioso. A ação primária é abrir uma conversa real no WhatsApp `(44) 3031-7751`; telefone e e-mail são ações secundárias. O contato deve aparecer no primeiro viewport, na seção final e em uma ação móvel acessível, sem sobrepor conteúdo.

## Sistema visual

### Cena e cor

A cena é uma recepção corporativa iluminada por luz natural, com vidro azulado, laca azul-petróleo e metal escovado. A estratégia é **Committed**: azul-petróleo ocupa grandes regiões, enquanto superfícies claras sustentam a leitura.

- Petróleo profundo: `#062E3C` — hero, contato e rodapé.
- Azul da marca: `#016087` — painéis ativos e ações.
- Azul estrutural: `#244D5B` — linhas e estados intermediários.
- Névoa azulada: `#A9C7D2` — informação secundária em fundos escuros.
- Gelo: `#E8EEED` — superfícies claras e texto invertido.
- Branco mineral: `#F5F7F5` — fundo de leitura.

Os contrastes de texto e controles devem atingir WCAG AA. O azul de marca não será usado sozinho para comunicar seleção ou estado.

### Tipografia

- **Bodoni Moda** para títulos editoriais e momentos de grande escala, conectando a página ao desenho da assinatura sem imitar a logo em texto.
- **Archivo** para navegação, textos, índices, controles e dados de contato.
- Fontes auto-hospedadas em WOFF2, com subconjuntos necessários, `font-display: swap` e pilhas de sistema adequadas. A logo sempre usa os vetores fornecidos, nunca uma fonte substituta.

### Forma e material

A grade é assimétrica e estrutural, com linhas finas e grandes campos de cor. Não há cantos arredondados decorativos, sombras flutuantes, gradientes genéricos ou ícones em cartões. O monograma e a assinatura vetoriais são os principais elementos gráficos. As fotografias reais da equipe fornecem a textura humana.

## Arquitetura da página única

### Navegação

Cabeçalho fixo com assinatura MIO & PORTEL, links para Quem somos, Atuação, Modalidades, Equipe e Contato, além da indicação Maringá · PR. A seção atual recebe um marcador visual e `aria-current`. No celular, um botão com `aria-expanded` abre um painel de navegação; Escape, seleção de link e clique fora o fecham, com foco devolvido ao botão.

### 1. Recepção / hero

Primeiro viewport dividido: grande painel com monograma MP à esquerda; à direita, identificação de advocacia empresarial, H1 sobre segurança jurídica para empresas, síntese da atuação e CTA direto para WhatsApp. O diretório de áreas começa na dobra. Maringá aparece como informação de contexto. No celular, os blocos empilham, com a promessa e a ação antes de qualquer conteúdo ornamental.

### 2. Quem somos

Grande declaração editorial seguida dos textos institucionais existentes. A composição usa um painel de índice e um amplo campo de leitura, sem linha pegajosa que prejudique telas baixas.

### 3. Diretório de atuação

As seis áreas aparecem como um diretório numerado, com títulos e descrições visíveis. Em telas largas, número, nome e descrição compartilham uma linha estrutural; no celular, cada entrada empilha nessa ordem. O estado ativo ilumina o painel e desloca apenas o indicador, não o texto.

### 4. Modalidades de atendimento

Treinamentos, auditoria jurídica e assessoria empresarial formam três grandes baías sequenciais, com conteúdo preservado. Não são apresentadas como preços, pacotes ou promessas de resultado.

### 5. Essência

Pontualidade, inovação, qualidade, transparência e relacionamento ocupam uma sequência escura de grande ritmo tipográfico. Cada valor permanece visível e legível, sem revelação por scroll.

### 6. Equipe

Retratos reais de Murilo Portel e Jordana Mio em escala protagonista, com nome, OAB e e-mail. As imagens mantêm proporção, foco no rosto e dimensões declaradas; não são cortadas para criar silhuetas artificiais.

### 7. Contato e rodapé

Fechamento em petróleo profundo com uma frase direta, CTA de WhatsApp, telefone, e-mail e endereço. O rodapé traz assinatura clara, navegação, política de privacidade e ano dinâmico. A página de privacidade recebe o mesmo cabeçalho, rodapé, tipografia e identidade, mantendo seu texto legal.

## Identidade vetorial

O PNG original permanece preservado e é a única fonte de arte confirmada; não há arquivo vetorial original disponível no projeto. A vetorização usa traçado vetorial real, seguido de limpeza de caminhos, remoção do fundo e do excesso de margem, correção de alinhamento óptico e reconstrução de pequenos artefatos do raster. Não se aceita SVG com imagem embutida.

Como decisão de fidelidade, a assinatura completa conserva a composição vertical fornecida, sem criar um lockup horizontal que o cliente não aprovou. O cabeçalho usa o monograma vetorial acompanhado do nome em texto, como na composição escolhida. A cor canônica da marca é `#016087`, medida na arte fornecida, e deve ser compartilhada pelos vetores e pela interface.

Ativos planejados em `assets/`:

- `logo.svg`: assinatura completa vertical em azul, fiel ao original e com viewBox justo.
- `logo-white.svg`: versão monocromática clara para fundos escuros.
- `mark.svg`: monograma MP isolado para hero e usos compactos.
- `mark-white.svg`: monograma claro.
- `favicon.svg`, `favicon-32.png`, `favicon-64.png` e `apple-touch-icon.png`.
- `logo.png` e `logo.webp`: derivados nítidos para compatibilidade e dados estruturados.
- `og-image.png`: composição social de 1200 × 630 com nova assinatura, monograma e identificação do escritório.

Cada variante é verificada visualmente em tamanho real, inclusive 16–32 px, e não carrega as grandes margens vazias do arquivo original.

## Movimento e comportamento

O movimento comunica luz e estado. Na entrada, os painéis recebem uma única transição breve de iluminação, sem ocultar texto. O indicador do diretório e a navegação acompanham a seção atual via `IntersectionObserver`. Hover e foco alteram fundo e indicador com transições curtas; não há animação letra por letra, parallax ou elementos que começam invisíveis. `prefers-reduced-motion` elimina transições não essenciais. Sem JavaScript, navegação, conteúdo e contatos continuam disponíveis.

## SEO e migração

### On-page e social

- Title principal: `MIO & PORTEL | Advocacia Empresarial em Maringá`.
- Description concisa com atuação preventiva e contenciosa, principais áreas e Maringá.
- Um H1, hierarquia H2/H3 sem saltos, texto institucional real e links descritivos.
- Canonicals, Open Graph e Twitter Cards absolutos em `mioportel.com.br`.
- Nome, `og:site_name`, textos alternativos e imagem social atualizados na home e na política.
- `lang="pt-BR"`, viewport, theme-color e favicons novos.

### Dados estruturados

Manter um grafo JSON-LD válido com `WebSite`, `WebPage`, `LegalService` e entidades `Person` para Murilo e Jordana. Atualizar IDs, URLs, nomes, imagens e logo para o novo domínio. Preservar endereço, telefone, horários, geolocalização, perfis sociais e e-mails atualmente publicados. Não adicionar FAQPage, avaliações, clientes ou afirmações sem evidência.

### Indexação

Atualizar `robots.txt`, `sitemap.xml`, `llms.txt`, `CNAME` e README para a nova marca e domínio. O sitemap conterá somente home e política, com data real da modificação. A política de rastreadores de IA existente será preservada. O repositório anterior confirma GitHub Pages como hospedagem de `muriloportel.com.br`; como o GitHub Pages não oferece 301 configurável, o domínio antigo precisará ser encaminhado por uma camada externa, como regra de redirecionamento no provedor de DNS/Cloudflare ou encaminhamento permanente do registrador. O README explicará essas alternativas sem presumir acesso a um provedor específico, com comandos para verificar o 301 após a configuração. Search Console e validação externa ficam como passos de go-live, sem alegar que foram executados localmente.

### Desempenho e qualidade

Sem framework ou nova dependência de runtime. Fontes WOFF2 auto-hospedadas, CSS e JS pequenos, SVG otimizado, imagens responsivas, lazy loading abaixo da dobra e dimensões explícitas para evitar CLS. O hero não usa imagem raster pesada.

## Verificação

- Servir a pasta localmente e testar a home e a política em navegador real.
- Inspecionar pelo menos 1440 × 900, 768 × 1024 e 390 × 844, incluindo zoom e textos longos de contato.
- Exercitar menu móvel, teclado, Escape, âncoras, WhatsApp, telefone, e-mail e retorno ao topo.
- Confirmar conteúdo completo sem JavaScript e com movimento reduzido.
- Verificar overflow horizontal, sobreposição, foco visível, contraste e alvos de toque.
- Validar JSON-LD por parsing, canonicals, metadados, sitemap, robots e ausência de URLs antigas nos arquivos públicos, exceto nos endereços de e-mail e perfis sociais deliberadamente preservados.
- Rodar Lighthouse ou auditoria equivalente e corrigir problemas materiais de acessibilidade, SEO e desempenho.
- Revisar visualmente os ativos vetoriais e a captura final antes da revisão Impeccable e da documentação do sistema em DESIGN.md.

## Decisões de implementação deixadas ao construtor

Ajustes finos de espaçamento, escala tipográfica responsiva, organização interna dos seletores CSS, técnica de limpeza dos paths SVG e detalhes de foco das fotografias podem ser resolvidos durante a construção, desde que preservem a direção e passem nas verificações. Qualquer necessidade de novo conteúdo factual ou contato diferente interrompe a implementação e volta ao usuário.
