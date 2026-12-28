/* =============================================================
   O ÚNICO FICHEIRO QUE PRECISAS DE EDITAR.
   -------------------------------------------------------------
   SITE e PROJECTS   página inicial (os projetos aparecem também em /me)
   SOCIALS           /me > socials
   TAKES             /me > takes
   WRITINGS          /me > writings
   JOURNEY           /me > journey
   BOOKS e GUIDES    /me > recs

   PROJECTS: para adicionar um projeto, copia um objeto.
   As páginas mostram-nos por esta ordem.

   - name:   nome do projeto
   - pitch:  uma frase curta
   - live:   URL público (deixa "" se ainda não estiver online;
             nesse caso não é clicável e aparece o texto de state)
   - state:  opcional, só para projetos sem live; vazio = "in the making"
   ============================================================= */
window.SITE = {
  name: 'José Maria',
  line: 'Small tools for problems I run into.',
  email: 'zmfsneves@gmail.com'
};

window.PROJECTS = [
  {
    name: 'Recovery Lens',
    pitch: 'Turns a WHOOP data export into a clear dashboard, without the data leaving your browser.',
    live: 'https://recoverylens.vercel.app'
  },
  {
    name: 'Peptide Atlas',
    pitch: 'An anatomical index of peptides and related compounds, mapped to where in the body they act.',
    live: 'https://peptideatlas-delta.vercel.app'
  },
  {
    name: 'Tecla',
    pitch: 'A typewriter under a desk lamp, for writing with nothing else in the way. Works offline.',
    live: 'https://tecla-three.vercel.app/'
  },
  {
    name: 'Instagram Photo Curator',
    pitch: 'Turns a folder of photos into numbered contact sheets, so the best ones are quick to find. Originals are never touched.',
    live: '',
    state: 'runs on your Mac'
  }
];

/* ------------------------------------------------- o segredo da página /me
   Bater à casa do faroleiro (no telemóvel, à porta do farol) faz aparecer uma
   garrafa no mar, com esta mensagem.
   - place  o sítio secreto. Enquanto estiver vazio, aparece o texto de soon
   - why    uma frase tua sobre ele
   - near   ajuda o Google Maps a encontrá-lo (o botão só aparece com place) */
window.BOTTLE = {
  title: 'You knocked.',
  text: 'So here’s the one place I left off the guide.',
  place: '',
  why: '',
  near: 'Lisboa',
  soon: 'Still choosing it. Come back soon.'
};

/* ---------------------------------------------------------------- socials
   copy: true mostra um botão para copiar o texto. */
window.SOCIALS = [
  { icon: 'x', label: 'X', text: '@josemneves_', url: 'https://x.com/josemneves_' },
  { icon: 'linkedin', label: 'LinkedIn', text: 'in/josemneves', url: 'https://www.linkedin.com/in/josemneves/' },
  { icon: 'github', label: 'GitHub', text: 'josemneves', url: 'https://github.com/josemneves' },
  { icon: 'email', label: 'Email', text: 'zmfsneves@gmail.com', url: 'mailto:zmfsneves@gmail.com', copy: true }
];

/* ------------------------------------------------------------------ takes
   Os teus posts no X, do mais recente para o mais antigo. Copia o texto do
   post e o link (no X: Partilhar > Copiar link). Exemplo:

   { text: 'O texto do post.', date: '12 Jan 2027', url: 'https://x.com/josemneves_/status/123' },
*/
window.TAKES = [
];

/* --------------------------------------------------------------- writings
   Um artigo = uma linha aqui + um ficheiro em me/writings/.
   Copia me/writings/_modelo.js, muda-lhe o nome para o slug e escreve. Exemplo:

   { slug: 'o-meu-artigo', title: 'O título', date: '12 Jan 2027', line: 'Uma frase curta.' },
*/
window.WRITINGS = [
];

/* ---------------------------------------------------------------- journey
   Cada paragem, por ordem.
   - place, what   nome e legenda
   - art           desenho em me/art/
   - q, a          pergunta e resposta que aparecem ANTES da paragem
   - after         outra pergunta e resposta, DEPOIS da paragem
   - turn: true    o caminho acaba aqui e começa um novo, a laranja
   - pair: [a, b]  duas coisas ao mesmo tempo, lado a lado

   RASCUNHO: as respostas (a) foram escritas a partir do que contaste.
   Confirma-as e troca-as pelas tuas palavras. */
