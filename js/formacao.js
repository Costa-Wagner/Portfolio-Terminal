/* ===========================================================================
                              FORMACAO.js
=========================================================================== */

const formacao = [
  {
    "id": 1,
    "icone": "🎮",
    "curso": "DSM - Desenvolvimento de Software Multiplataforma",
    "instituicao": "FATEC / São José dos Campos",
    "periodo": "previsão 2028 · em andamento"
  },
  {
    "id": 2,
    "icone": "🏛️",
    "curso": "Gestão Pública",
    "instituicao": "UNINTER / São José dos Campos",
    "periodo": "2020 · concluído"
  },
  {
    "id": 3,
    "icone": "⚙️",
    "curso": "Engenharia de Produção Mecânica",
    "instituicao": "UNITAU / Taubaté",
    "periodo": "2011 · concluído"
  }
];

formacao.sort((a, b) => parseInt(a.periodo) - parseInt(b.periodo));

const listaFormacao = document.getElementById("lista-formacao");
listaFormacao.innerHTML = "";

for (let i = 0; i < formacao.length; i++) {
  listaFormacao.innerHTML += `
    <li>
      <div class="tl-icon">${formacao[i].icone}</div>
      <div class="tl-content">
        <strong>${formacao[i].curso}</strong>
        <span>${formacao[i].instituicao}</span>
        <span>${formacao[i].periodo}</span>
      </div>
    </li>
  `;
}