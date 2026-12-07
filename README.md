# Sol Produções Aéreas: site

Landing page da **Sol Produções Aéreas**, produtora de imagens aéreas com drone que atende Santos, São Paulo, São José dos Campos, Itariri e regiões.

Desenvolvido por MLP Studio. **Versão 2.**

---

## 1. O que tem nesta pasta

```
sol-producoes-aereas/
├── index.html            o site inteiro (textos, seções, links)
├── css/style.css         visual: cores, fontes, espaçamentos e animações
├── js/script.js          interações: menu, sequência de fotos, formulário e links do WhatsApp
├── imagens/              fotos e logotipos (WebP)
├── assets/
│   ├── fonts/            fontes Italiana e Jost + licenças (OFL)
│   ├── og-image.jpg      imagem que aparece quando o link é compartilhado (1200 × 630)
│   ├── site.webmanifest  nome e ícones para "adicionar à tela inicial" no celular
│   ├── favicon-32.png, apple-touch-icon.png, icon-192.png, icon-512.png
│   ├── sol-raios.svg     desenho do pôr do sol no fim da página
│   └── LICENSE-bootstrap-icons.txt
├── bootstrap/            Bootstrap 5.3 (arquivos locais, sem depender de CDN)
└── README.md             este guia
```

Não há arquivo `CNAME` porque o cliente ainda não tem domínio próprio. Veja a seção 4.

---

## 2. Como abrir e testar no computador

1. Descompacte o ZIP.
2. No VS Code: **Arquivo → Abrir pasta…** e escolha a pasta `sol-producoes-aereas`.
3. Instale a extensão **Live Server** (autor: Ritwick Dey) e clique em **Go Live**, no canto inferior direito. O site abre no navegador e atualiza sozinho a cada arquivo salvo.

Abrir o `index.html` com dois cliques também funciona. O navegador pode mostrar avisos no console sobre as fontes, mas eles não acontecem no site publicado. Para ver o site exatamente como ficará no ar, use o Live Server.

---

## 3. Como publicar no GitHub Pages

