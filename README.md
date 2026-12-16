# MIO & PORTEL Advocacia — Site institucional

Site estático de página única da **MIO & PORTEL Advocacia**, publicado em `https://mioportel.com.br/` e preparado para GitHub Pages.

## Estrutura

```text
├── index.html                    # Home, metadados e JSON-LD
├── politica-de-privacidade.html # Política de privacidade
├── css/style.css                # Sistema visual responsivo
├── js/main.js                   # Popover, fallback, scrollspy e utilitários
├── assets/                      # Marca vetorial, retratos, favicons e fontes locais
├── assets/fonts/                # WOFF2 e licenças OFL
├── CNAME                        # mioportel.com.br
├── robots.txt
├── sitemap.xml
├── llms.txt
└── .nojekyll
```

A assinatura vertical e o monograma foram derivados do arquivo fornecido `Logotipo elegante MIO & PORTEL Advocacia.png`. Os SVGs contêm paths reais, sem imagem raster embutida. Archivo e Bodoni Moda são auto-hospedadas com suas licenças OFL.

Os e-mails `@muriloportel.com.br` e os perfis sociais existentes foram preservados deliberadamente nesta etapa. As URLs públicas, canonicals, dados estruturados e arquivos de indexação usam `mioportel.com.br`.

## Desenvolvimento local

Não há build nem dependências de runtime. Sirva a pasta:

```bash
python3 -m http.server 8080
```

Abra `http://localhost:8080/`.

## Publicação no GitHub Pages

1. Em **Settings → Pages**, selecione **Deploy from a branch**.
2. Selecione a branch `main` e a pasta `/(root)`.
3. Em **Custom domain**, informe `mioportel.com.br`; o arquivo `CNAME` já contém esse valor.
4. No provedor de DNS, aponte os registros `A` do domínio para `185.199.108.153`, `185.199.109.153`, `185.199.110.153` e `185.199.111.153`. Configure o CNAME de `www` para `<usuario>.github.io`.
5. Aguarde a emissão do certificado e ative **Enforce HTTPS**.

Em contas gratuitas, o GitHub Pages exige que o repositório seja público. Para repositórios privados, consulte os requisitos atuais do plano GitHub.

## Migração de muriloportel.com.br

O repositório anterior também usa GitHub Pages, que não oferece redirecionamentos HTTP 301 configuráveis. Para preservar a continuidade de busca, mantenha o domínio anterior ativo em uma camada que possa emitir 301 antes de cancelar sua hospedagem ou DNS.

Escolha uma das alternativas disponíveis no provedor:

- **Encaminhamento do registrador:** redirecionamento permanente 301 de `muriloportel.com.br` e `www.muriloportel.com.br` para as URLs equivalentes em `https://mioportel.com.br/`, preservando caminho e query string.
- **Cloudflare ou outro proxy:** mantenha o domínio anterior no proxy e crie uma regra de redirecionamento permanente para o novo host, também preservando caminho e query string. É necessário que o domínio antigo continue resolvendo HTTPS nessa camada.

Não substitua um 301 por canonical, meta refresh ou JavaScript: esses mecanismos não configuram o redirecionamento HTTP necessário para a migração.

Depois da configuração externa, verifique o status real e o destino:

```bash
curl -I https://muriloportel.com.br/
curl -I https://muriloportel.com.br/politica-de-privacidade.html
curl -I -L https://muriloportel.com.br/politica-de-privacidade.html
```

O esperado é um primeiro response `301 Moved Permanently` com `Location` no novo domínio e um response final `200 OK`. Repita o teste para `www` e para URLs com query string quando houver.

## Checklist de SEO no go-live

- Confirmar `200 OK` na home e na política do novo domínio.
- Confirmar canonicals, Open Graph e JSON-LD com URLs de produção.
- Conferir `https://mioportel.com.br/robots.txt` e `https://mioportel.com.br/sitemap.xml`.
- Validar os dados estruturados no Rich Results Test.
- Cadastrar o novo domínio no Google Search Console e enviar o sitemap.
- Com os dois domínios verificados e os 301 ativos, usar a ferramenta de mudança de endereço do Search Console.
- Atualizar nome, site e contatos dos perfis sociais e do Google Business Profile quando a transição da marca estiver confirmada.
- Monitorar erros de rastreamento, indexação e tráfego das URLs antigas e novas.

Essas ações externas dependem de publicação e acesso às contas correspondentes; elas não são executadas pelo site estático.