window.JOURNEY = [
  { place: 'Lisbon, Portugal', what: 'where I grew up', art: 'lisbon' },
  {
    place: 'Vrije Universiteit Amsterdam', what: 'PPE, first attempt', art: 'amsterdam', turn: true,
    q: 'why Amsterdam?', a: 'Philosophy, politics and economics in one degree, and a first try at living away from home.',
    after: { q: 'what happened?', a: 'I failed. So I went home, and took another way to the same place.' }
  },
  {
    place: 'Católica, Lisbon', what: 'PPE, second attempt', art: 'bridge',
    q: 'why PPE again?', a: 'Amsterdam didn’t work out, but I still wanted the subject.'
  },
  {
    place: 'Bocconi, Milan', what: 'summer school', art: 'milan',
    q: 'why Milan?', a: 'A summer to look at the business side of what I was studying.'
  },
  {
    place: 'Utrecht University', what: 'first Erasmus', art: 'utrecht',
    q: 'why the Netherlands again?', a: 'I had unfinished business there. This time it went better.'
  },
  {
    place: 'LSE, London', what: 'summer school', art: 'london',
    q: 'why London?', a: 'To see the city, and the school, up close.'
  },
  {
    place: 'C2 Capital Partners', what: 'summer internship in private equity, Lisbon', art: 'desk',
    q: 'why private equity?', a: 'I had read enough about companies. I wanted to see how someone decides to buy one.'
  },
  {
    place: 'KU Leuven', what: 'second Erasmus', art: 'leuven',
    q: 'why a second Erasmus?', a: 'Because the first one was worth repeating.'
  },
  {
    q: 'why back to Lisbon?', a: 'To finish the degree. Before it was over, I had started working.',
    pair: [
      { place: 'Católica, Lisbon', what: 'finishing the degree', art: 'cap' },
      { place: 'IMGA', what: 'private equity and venture capital: the first investments of its first VC fund, in biotech, healthtech and materials science', art: 'flask' }
    ]
  },
  {
    place: 'Imperial College London', what: 'MSc Finance & Accounting', art: 'imperial',
    q: 'why Imperial?', a: 'After PPE and a first job in investing, I wanted the numbers to be as solid as the ideas.'
  }
];

/* ------------------------------------------------------------------- recs */
window.BOOKS = [
  { title: 'Meditations', author: 'Marcus Aurelius', spine: 'Aurelius', text: 'Notes a Roman emperor wrote to himself, never meant to be read by anyone else. Do the work, keep calm, don’t waste the day.' },
  { title: 'The 48 Laws of Power', author: 'Robert Greene', spine: 'Greene', text: 'Three thousand years of courtiers, generals and con men, boiled down to 48 rules for how power is won, kept and lost.' },
  { title: 'The Alchemist', author: 'Paulo Coelho', spine: 'Coelho', text: 'A shepherd leaves Andalusia for the Egyptian pyramids, chasing a treasure he saw in a dream. The road teaches him more than the gold.' },
  { title: 'The Count of Monte Cristo', author: 'Alexandre Dumas', spine: 'Dumas', text: 'A young sailor is locked away for something he didn’t do. He escapes, finds a fortune, and comes back under a new name to settle the score.' }
];

/* Guias. at: [x, y] é a posição no mapa em % (sem at, aparece só na lista).
   Um guia sem lists aparece como "still being written". */
window.GUIDES = [
  {
    slug: 'lisbon', title: 'Lisbon', line: 'Where I go for coffee, dinner and a drink nobody hears about.', art: 'belem', map: 'map-lisbon', near: 'Lisboa',
    areas: [['Tejo', 84, 95.5], ['Baixa', 77, 71], ['Graça', 94, 56], ['Bairro Alto', 60.5, 68], ['Estrela', 28.5, 71], ['Campo de Ourique', 8.5, 60]],
    lists: [
      { name: 'Coffee spots', places: [
        { name: 'Do Beco', at: [79.04, 8.07] },
        { name: 'Comoba', at: [51.07, 81.62] },
        { name: 'Myka', at: [17.04, 55.0] },
        { name: 'The Venue', note: 'to study', at: [40.46, 51.62] },
        { name: 'Simone', note: 'in Comporta', near: 'Comporta' }
      ] },
      { name: 'Restaurants, for deals & dates', places: [
        { name: 'Cervejaria Bogotá', note: 'traditional Portuguese tavern' },
        { name: 'Dallas Burger Joint', note: 'burgers', at: [62.38, 86.13] },
        { name: 'Salotto Divino', note: 'Italian', at: [41.5, 63.7] },
        { name: 'Snob Bar', note: 'steak', at: [54.1, 60.4] },
        { name: 'Blade', note: 'steak', at: [56.07, 87.83] },
        { name: 'Coppola', note: 'pizza', at: [46.23, 59.69] },
        { name: 'Chiringuito', note: 'Portuguese', at: [12.29, 45.97] },
        { name: 'JNcQUOI Frou Frou', note: 'Chinese, Cantonese', at: [60.5, 44.79] }
      ] },
      { name: 'Bars to disappear in', places: [
        { name: 'Procópio', at: [37.29, 36.76] },
        { name: 'Pavilhão Chinês', at: [56.5, 57.0] },
        { name: 'Paródia', at: [15.47, 65.58] },
        { name: 'Park Rooftop', at: [54.32, 73.48] },
        { name: 'Foxtrot', at: [44.8, 64.2] },
        { name: 'Secret Garden LX', at: [87.87, 45.03] }
      ] },
      { name: 'High-end bar', places: [
        { name: 'JNcQUOI Club', at: [63.6, 44.79] }
      ] }
    ]
  },
  { slug: 'london', title: 'London', line: 'Still walking it.', art: 'thames' }
];