1. Entre em [github.com](https://github.com) com a conta da MLP Studio (ou do cliente).
2. Clique em **New repository**. Nome sugerido: `sol-producoes-aereas`. Marque **Public**: no plano gratuito, o GitHub Pages só publica repositórios públicos. Clique em **Create repository**.
3. Na página do repositório, clique em **uploading an existing file** (ou **Add file → Upload files**).
4. Arraste **o conteúdo** da pasta, e não a pasta em si: o `index.html` precisa ficar na raiz do repositório, junto com as pastas `css`, `js`, `imagens`, `assets` e `bootstrap`.
5. Clique em **Commit changes**.
6. Vá em **Settings → Pages**. Em **Build and deployment**, escolha:
   - **Source:** Deploy from a branch
   - **Branch:** `main` e pasta `/ (root)`
   - clique em **Save**.
7. Espere 1 a 2 minutos e recarregue a página. O endereço aparece no topo, no formato `https://NOME-DA-CONTA.github.io/sol-producoes-aereas/`.

Atenção: o GitHub Pages diferencia maiúsculas de minúsculas. Não renomeie arquivos sem atualizar os caminhos no `index.html`.

### Depois de publicar: imagem de compartilhamento

O WhatsApp, o Facebook e o Instagram só mostram a imagem de prévia quando o endereço dela é completo. No `index.html`, troque:

```html
<meta property="og:image" content="assets/og-image.jpg">
```

pelo endereço publicado, por exemplo:

```html
<meta property="og:image" content="https://NOME-DA-CONTA.github.io/sol-producoes-aereas/assets/og-image.jpg">
```

Recomendado, no mesmo bloco, logo abaixo:

```html
<meta property="og:url" content="https://NOME-DA-CONTA.github.io/sol-producoes-aereas/">
<link rel="canonical" href="https://NOME-DA-CONTA.github.io/sol-producoes-aereas/">
```

Nos dados estruturados (o bloco `application/ld+json` no começo do arquivo), acrescente também `"url"` com o endereço do site e `"image"` com o endereço completo da `og-image.jpg`.

Para conferir a prévia, cole o link no [Depurador de Compartilhamento do Facebook](https://developers.facebook.com/tools/debug/) e clique em **Extrair novamente**. O WhatsApp guarda a prévia antiga por um tempo: teste mandando o link para você mesmo.

---

## 4. Domínio próprio (quando o cliente tiver)

Exemplo com `solproducoesaereas.com.br` registrado no **registro.br**:

1. **No GitHub:** em **Settings → Pages → Custom domain**, digite o domínio (`solproducoesaereas.com.br`) e clique em **Save**. O GitHub cria sozinho o arquivo `CNAME` na raiz do repositório. Se preferir criar à mão: arquivo chamado `CNAME`, sem extensão, contendo só o domínio, numa linha.
2. **No registro.br:** abra o domínio e, na parte de DNS, clique em **Editar zona** (ou **Configurar zona DNS**). Se o domínio usar outro servidor de DNS, escolha antes **Utilizar os servidores DNS do Registro.br**. Crie as entradas:

   | Tipo  | Nome  | Valor |
   | ----- | ----- | ----- |
   | A     | (vazio, o próprio domínio) | 185.199.108.153 |
   | A     | (vazio) | 185.199.109.153 |
   | A     | (vazio) | 185.199.110.153 |
   | A     | (vazio) | 185.199.111.153 |
   | CNAME | www   | NOME-DA-CONTA.github.io |

   Opcional (IPv6), tipo AAAA no próprio domínio: `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153` e `2606:50c0:8003::153`.
3. A propagação leva de alguns minutos a 24 horas. Quando o GitHub confirmar o DNS, marque **Enforce HTTPS** em Settings → Pages.
4. Troque os endereços da seção 3 (`og:image`, `og:url`, `canonical`, dados estruturados) pelo domínio novo.

---

## 5. Como fazer alterações

Dica: no VS Code, **Ctrl+F** procura no arquivo aberto e **Ctrl+Shift+H** procura e troca em todos os arquivos. O `index.html` está dividido por comentários: `MENU`, `ABERTURA`, `SOBRE`, `SERVIÇOS`, `TRABALHOS`, `DIFERENCIAIS`, `ATENDIMENTO`, `CONTATO` e `RODAPÉ`.

### Textos

Edite direto no `index.html`. Alguns pontos importantes:

- **Título principal:** `<h1 class="hero__titulo">`, na seção ABERTURA.
- **Título e descrição do Google:** `<title>` e `<meta name="description">`, no começo do arquivo.
- **Frase grande do Sobre** (palavras que acendem com a rolagem): pode trocar o texto normalmente. O JavaScript separa as palavras sozinho.
- **Ano do rodapé:** atualiza sozinho.

### Serviços

Cada serviço é um `<li class="servico">` dentro de `<ol class="servicos__lista">`. Ao incluir, tirar ou renomear um serviço, atualize também:

1. a lista **Serviço** da barra de pedido rápido, na ABERTURA (`<select id="busca-servico">`);
2. as opções do passo 1 do formulário, no CONTATO (`<input type="radio" name="servico">`).

O `value` de cada opção é o texto que entra na mensagem do WhatsApp ("Gostaria de um orçamento de **acompanhamento de obra**…"). Use o mesmo `value` na barra e no formulário: é ele que deixa a opção escolhida na barra já marcada no formulário. Valores atuais: `fotografia aérea`, `filmagem imobiliária`, `acompanhamento de obra`, `inspeção estrutural e de fachada`, `edição e pós-produção` e `produção independente`.

### Fotos

- As fotos ficam em `imagens/`, em WebP. Para converter e comprimir, use o [Squoosh](https://squoosh.app) (formato WebP, qualidade 75 a 80).
- **Jeito mais simples de trocar:** salve a foto nova **com o mesmo nome e a mesma proporção** da antiga.
- Tamanhos usados:
  - **Abertura:** `hero-vista-aerea-canal-800/1280/1920.webp` (16:9) e `-mobile.webp` (vertical, para celular).
  - **Trabalhos:** cada foto em duas larguras, `-800.webp` e `-1600.webp`. A obra está em 16:9 e as outras em 4:3.
- Uma foto dos Trabalhos aparece em **dois lugares**: na seção TRABALHOS e na **Galeria ampliada** (perto do fim do `index.html`). Troque nos dois.
- **Mais registros** (grade abaixo da sequência de fotos): cada foto é um `<li class="acervo__item">` em `<ul class="acervo__grade">`, em 800 e 1600 px. O `data-foto` do botão é a posição da foto na Galeria ampliada (começando em 0), então a ordem da grade e a da galeria precisam ser a mesma. A classe `acervo__item--destaque` deixa a foto grande.
- Sempre atualize o `alt` (descrição da foto para leitores de tela e Google) e a legenda (`<figcaption>`).
- Se a proporção mudar, ajuste `width` e `height` na tag `<img>`.

### Cores

Todas as cores estão no começo do `css/style.css`, no bloco `:root`:

| Variável     | Cor        | Uso |
| ------------ | ---------- | --- |
| `--preto`    | `#0a0908`  | fundo principal |
| `--preto-2`, `--preto-3` | `#12100e`, `#1a1714` | fundos de painéis e seções |
| `--creme`    | `#f3ede2`  | textos sobre o preto |
| `--cinza`    | `#b5ac9e`  | textos secundários |
| `--sol`      | `#fed34b`  | dourado do logo: rótulos, destaques e foco do teclado |
| `--laranja`  | `#ff9a50`  | laranja do logo |
| `--gradiente`| `#fdda5a` → `#ff9a50` | botões e faixa "Operação 100% regularizada" |
| `--papel`, `--tinta`, `--terra` | `#f1ebe0`, `#16130f`, `#8a4b14` | seção clara de Serviços |

Trocando o valor da variável, a cor muda no site todo. Se mexer nas cores de texto, confira o contraste (mínimo 4,5:1) em [webaim.org/resources/contrastchecker](https://webaim.org/resources/contrastchecker/). A cor da barra do navegador no celular fica na tag `<meta name="theme-color">`.

### Fontes

- **Italiana** (títulos) e **Jost** (textos), as duas do Google Fonts, hospedadas na pasta `assets/fonts`.
- Para trocar: coloque o novo arquivo `.woff2` em `assets/fonts`, ajuste os blocos `@font-face` no começo do `style.css` e as variáveis `--fonte-titulo` e `--fonte-texto`. Atualize também as duas linhas `<link rel="preload">` no `<head>` do `index.html`.

### WhatsApp, e-mail e redes sociais

- **Número do WhatsApp** (formato 55 + DDD + número, só dígitos: `5511990104196`). Ele aparece em:
  - `js/script.js`, na linha `const WHATSAPP = '5511990104196';`;
  - `index.html`, nos links `https://wa.me/5511990104196?text=…`.

  Use o **Ctrl+Shift+H** para trocar `5511990104196` nos dois arquivos de uma vez. Depois, troque o número escrito "(11) 99010-4196" e o `telephone` dos dados estruturados.
- **Mensagens prontas:** o texto depois de `?text=` é codificado (espaço vira `%20`, por exemplo). Para criar um novo, abra o console do navegador (F12) e digite `encodeURIComponent('Olá! Vim pelo site…')`. Cole o resultado depois de `?text=`. A mensagem montada pelo formulário fica na função `comporMensagem`, no `js/script.js`.
- **E-mail, Instagram e TikTok:** procure e troque `solproducoesaereas@gmail.com` e `soldroneproducoes`.

### Mapa de atendimento

Cada cidade é um `<li class="ponto">` na seção ATENDIMENTO, com a posição em `style="left:…%;top:…%"`. Para posicionar uma cidade nova, use as coordenadas em graus decimais, sem o sinal de menos:

- `left` = (47,55 − longitude) ÷ 2,1 × 100
- `top` = (latitude − 22,85) ÷ 1,8 × 100

O mapa cobre de 45,45° a 47,55° de longitude oeste e de 22,85° a 24,65° de latitude sul. Cidades fora dessa área não cabem no desenho. A classe `ponto--esq` põe o nome à esquerda do ponto e `ponto--dir` à direita.

### Assinatura

"Desenvolvido por MLP Studio" fica no fim do rodapé (`<div class="rodape__base">`).

---

## 6. Tecnologias utilizadas

- **HTML5 semântico**, com um único `h1`, dados estruturados (schema.org), Open Graph e `lang="pt-BR"`.
- **CSS3 próprio**, com variáveis de cor, fonte e espaçamento. Animações em CSS, respeitando quem ativa "reduzir movimento" no sistema.
- **JavaScript puro**, sem bibliotecas extras.
- **Bootstrap 5.3**, local em `bootstrap/`: grade, menu lateral do celular (Offcanvas) e galeria (Modal e Carousel).
- **Ícones:** Bootstrap Icons, em SVG no próprio `index.html` (licença MIT, em `assets/LICENSE-bootstrap-icons.txt`).
- **Fontes:** Italiana e Jost, hospedadas no próprio site (licença SIL Open Font License, em `assets/fonts`).
- **Imagens WebP** em mais de um tamanho (`srcset`). As fotos fora da primeira tela carregam só quando chegam perto (`loading="lazy"`).

O site não depende de nenhum serviço externo, não usa cookies, não guarda dados e não tem rastreamento.

---

## 7. Privacidade (LGPD)

O formulário de orçamento **não envia nem guarda dados**. Ele só monta a mensagem e abre o WhatsApp da pessoa, que decide se envia. O aviso aparece embaixo do botão de envio.

Se no futuro for incluído Google Analytics, Meta Pixel ou outro rastreamento, será preciso um aviso de cookies com consentimento.

---

## 8. Como foi revisado

- Larguras de 360, 390, 768, 820, 1024, 1280, 1440 e 1920 px, sem rolagem lateral e sem texto cortado.
- Console do navegador sem erros. Todos os links internos, imagens e arquivos conferidos.
- Links do WhatsApp no formato `https://wa.me/55…?text=`. Os links externos abrem em nova aba com `rel="noopener"`.
- Menu do celular, galeria ampliada (setas, teclado, Esc), barra de pedido rápido e formulário em 3 passos, com toque e com teclado.
- Acessibilidade:
  - contraste dos textos dentro do mínimo;
  - foco visível; navegação por teclado; link "Pular para o conteúdo";
  - textos alternativos em todas as fotos;
  - todos os campos com rótulo; uma área de toque de pelo menos 44 px.
- Com "reduzir movimento" ativado, o site mostra tudo sem animações. Sem JavaScript, todo o conteúdo e os 3 passos do formulário continuam visíveis.

---

## 9. Histórico de versões

**v2**: animações e interface com referências de grandes marcas, aplicadas como princípios, sem copiar marca, texto nem código:

| Referência | Princípio aplicado no site |
| ---------- | -------------------------- |
| Apple (animação) | A foto da abertura desacelera e se afasta durante a rolagem. A frase do Sobre acende palavra por palavra. Em Trabalhos, a foto fica fixa na tela e passa do dia para a noite. |
| Airbnb (busca com filtros) | Barra de pedido rápido na abertura: serviço + cidade + botão. |
| Duolingo (onboarding) | Formulário em 3 passos, com barra de progresso, opções em cartões e prévia da mensagem. |
| Linear (interface) | Painéis com bordas finas e brilho sutil na borda. |
| Pentagram (tipografia) | Títulos grandes em dois tons e lista de serviços numerada. |
| Muji (minimalismo) e Aesop (direção de arte) | Seção de Serviços em papel claro, ritmo mais calmo, menos efeitos e mais respiro. |
| Stripe (layout de landing page) | Linhas-guia discretas nas margens e hierarquia clara entre seções. |
| Framer (microinteração) | Texto do botão que rola ao passar o mouse, toque com efeito de mola e luz que segue o cursor. |
| Notion (dashboard) | Não se aplica: o site não tem painel de dados. |

Na revisão final da v2 também foram corrigidos: nomes do mapa que se sobrepunham no celular; o botão do WhatsApp que cobria a assinatura do rodapé no tablet; e o enquadramento da sequência de fotos com o tablet na vertical.

**v2.2**: 10 fotos novas na grade "Mais registros" (seção Trabalhos), que abrem na galeria ampliada; zoom de 100% a 300% na galeria (botões − e +, régua, rodinha do mouse, pinça com dois dedos, teclas + e −, ou clique/toque na foto).

**v2.4**: 11 fotos inéditas (10 novas na galeria e na grade "Mais registros", e a foto "Edifício branco com detalhes laranja", que trocou a duplicata "Edifício e quarteirões") e 8 fotos substituídas pelas versões novas, de mesma cena e maior resolução. Fotos repetidas no envio não foram publicadas.

**v2.3**: proteção das fotos: bloqueia o "Salvar imagem" do botão direito e do toque longo no celular, e o arrastar das fotos (fim do `js/script.js` e do `css/style.css`). Dificulta a cópia, mas nenhum site consegue impedir print da tela nem quem baixa pelas ferramentas do navegador.

**v1**: primeira versão com todas as seções, identidade visual (preto, dourado e laranja do logo; fontes Italiana e Jost) e o conceito "o site percorre o caminho do sol".

---

## 10. Pendências do cliente

- **Domínio próprio:** quando houver, seguir a seção 4.
- **Endereço completo da imagem de compartilhamento**, depois de publicar (seção 3).
- **Vídeos:** o site não tem galeria de vídeos, porque muitos trabalhos são sob sigilo. Se o cliente liberar vídeos, dá para incluir.
- **Mais fotos liberadas** para os Trabalhos, e o local de cada foto, se quiser na legenda.
- **Slogan:** o título "Do alto, tudo vira espetáculo." pode ser confirmado ou trocado pelo cliente.
