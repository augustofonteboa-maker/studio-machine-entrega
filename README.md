# Studio Machine · página de vendas e capas do checkout (Hubla)

Pacote para subir a página de vendas do Studio Machine no domínio e montar o checkout na Hubla.

- **Página no ar hoje (versão de teste):** https://augustofonteboa-maker.github.io/studio-machine/
- **Prévia das capas no checkout:** https://augustofonteboa-maker.github.io/studio-machine-entrega/checkout-hubla/previa.html
- **Baixar tudo (.zip):** https://github.com/augustofonteboa-maker/studio-machine-entrega/archive/refs/heads/main.zip
- Também tem um .zip só da página e outro só das capas em **Releases**, à direita nesta página do GitHub.

```
pagina/           a página inteira (é isto que sobe no domínio)
checkout-hubla/   as 13 imagens do checkout + previa.html
  _fonte/         o arquivo de onde as capas saem (só para editar depois)
```

---

## 1. Página de vendas

**O que tem:** `index.html` (HTML, CSS e JS num arquivo só, sem biblioteca externa), `img/`, `video/` e `fonts/`. Cerca de 39 MB, quase tudo no `video/vsl.mp4` (23 MB).

**Como subir**
1. Antes de subir, rode o ajuste do domínio e do checkout (precisa de Python 3, que já vem no Mac):
   ```sh
   cd pagina
   sh configurar.sh https://SEUDOMINIO.com.br/studio-machine https://pay.hub.la/CODIGO-DA-OFERTA
   ```
   - O 1º endereço é onde a página vai ficar. Ele troca o `canonical`, o `og:url` e o `og:image`, que hoje apontam para o GitHub.
   - O 2º é o link do checkout da Hubla. Com ele, os 6 botões da página vão direto para o checkout, levando junto `utm_*`, `fbclid` e `gclid` da visita. Sem ele, os botões só descem até a oferta.
   - Sem o script: no `index.html`, procure `augustofonteboa-maker.github.io/studio-machine/` (3 vezes, no começo do arquivo) e troque pelo domínio; e preencha `checkout: ''` no objeto `CFG`, no começo do `<script>`.
2. Suba **o conteúdo** da pasta `pagina/` (não a pasta em si) para a pasta do servidor onde a página vai morar, por exemplo `public_html/studio-machine/`. Mantenha `img/`, `video/` e `fonts/` ao lado do `index.html`: os caminhos são relativos. Não precisa subir o `configurar.sh`.
3. Suba o `index.html` por último.
4. Abra o endereço no computador e no celular. Se aparecer a versão antiga, limpe o cache do servidor (na Hostinger: LiteSpeed Cache no hPanel) e o do Cloudflare, se tiver.

**Confira no ar:** o vídeo do topo (VSL) só toca quando a pessoa clica, com som. Os vídeos curtos carregam só quando aparecem na tela. Clique num botão "Quero..." e veja se abre o checkout da Hubla.

**Ainda não tem:** pixel da Meta, Google Analytics ou tag de conversão. Se for instalar, o lugar é antes do `</head>`.

---

## 2. Capas do checkout na Hubla

As medidas são as que o próprio painel da Hubla pede (Oferta › Checkout › Personalização). Os arquivos estão em **2x** (o dobro da medida), para ficarem nítidos em tela de alta resolução: a Hubla ajusta sozinha. O nome de cada arquivo diz a medida da Hubla.

**Configuração recomendada**
- **Preferências › Tema:** Escuro.
- **Preferências › Layout:** Banner, lateral e rodapé.
- **Banner:** Tamanho **Grande**. Layout **Ajuste ao conteúdo** (usa a capa 02) ou **Tela cheia** (usa a capa 01).
- **Rodapé:** Tamanho **Grande**.
- **Aparência › Cor de fundo da página:** `#12071F`.
- **Botão de compra:** cor `#D4FF3A`, texto `#1F0C33`.
- **Logo do criador:** deixe **vazio**. A Hubla desenha o logo do criador **por cima** do banner (no canto de baixo); as capas já têm o logo do Studio Machine. A capa 11 serve só se for usar o checkout sem banner.

| # | Arquivo | Onde entra na Hubla | Medida da Hubla |
|---|---|---|---|
| 01 | Banner desktop (Tela cheia, Grande) | Banner desktop, se o layout do banner for "Tela cheia" | altura 340 px, largura da tela |
| 02 | Banner desktop (Ajuste ao conteúdo, com lateral) | Banner desktop, se for "Ajuste ao conteúdo" | 937 × 340 |
| 03 | Banner mobile | Banner mobile | 430 × 340 |
| 04 | Imagem lateral desktop | Imagem lateral desktop | 340 × 960 |
| 05 | Imagem lateral mobile | Imagem lateral mobile | 420 × 794 |
| 06 | Imagem de rodapé desktop (Grande) | Imagem de rodapé desktop | 580 × 340 |
| 07 | Imagem de rodapé mobile (Grande) | Imagem de rodapé mobile | 420 × 340 |
| 08 | Selo de garantia desktop (PNG transparente) | Selo de garantia › Avançado › desktop | 580 × 145 |
| 09 | Selo de garantia mobile (PNG transparente) | Selo de garantia › Avançado › mobile | 420 × 145 |
| 10 | Imagem da prévia do link | Imagem da prévia do link (o que aparece quando o link é colado no WhatsApp) | 1200 × 630 |
| 11 | Logo do criador (PNG transparente) | Logo do criador, só se o checkout ficar sem banner | acima de 300 × 300 |
| 12 | Imagem do produto 16:9 | Capa do produto, se o campo pedir horizontal | 1280 × 720 |
| 13 | Imagem do produto quadrada | Capa do produto, se o campo pedir quadrada | 1080 × 1080 |

A capa 01 foi feita com tudo o que importa no centro: funciona em telas de 1100 a 1920 px de largura sem cortar o texto nem o rosto.

O selo diz "Garantia de 7 dias". Se a garantia configurada na Hubla for outra, avise o Augusto antes de usar.

**Antes de publicar o checkout, confira com o Augusto:** o preço e o parcelamento (a página diz "12x de R$ 30,72 ou R$ 297 à vista"; se a Hubla mostrar outro valor de parcela, a página precisa mudar junto) e o tempo de acesso (a página diz "Acesso por 12 meses").

---

## 3. Para editar as capas depois

Em `checkout-hubla/_fonte/`: o `capas.html` tem as 12 artes desenhadas em código, e o `render.js` gera os arquivos em 2x com o Chrome (Node + `puppeteer-core`). As artes de fundo (`arte-larga.jpg`, `arte-alta.jpg`) foram geradas no Gemini a partir da capa oficial do Studio Machine. Fonte: PolySans (`_fonte/fonts`).

Dúvidas: Augusto Fonte.
