# Murilo Portel Advocacia — Site institucional

Site estático do escritório **Murilo Portel Advocacia** (muriloportel.com.br), pronto para hospedagem no **GitHub Pages**.

## Estrutura

```
├── index.html          # Página única (pt-BR)
├── css/style.css       # Design system (paleta derivada da logo #0A668D)
├── js/main.js          # Interações (reveal tipográfico, menu, fade-in)
├── assets/             # Logo, monograma e favicons
├── CNAME               # Domínio customizado
└── .nojekyll           # Desativa o pipeline Jekyll do Pages
```

## Publicação no GitHub Pages

1. Em **Settings → Pages**, em *Build and deployment*, escolha **Deploy from a branch**.
2. Selecione a branch `main` e a pasta `/ (root)` e salve.
3. Em **Custom domain**, informe `muriloportel.com.br` (o arquivo `CNAME` já está no repositório) e aguarde a verificação de DNS.
4. Ative **Enforce HTTPS** assim que o certificado for emitido.

> **Nota:** GitHub Pages em repositório **privado** exige plano **GitHub Pro** (ou superior) na conta. Em contas gratuitas, o Pages só publica repositórios públicos.

## DNS (registro do domínio)

No provedor de DNS de `muriloportel.com.br`:

| Tipo  | Nome | Valor |
|-------|------|-------|
| `A`   | `@`  | `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` |
| `CNAME` | `www` | `<usuario>.github.io` |

## Desenvolvimento local

Basta abrir o `index.html` no navegador, ou servir a pasta:

```bash
python3 -m http.server 8080
# http://localhost:8080
```

## Conteúdo

Textos institucionais extraídos da apresentação oficial do escritório (2026). Nenhum cliente é citado no site. Contatos oficiais: `contato@muriloportel.com.br` · `(44) 3031-7751` (telefone e WhatsApp).
