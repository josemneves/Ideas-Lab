# José Maria

Site pessoal: um nome, duas ligações e os projetos. Clicar no nome abre `/me`, a página pessoal a azul. HTML, CSS e JavaScript simples, sem build.

- **contact** abre um email para o endereço em `SITE.email`.
- **projects** desce suavemente até aos projetos; lá em baixo a mesma ligação passa a **home**.
- O quadrado laranja é o ponto do "i" de Maria. Com o scroll, viaja até ao projeto que está no centro.
- O modo noite segue o sistema de quem visita. Não há botão na página.

## Editar

Tudo está em `js/data.js`, com instruções em cada bloco: nome, projetos, redes, takes, artigos, percurso, livros e guias. Um projeto sem `live` não é clicável e mostra o texto de `state` (por omissão, "in the making").

### Página /me

- **takes**: copia o texto e o link de cada post do X para `TAKES`. Nada é carregado do X automaticamente.
- **writings**: uma linha em `WRITINGS` e um ficheiro em `me/writings/`, copiado de `_modelo.js`.
- **journey**: `turn: true` marca o caminho que acaba e recomeça a laranja; `pair` põe duas etapas ao mesmo tempo.
- **guias**: `at: [x, y]` é a posição no mapa em %. Um guia sem `lists` aparece como "still being written".

- **segredo**: clicar na casa ao lado do farol (no telemóvel, na porta do farol) acende a luz e faz aparecer uma garrafa no mar. A mensagem está em `BOTTLE`.

### Desenhos

São feitos por código em `tools/art/scenes.py` e guardados em `me/art/`. A cor vem do CSS.
Para os refazer (precisa do Playwright; o último argumento é opcional):

```bash
node tools/art/draw.mjs ../Peptides/node_modules lisbon
```

As ruas do mapa de Lisboa são do OpenStreetMap (licença ODbL): a atribuição por baixo do mapa tem de ficar.

## Correr localmente

```bash
python3 -m http.server 8080
```

## Easter eggs

Uma palavra secreta, escrita no teclado em qualquer parte da página, abre uma página escondida.
Só o hash da palavra fica no código.

1. Abre `tools/hash.html` e escreve a palavra.
2. Copia a linha gerada para `js/easter-eggs.js`.
3. Duplica `secret/exemplo.html` com o nome sugerido e edita o conteúdo.
   Sem `<script>` nem `<style>` dentro do HTML: a política de segurança em `vercel.json` bloqueia-os.

Demonstração ativa: a palavra **exemplo**.

## Publicar

Cada push para `main` é publicado pelo Vercel. O único pedido a terceiros é as fontes (Google Fonts: Inter Tight e, em `/me`, Young Serif).

## Logo

`logo*.svg/png` e `linktree-banner.*` são as versões para redes sociais e Linktree.
