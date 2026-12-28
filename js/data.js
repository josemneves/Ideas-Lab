/* =============================================================
   O ÚNICO FICHEIRO QUE PRECISAS DE EDITAR.
   -------------------------------------------------------------
   Para adicionar um projeto, copia um objeto de PROJECTS.
   A página mostra-os por esta ordem.

   - name:   nome do projeto
   - pitch:  uma frase curta
   - live:   URL público (deixa "" se ainda não estiver online;
             nesse caso aparece "in the making" e não é clicável)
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
    // Quando desligares a Deployment Protection no Vercel, põe aqui: 'https://peptideatlas-jmn9.vercel.app'
    live: ''
  }
];
