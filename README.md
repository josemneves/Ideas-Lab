# José Maria

Site pessoal: um nome, duas ligações e os projetos. HTML, CSS e JavaScript simples, sem build.

- **contact** abre um email para o endereço em `SITE.email`.
- **projects** desce suavemente até aos projetos; lá em baixo a mesma ligação passa a **home**.
- O quadrado laranja é o ponto do "i" de Maria. Com o scroll, viaja até ao projeto que está no centro.
- O modo noite segue o sistema de quem visita. Não há botão na página.

## Editar

Tudo está em `js/data.js`: nome, frase, email e projetos. Um projeto sem `live` não é clicável e mostra o texto de `state` (por omissão, "in the making").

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

Cada push para `main` é publicado pelo Vercel. O único pedido a terceiros é a fonte (Google Fonts, Inter Tight).

## Logo

`logo*.svg/png` e `linktree-banner.*` são as versões para redes sociais e Linktree.
